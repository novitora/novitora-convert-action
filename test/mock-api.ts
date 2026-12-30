// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
// Usage: node test/mock-api.ts <port-file>
// A small Novitora on this machine, to try the action without a key or a cost. A result holds the names of what it was
// made from. A file is damaged when its name begins with `bad`, one with `odd` lacks a font, and split-pdf makes three parts. Run as a program, it
// writes its port to <port-file> once it listens, and ends with SIGTERM.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { basename, extname } from "node:path";

export const KEY = "nvt_live_eu_mock";

/** A start as the API got it. */
export interface Start {
  tool: string;
  key: string;
  userAgent: string;
  /** What it says about the calls before it. */
  told: string;
  options: Record<string, string>;
  /** Behind its field, the name of a file or a link. */
  files: [field: string, name: string][];
}

const field = (name: string, accepts: string[], min_files = 1, max_files = 1) => ({
  name,
  accepts,
  min_files,
  max_files,
  required: min_files > 0,
});
const pictures = ["jpg", "png"];
const TARGETS = ["pdf", "webp"];
const TOOLS: Record<string, { fields: ReturnType<typeof field>[]; options?: string[]; needs?: string[] }> = {
  "add-subtitles": { fields: [field("file", ["mp4"]), field("subtitles", ["srt"])] },
  "add-watermark": { fields: [field("file", ["pdf"])], options: ["text", "color"] },
  convert: {
    fields: [field("file", ["docx", "md", ...pictures], 0), field("files", pictures, 0, 50)],
    options: ["to", "from_format"],
    needs: ["file", "files"],
  },
  "file-info": { fields: [field("file", ["pdf"])] },
  "make-speech": { fields: [field("file", ["docx", "md"], 0)], options: ["text", "to"], needs: ["file", "text"] },
  "split-pdf": { fields: [field("file", ["pdf"])] },
};
const describe = (name: string, to: string | null) => {
  const { fields = [], options = [], needs = [] } = TOOLS[name] ?? {};
  const names = [...fields.map((one) => one.name), ...options];
  const properties = Object.fromEntries(names.map((one) => [one, { type: "string" }]));
  const required = [
    ...fields.filter((one) => one.required).map((one) => one.name),
    ...(name === "convert" ? ["to"] : []),
  ];
  return {
    name,
    file_fields: fields,
    needs_one_of: needs,
    returns_files: name !== "file-info",
    price: { credits: 1, extra_credits: 0, unit: null, unit_size: null },
    max_run_seconds: 2700,
    input_schema: {
      required,
      properties: to ? { ...properties, to: { enum: [to] } } : properties,
      additionalProperties: false,
    },
    settings_schema: { properties: { reference: {}, password: {} }, additionalProperties: false },
  };
};

/** What only the owner of the key may read: not everybody who can open the log of a public repository. */
export const ACCOUNT = {
  test: false,
  credits: { available: 12345 },
  caller: { caps: [{ of: "key", period: "day", credits: 800, spent: 77, resets_at: null }] },
};

/** Files that cannot be paid, and what the real API says about each. */
const MONEY: Record<string, string> = {
  "empty.docx": "This job needs 2 credits and you have 12,345. Add credits on the website, then send it again.",
  "capped.docx":
    "This key may use 800 credits a day and has 77 left, and this job needs 723. Raise its limit on the website, or wait for the next day.",
  "hour.docx":
    "This key may use 800 credits an hour and has none left. Raise its limit on the website, or wait for the next hour.",
  "one.docx": "This job needs 2 credits and you have 77 credits left. Add credits on the website, then send it again.",
  "low.docx":
    "This key's limit of 800 credits a day was too low for this job to end. Raise its limit on the website, or wait for the next day.",
};

