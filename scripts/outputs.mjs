// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
// Usage: node outputs.mjs <report.json> — run by convert.sh. Turns the novitora CLI's JSON report into
// the action's `paths` and `json` outputs and a job summary table. Paths are written relative to the
// workspace, so later steps can pass them to other actions.
import { randomUUID } from "node:crypto";
import { appendFileSync, readFileSync } from "node:fs";
import { relative } from "node:path";

const [reportPath] = process.argv.slice(2);
const { GITHUB_OUTPUT, GITHUB_STEP_SUMMARY, GITHUB_WORKSPACE } = process.env;
if (!reportPath || !GITHUB_OUTPUT) {
  console.error("outputs.mjs: needs a report path and GITHUB_OUTPUT");
  process.exit(2);
}

const report = JSON.parse(readFileSync(reportPath, "utf8"));
const workspace = GITHUB_WORKSPACE || process.cwd();
const shown = (path) => (path ? relative(workspace, path) || "." : "");
const rows = report.map((r) => ({ ...r, input: shown(r.input), output: shown(r.output) }));
const paths = rows.filter((r) => r.status === "completed").map((r) => r.output);

const multiline = (name, value) => {
  const marker = `NOVITORA_${randomUUID()}`;
  return `${name}<<${marker}\n${value}\n${marker}\n`;
};
appendFileSync(GITHUB_OUTPUT, multiline("paths", paths.join("\n")) + multiline("json", JSON.stringify(rows)));

if (GITHUB_STEP_SUMMARY) {
  const cell = (text) => String(text ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
  const lines = [
    "### Novitora Convert",
    "",
    "| File | Result | Status |",
    "| --- | --- | --- |",
    ...rows.map((r) => `| ${cell(r.input)} | ${cell(r.output || r.error)} | ${cell(r.status)} |`),
    "",
  ];
  appendFileSync(GITHUB_STEP_SUMMARY, `${lines.join("\n")}\n`);
}
console.log(`Converted ${paths.length} of ${rows.length} files.`);
