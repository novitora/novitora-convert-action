// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { createHash } from "node:crypto";
import { open } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
// By its path, because the library does not offer it by name: it goes through the proxy of a company, as all else here.
import { nodeFetch } from "../node_modules/novitora/node_modules/@novitora/sdk/dist/esm/node-fetch.js";
import { env, reasonOf } from "./runner.js";

// GitHub's cache of a repository, with the calls that GitHub's own package `@actions/cache` makes. That package would
// bring forty others into the process that holds the key, and it needs a `tar` that Alpine does not have.

const SERVICE = "github.actions.results.api.v1.CacheService";
/** Entries are found only by who names the same one. It says what an entry looks like, so it is ours alone. */
const VERSION = createHash("sha256").update("novitora-convert-action").digest("hex");
const AGENT = { "user-agent": "novitora-action" };
/** Nothing here sends on to another address, so none is followed. */
const ONCE = { redirect: "manual" } as const;
const TRIES = 4;
const CALL_MS = 30_000;
/** So long nothing may come before a transfer counts as broken. */
const SILENCE_MS = 60_000;
/** A piece of an upload. Four of them are on their way at the same time. */
const BLOCK = 16 * 2 ** 20;
const LANES = 4;

/** It may not be used here, and that is no fault. */
export class CacheClosedError extends Error {}
class FinalError extends Error {}

const isGitHub = (): boolean => {
  const { hostname } = new URL(env.GITHUB_SERVER_URL || "https://github.com");
  return hostname === "github.com" || /\.(ghe\.com|localhost)$/.test(hostname);
};

/** Why there is no cache here at all. */
export const missingCache = (): string | undefined => {
  if (!isGitHub()) return "GitHub Enterprise Server has none that this action can use";
  if (!env.ACTIONS_RESULTS_URL || !env.ACTIONS_RUNTIME_TOKEN) return "this runner has none";
  return undefined;
};

/** What the workflow allows with `cache-mode`. A word that nobody knows yet forbids nothing. */
const allows = (what: "read" | "write"): boolean => {
  const mode = (env.ACTIONS_CACHE_MODE ?? "").trim().toLowerCase();
  if (mode === "none") return false;
  return what === "read" ? mode !== "write-only" : mode !== "read";
};

/** A few tries, because a network breaks off now and then. */
const patiently = async <T>(signal: AbortSignal, work: () => Promise<T>): Promise<T> => {
  for (let tried = 1; ; tried++) {
    try {
      return await work();
    } catch (error) {
      signal.throwIfAborted();
      if (error instanceof FinalError || error instanceof CacheClosedError || tried === TRIES) throw error;
      await sleep(1000 * 2 ** (tried - 1), undefined, { signal });
    }
  }
};

/** An answer that is no success. What a server says about it can hold a signed address, so only the number is told. */
const checkStatus = (response: Response, what: string): void => {
  if (response.ok) return;
  const message = `${what} was answered with ${response.status}`;
  throw response.status >= 500 || response.status === 408 ? new Error(message) : new FinalError(message);
};

const call = <T>(method: string, body: object, signal: AbortSignal): Promise<Partial<T>> =>
  patiently(signal, async () => {
    const response = await nodeFetch(new URL(`/twirp/${SERVICE}/${method}`, env.ACTIONS_RESULTS_URL).href, {
      ...ONCE,
      method: "POST",
      headers: { ...AGENT, authorization: `Bearer ${env.ACTIONS_RUNTIME_TOKEN}`, "content-type": "application/json" },
      body: JSON.stringify({ ...body, version: VERSION }),
      signal: AbortSignal.any([signal, AbortSignal.timeout(CALL_MS)]),
    });
    const text = await response.text();
    // A run for somebody without rights here gets a token that may not do everything.
    if (/cache (read|write) denied/.test(text)) throw new CacheClosedError("this run may not use it");
    checkStatus(response, method);
    return JSON.parse(text) as Partial<T>;
  });

/**
 * Gets the newest entry whose name begins with the first of `keys` into a file, or else with the next one, and gives its
 * whole name. Undefined when there is none.
 * GitHub looks in the branch of the run first, then in the one that a pull request goes to, then in the default branch.
 */