export const startMockApi = async (port = 0) => {
  const starts: Start[] = [];
  const results = new Map<string, string>();
  /** Headers that stand beside every answer. */
  const beside: Record<string, string> = {};
  const run = ({ tool, key, options, files }: Start, address: string) => {
    // The same start gives the same job, as the real API does for 24 hours.
    const id = `job_${createHash("sha256").update(key).digest("hex").slice(0, 32)}`;
    const names = files.map(([, name]) => basename(name));
    const isBad = names.some((name) => name.startsWith("bad"));
    const [first = "result"] = names;
    const stem = basename(first, extname(first));
    const ending = options.to ? `.${options.to}` : extname(first);
    const made =
      tool === "file-info" || isBad ? [] : tool === "split-pdf" ? [1, 2, 3].map((at) => `${stem}-${at}`) : [stem];
    /** Keeps a result, and gives the link to it. */
    const keep = (place: string, name: string, content: string): string => {
      results.set(`/results/${id}/${place}/${name}`, content);
      return `${address}/results/${id}/${place}/${encodeURIComponent(name)}`;
    };
    const outputs = made.map((name, at) => {
      const content = `${tool}: ${names.join(" + ")}`;
      const url = keep(`${at}`, `${name}${ending}`, content);
      return {
        id: `file_${id}${at}`,
        name: `${name}${ending}`,
        size: content.length,
        label: null,
        status: "ready",
        url,
      };
    });
    const zip = keep("all", `${stem}.zip`, "a ZIP");
    return {
      id,
      tool,
      status: isBad ? "failed" : "succeeded",
      options,
      inputs: names.map((name) => ({ name, size: null })),
      input_count: names.length,
      outputs,
      output_count: outputs.length,
      download_url: outputs.length > 1 ? zip : (outputs[0]?.url ?? null),
      data: tool === "file-info" ? { format: "pdf", title: "Our secret plan" } : null,
      error: isBad ? { code: "file_damaged", message: "The file is damaged." } : null,
      warnings: names.some((name) => name.startsWith("odd"))
        ? [{ code: "font_replaced", message: `The font Gotham is not in ${first}. We used Montserrat.` }]
        : [],
      credits: isBad ? 0 : 1,
      reference: options.reference ?? null,
    };
  };

  const server = createServer(async (request, response) => {
    const { method, headers } = request;
    const address = `http://${headers.host}`;
    const url = new URL(request.url ?? "", address);
    // What the real API says beside every answer to a version that is outdated.
    for (const [name, value] of Object.entries(beside)) response.setHeader(name, value);
    const answer = (status: number, body: unknown) => {
      response.writeHead(status, { "content-type": "application/json" });
      response.end(JSON.stringify(body));
    };
    const refuse = (status: number, code: string, message: string) =>
      answer(status, { error: { code, message, param: null, retryable: false, request_id: "req_1" } });
    const result = results.get(decodeURIComponent(url.pathname));
    if (result !== undefined) {
      const name = encodeURIComponent(basename(decodeURIComponent(url.pathname)));
      response.writeHead(200, { "content-disposition": `attachment; filename*=UTF-8''${name}` });
      return response.end(result);
    }
    const [, , group, tool = ""] = url.pathname.split("/");
    // What tools and formats there are is public.
    const isPublic = method === "GET" && ["tools", "formats"].includes(group ?? "");
    if (!isPublic && headers.authorization !== `Bearer ${KEY}`)
      return refuse(401, "invalid_credentials", "The key is not right.");
    if (group === "jobs") return answer(200, { data: [], next_cursor: null });
    if (group === "account") return answer(200, ACCOUNT);
    if (group === "formats") {
      const formats = TOOLS.convert?.fields[0]?.accepts ?? [];
      const from = url.searchParams.get("from_format");
      const fitting = from ? formats.filter((name) => name === from) : formats;
      return answer(200, { data: fitting.map((name) => ({ name, converts_to: TARGETS })), next_cursor: null });
    }
    if (group !== "tools" || !TOOLS[tool]) return refuse(404, "not_found", "There is nothing here.");
    const to = url.searchParams.get("to");
    if (to && !TARGETS.includes(to)) return refuse(422, "unsupported_conversion", `We cannot make "${to}" files.`);
    if (method === "GET") return answer(200, describe(tool, to));

    const chunks: Buffer[] = [];
    for await (const chunk of request) chunks.push(chunk as Buffer);
    const body = new Response(Buffer.concat(chunks), { headers: { "content-type": headers["content-type"] ?? "" } });
    const isForm = headers["content-type"]?.startsWith("multipart/form-data");
    const fields = isForm
      ? [...(await body.formData())]
      : Object.entries((await body.json()) as object).flatMap(([name, value]) =>
          [value].flat().map((one) => [name, one] as const),
        );
    const start: Start = {
      tool,
      key: String(headers["idempotency-key"]),
      userAgent: headers["user-agent"] ?? "",
      told: String(headers["novitora-last-call"] ?? ""),
      options: {},
      files: [],
    };
    for (const [name, value] of fields)
      if (TOOLS[tool].fields.some((one) => one.name === name))
        start.files.push([name, value instanceof File ? value.name : String(value)]);
      else start.options[name] = String(value);
    const why = MONEY[basename(start.files[0]?.[1] ?? "")];
    if (why) return refuse(402, "insufficient_credits", why);
    starts.push(start);
    answer(201, run(start, address));
  });
  await new Promise<void>((resolve) => server.listen(port, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return { url, starts, beside, close: () => new Promise((resolve) => server.close(resolve)) };
};

if (import.meta.main) {
  const [, , portFile] = process.argv;
  if (!portFile) throw new Error("usage: node test/mock-api.ts <port-file>");
  const api = await startMockApi();
  writeFileSync(portFile, new URL(api.url).port);
  process.once("SIGTERM", () => process.exit(0));
}
