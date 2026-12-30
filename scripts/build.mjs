#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
// Usage: node scripts/build.mjs
// Puts src/main.ts and all it needs into one file, dist/index.mjs, which the runner starts as it is: nothing is
// installed while a workflow runs. The licences of what is inside go into dist/licenses.txt. The file is not made
// smaller, so that anybody can read what gets the key.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { build } from "esbuild";

const sdkFetch = "node_modules/@novitora/sdk/dist/esm/node-fetch.js";
if (!existsSync(sdkFetch))
  throw new Error(
    `build: ${sdkFetch} is missing; npm may have nested @novitora/sdk under node_modules/novitora (update src/github-cache.ts)`,
  );

const header = readFileSync("src/main.ts", "utf8").split("\n").slice(0, 3).join("\n");
const { metafile } = await build({
  entryPoints: ["src/main.ts"],
  outfile: "dist/index.mjs",
  bundle: true,
  platform: "node",
  target: "node24",
  format: "esm",
  charset: "utf8",
  legalComments: "none",
  metafile: true,
  logLevel: "warning",
  banner: { js: header },
});

const line = `\n${"-".repeat(80)}\n\n`;
const folders = Object.keys(metafile.inputs).flatMap((path) => /^.*node_modules\/(?:@[^/]+\/)?[^/]+/.exec(path) ?? []);
const texts = [...new Set(folders)].sort().map((folder) => {
  const { name, version, license } = JSON.parse(readFileSync(join(folder, "package.json"), "utf8"));
  const file = readdirSync(folder)
    .sort()
    .find((one) => /^licen[cs]e/i.test(one));
  if (!file) throw new Error(`build: ${name} has no licence file`);
  // A package that has others inside it, such as the command line, brings their licences along.
  const inner = join(folder, "dist/licenses.txt");
  const own = `${name} ${version} (${license})\n\n${readFileSync(join(folder, file), "utf8").trim()}\n`;
  return existsSync(inner) ? `${own}${line}${readFileSync(inner, "utf8")}` : own;
});
writeFileSync("dist/licenses.txt", texts.join(line));
console.log(`build: dist/index.mjs with ${texts.length} packages: ${[...new Set(folders)].sort().join(", ")}`);
