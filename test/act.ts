// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, expect, vi } from "vitest";
import { KEY, startMockApi } from "./mock-api.js";

// Runs dist/index.mjs, the file that the runner starts. After a change in src/, run `npm run build` first.
const ACTION = fileURLToPath(new URL("../dist/index.mjs", import.meta.url));
// Some tests start the action many times, and on a busy machine each start takes a while.
vi.setConfig({ testTimeout: 60_000 });
export let folder: string;
export let workspace: string;
export let api: Awaited<ReturnType<typeof startMockApi>>;
beforeEach(async () => {
  folder = await realpath(await mkdtemp(join(tmpdir(), "novitora-action-")));
  await newWorkspace();
  api = await startMockApi();
});
afterEach(async () => {
  await api.close();
  await rm(folder, { recursive: true, force: true });
});

/** An empty folder, as each build begins with. */
export const newWorkspace = async (): Promise<void> => {
  workspace = await mkdtemp(join(folder, "workspace-"));
};
/** An API that knows nothing of the runs before. */
export const newApi = async (): Promise<void> => {
  await api.close();
  api = await startMockApi();
};

export const put = async (...names: string[]) => {
  for (const name of names) {
    await mkdir(dirname(join(workspace, name)), { recursive: true });
    await writeFile(join(workspace, name), `about ${name}`);
  }
};
export const read = (name: string) => readFile(join(workspace, name), "utf8");

/** Runs the action as a runner does: inputs and files in the environment, defaults filled in. */
export const act = async (inputs: Record<string, string>, more: Record<string, string> = {}) => {
  await mkdir(join(folder, "temp"), { recursive: true });
  const files = { GITHUB_OUTPUT: join(folder, "output"), GITHUB_STEP_SUMMARY: join(folder, "summary") };
  for (const file of Object.values(files)) await writeFile(file, "");
  const given = {
    tool: "convert",
    "output-dir": "novitora-output",
    together: "false",
    "api-key": KEY,
    "base-url": api.url,
    ...inputs,
  };
  const env: Record<string, string | undefined> = {
    ...process.env,
    ...files,
    RUNNER_TEMP: join(folder, "temp"),
    GITHUB_WORKSPACE: workspace,
    GITHUB_ACTION_REF: "v1",
    NOVITORA_TELEMETRY: undefined, // whoever runs the tests may have set it
    ...more,
  };
  for (const [name, value] of Object.entries(given)) env[`INPUT_${name.toUpperCase()}`] = value;
  const child = spawn(process.execPath, [ACTION], { cwd: workspace, env });
  let log = "";
  for (const stream of [child.stdout, child.stderr])
    stream.on("data", (chunk) => {
      log += chunk;
    });
  const exit = await new Promise((resolve) => child.once("close", resolve));
  const outputs: Record<string, string> = {};
  const written = await readFile(files.GITHUB_OUTPUT, "utf8");
  const ends = new Set<string>();
  for (const [, name = "", end = "", value = ""] of written.matchAll(/^([\w-]+)<<(.+)\n([\s\S]*?)\n\2$/gm)) {
    outputs[name] = value;
    ends.add(end);
  }
  // Whoever knew where an output ends could write another one with the name of a file.
  expect(ends.size).toBe(3);
  const list = await readFile(outputs["json-file"] ?? "", "utf8");
  expect(list).toBe(outputs.json);
  return {
    exit,
    log: log.replaceAll("\r\n", "\n"),
    paths: outputs.paths?.split("\n").filter(Boolean).sort(),
    json: JSON.parse(outputs.json ?? "null"),
    summary: await readFile(files.GITHUB_STEP_SUMMARY, "utf8"),
  };
};