export const download = async (
  keys: [string, ...string[]],
  path: string,
  signal: AbortSignal,
): Promise<string | undefined> => {
  if (!allows("read")) throw new CacheClosedError("`cache-mode` does not let this job read it");
  const { ok, signed_download_url, matched_key } = await call<{
    ok: boolean;
    signed_download_url: string;
    matched_key: string;
  }>("GetCacheEntryDownloadURL", { key: keys[0], restore_keys: keys }, signal);
  if (!ok || !signed_download_url || !matched_key || !keys.some((key) => matched_key.startsWith(key))) return undefined;
  const file = await open(path, "w", 0o600);
  try {
    let here = 0;
    await patiently(signal, async () => {
      const silence = new AbortController();
      const timer = setTimeout(() => silence.abort(new Error("nothing came for a minute")), SILENCE_MS);
      try {
        const response = await nodeFetch(signed_download_url, {
          ...ONCE,
          method: "GET",
          headers: { ...AGENT, range: `bytes=${here}-` },
          signal: AbortSignal.any([signal, silence.signal]),
        });
        // An answer that nobody reads would hold the process open.
        if (!response.ok) await response.body?.cancel();
        checkStatus(response, "the download");
        // Whoever knows nothing of ranges begins anew.
        if (response.status !== 206) here = 0;
        for await (const chunk of response.body ?? []) {
          timer.refresh();
          await file.write(chunk, 0, chunk.length, here);
          here += chunk.length;
        }
        const whole = response.headers.get("content-range")?.split("/")[1] ?? response.headers.get("content-length");
        if (whole && Number(whole) !== here) throw new Error("the download broke off");
      } finally {
        clearTimeout(timer);
      }
    });
    await file.truncate(here);
  } finally {
    await file.close();
  }
  return matched_key;
};

/** Pieces of one size, from chunks of any. */
async function* blocksOf(chunks: AsyncIterable<Buffer>): AsyncGenerator<Buffer<ArrayBuffer>> {
  let held: Buffer[] = [];
  let size = 0;
  for await (const chunk of chunks) {
    for (let rest = chunk; rest.length > 0; ) {
      const piece = rest.subarray(0, BLOCK - size);
      held.push(piece);
      size += piece.length;
      rest = rest.subarray(piece.length);
      if (size < BLOCK) continue;
      yield Buffer.concat(held);
      held = [];
      size = 0;
    }
  }
  if (size > 0) yield Buffer.concat(held);
}

/** Makes an entry. It is there for others only once all of it has arrived. */
export const upload = async (key: string, chunks: AsyncIterable<Buffer>, outer: AbortSignal): Promise<void> => {
  const failed = new AbortController();
  const signal = AbortSignal.any([outer, failed.signal]);
  if (!allows("write")) throw new CacheClosedError("`cache-mode` does not let this job write it");
  const { ok, signed_upload_url: address } = await call<{ ok: boolean; signed_upload_url: string }>(
    "CreateCacheEntry",
    { key },
    signal,
  );
  if (!ok || !address) throw new Error("GitHub gave no place for it");
  const put = (query: string, body: Blob | string) =>
    patiently(signal, async () => {
      const response = await nodeFetch(`${address}&${query}`, {
        ...ONCE,
        method: "PUT",
        headers: { ...AGENT, "x-ms-version": "2021-12-02" },
        body,
        signal: AbortSignal.any([signal, AbortSignal.timeout(5 * SILENCE_MS)]),
      });
      await response.arrayBuffer();
      checkStatus(response, "the upload");
    });

  const ids: string[] = [];
  let total = 0;
  const blocks = blocksOf(chunks);
  const lane = async (): Promise<void> => {
    for (;;) {
      const { value, done } = await blocks.next();
      if (done) return;
      // In the order in which they are read, which is not the one in which they arrive.
      const id = Buffer.from(String(ids.length).padStart(8, "0")).toString("base64");
      ids.push(id);
      total += value.length;
      await put(`comp=block&blockid=${encodeURIComponent(id)}`, new Blob([value]));
    }
  };
  const lanes = Array.from({ length: LANES }, lane);
  try {
    await Promise.all(lanes);
  } catch (error) {
    failed.abort(error);
    // Until then a file is still open, and Windows deletes no open file.
    await Promise.allSettled(lanes);
    await blocks.return(undefined);
    throw error;
  }
  const list = ids.map((id) => `<Latest>${id}</Latest>`).join("");
  await put("comp=blocklist", `<?xml version="1.0" encoding="utf-8"?><BlockList>${list}</BlockList>`);
  const end = await call<{ ok: boolean }>("FinalizeCacheEntryUpload", { key, size_bytes: String(total) }, signal);
  if (!end.ok) throw new Error("GitHub did not take it");
};

export const whyNot = (error: unknown): string => reasonOf(error).replace(/https?:\/\/\S+/g, "a link");
