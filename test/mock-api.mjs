// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
// Usage: node test/mock-api.mjs <port-file> — a stand-in for the Novitora API, for testing the action
// without a key. It converts by echoing the upload back, fails any file named bad.*, and writes its
// port to <port-file> once it listens. Stop it with SIGTERM.
import { writeFileSync } from "node:fs";
import { createServer } from "node:http";

const portFile = process.argv[2];
if (!portFile) {
  console.error("usage: node test/mock-api.mjs <port-file>");
  process.exit(2);
}
const results = new Map();
let next = 0;

const send = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = Buffer.concat(chunks);

  const convert = url.pathname.match(/^\/v1\/convert\/([a-z0-9]+)\/([a-z0-9]+)$/);
  if (req.method === "POST" && convert) {
    if (req.headers["x-api-key"] !== "ak_mock") return send(res, 401, { statusCode: 401, message: "Invalid API key" });
    const name = /filename="([^"]+)"/.exec(body.toString("latin1"))?.[1] ?? "file";
    next += 1;
    const id = `job${next}`;
    if (name.startsWith("bad.")) return send(res, 422, { statusCode: 422, status: "failed", fileId: id, message: "Conversion failed" });
    results.set(id, Buffer.from(`converted ${name} to ${convert[2]}`));
    const stem = name.replace(/\.[^.]+$/, "");
    const host = req.headers.host;
    return send(res, 200, {
      statusCode: 200,
      status: "completed",
      fileId: id,
      fileName: `${stem}.${convert[2]}`,
      downloadLink: `http://${host}/download/${id}`,
    });
  }
  const download = url.pathname.match(/^\/download\/(job\d+)$/);
  if (req.method === "GET" && download && results.has(download[1])) {
    res.writeHead(200, { "content-type": "application/octet-stream" });
    return res.end(results.get(download[1]));
  }
  send(res, 404, { statusCode: 404, message: "Not found" });
});

server.listen(0, "127.0.0.1", () => writeFileSync(portFile, String(server.address().port)));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
