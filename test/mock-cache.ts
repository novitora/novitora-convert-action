// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

/** What goes wrong next, each as often as it says. */
export interface Trouble {
  /** Calls that are answered with 500. */
  failing: number;
  /** Downloads that break off in the middle. */
  breaking: number;
  /** A run for somebody without rights may read, and not write. */
  isReadOnly: boolean;
  /** Is told of an upload that gets no answer. */
  onSilence?: () => void;
}

/** GitHub's cache on this machine: https://github.com/actions/toolkit/tree/main/packages/cache has the calls. */
export const startMockCache = async () => {
  const entries: { key: string; version: string; body: Buffer }[] = [];
  const places = new Map<string, { key: string; blocks: Map<string, Buffer>; body?: Buffer }>();
  const trouble: Trouble = { failing: 0, breaking: 0, isReadOnly: false };
  const calls: string[] = [];
  const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? "", `http://${request.headers.host}`);
    const chunks: Buffer[] = [];
    for await (const chunk of request) chunks.push(chunk as Buffer);
    const body = Buffer.concat(chunks);
    const answer = (status: number, value: unknown) => {
      response.writeHead(status, { "content-type": "application/json" });
      response.end(JSON.stringify(value));
    };
    const [, group, name = "", method = ""] = url.pathname.split("/");
    calls.push(method || `${request.method} ${url.searchParams.get("comp") ?? "blob"}`);
    if (trouble.failing > 0) {
      trouble.failing--;
      return answer(500, { msg: "broken" });
    }
    if (group === "twirp") {
      if (request.headers.authorization !== "Bearer runtime") return answer(401, { msg: "no" });
      const { key, version, restore_keys = [], size_bytes } = JSON.parse(body.toString());
      if (method === "GetCacheEntryDownloadURL") {
        const found = [key, ...restore_keys]
          .map((wanted) => entries.findLast((one) => one.version === version && one.key.startsWith(wanted)))
          .find(Boolean);
        if (!found) return answer(200, { ok: false, signed_download_url: "", matched_key: "" });
        const at = entries.indexOf(found);
        return answer(200, { ok: true, signed_download_url: `${url.origin}/blob/${at}?sig=s`, matched_key: found.key });
      }
      if (trouble.isReadOnly) return answer(200, { ok: false, message: "cache write denied: untrusted" });
      if (method === "CreateCacheEntry") {
        if (entries.some((one) => one.key === key)) return answer(409, { msg: "it exists" });
        const place = `p${places.size}`;
        places.set(place, { key, blocks: new Map() });
        return answer(200, { ok: true, signed_upload_url: `${url.origin}/upload/${place}?sig=s` });
      }
      const place = [...places.values()].find((one) => one.key === key && one.body);
      if (!place?.body || String(place.body.length) !== size_bytes) return answer(400, { msg: "sizes differ" });
      entries.push({ key, version, body: place.body });
      return answer(200, { ok: true, entry_id: "1" });
    }
    if (group === "upload") {
      const place = places.get(name);
      if (!place) return answer(404, {});
      if (trouble.onSilence) return trouble.onSilence();
      if (url.searchParams.get("comp") === "block") place.blocks.set(url.searchParams.get("blockid") ?? "", body);
      else {
        const ids = [...body.toString().matchAll(/<Latest>(.*?)<\/Latest>/g)].map(([, id = ""]) => id);
        place.body = Buffer.concat(ids.map((id) => place.blocks.get(id) as Buffer));
      }
      response.writeHead(201);
      return response.end();
    }
    const { body: whole } = entries[Number(name)] ?? { body: Buffer.alloc(0) };
    const start = Number(/^bytes=(\d+)-$/.exec(request.headers.range ?? "")?.[1] ?? 0);
    const rest = whole.subarray(start);
    response.writeHead(206, {
      "content-length": rest.length,
      "content-range": `bytes ${start}-${whole.length - 1}/${whole.length}`,
    });
    if (trouble.breaking > 0) {
      trouble.breaking--;
      return response.write(rest.subarray(0, rest.length >> 1), () => response.destroy());
    }
    response.end(rest);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const env = {
    ACTIONS_RESULTS_URL: `http://127.0.0.1:${(server.address() as AddressInfo).port}/`,
    ACTIONS_RUNTIME_TOKEN: "runtime",
  };
  return { env, entries, calls, trouble, close: () => new Promise((resolve) => server.close(resolve)) };
};
