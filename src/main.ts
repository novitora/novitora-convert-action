// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { randomUUID } from "node:crypto";
import { appendFileSync } from "node:fs";
import { isAbsolute, relative, sep } from "node:path";
import { EXIT_USAGE, type Result, run } from "novitora";

const { env } = process;
const workspace = env.GITHUB_WORKSPACE || process.cwd();

/** An input is wrong, and nothing was sent. */
class InputError extends Error {}

/** An input of action.yml, as the runner passes it. */
const input = (name: string): string => (env[`INPUT_${name.toUpperCase()}`] ?? "").trim();

/** One that has a default, so it is empty only when somebody gave it something empty. */
const filled = (name: string): string => {
  const value = input(name);
  if (!value) throw new InputError(`${name} is empty. Is a variable not set?`);
  return value;
};

const linesOf = (text: string): string[] =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

const flag = (name: string): string[] => {
  const value = input(name).toLowerCase();
  if (!["", "true", "false"].includes(value)) throw new InputError(`${name} has to be true or false.`);
  return value === "true" ? [`--${name}`] : [];
};

/** The tool's options as JSON: `name=value` on each line, or JSON already, in which a text can have several lines. */
const optionsOf = (text: string): string => {
  if (text.startsWith("{")) return text;
  const pairs = linesOf(text).map((line, at) => {
    const [, name, value] = /^(\w+)\s*=\s*(.*)$/.exec(line) ?? [];
    // Without the line itself: it can be a part of a password.
    if (name === undefined)
      throw new InputError(
        `Line ${at + 1} of options is not name=value. Write the options as JSON when a text has several lines.`,
      );
    return [name, value];
  });
  return JSON.stringify(Object.fromEntries(pairs));
};

/** Tells the runner something. It reads such lines out of the log, one command on each. */
const tellRunner = (command: string, text: string): void => {
  const line = text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
  console.log(`::${command}::${line}`);
};

// The library says with this that its version, or a tool, is going to end: once, whatever the number of files. In the log
// nobody reads it, so it becomes a warning on the page of the run.
console.warn = (text: string): void => tellRunner("warning title=Novitora", withoutControls(text));

/** A line for people. No name of a file in it is a command: those begin a line with `::`, or have `##[` anywhere. */
const log = (text: string): void => console.log(`novitora: ${text}`.replace(/\p{Cc}/gu, " ").replaceAll("##[", "## ["));

const setOutput = (name: string, value: string): void => {
  const end = randomUUID();
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, `${name}<<${end}\n${value}\n${end}\n`);
};

/** As seen from the workspace, and with `/` on Windows too. Links and ids stay as they are. */
const fromWorkspace = (path: string): string =>
  isAbsolute(path) ? relative(workspace, path).split(sep).join("/") : path;

/** The beginning of a long list, and how much more there is. */
const some = (all: string[], most: number): string[] =>
  all.length > most ? [...all.slice(0, most), `and ${all.length - most} more`] : all;

/** Without what a terminal would obey, such as a colour. The ends of lines stay: whoever takes this writes them safely. */
const withoutControls = (text: string): string => text.replace(/(?![\r\n])\p{Cc}/gu, " ");

const html = (text: string): string =>
  withoutControls(text).replace(/[&<>"'\r\n]/g, (one) => `&#${one.charCodeAt(0)};`);

/** A table for the page of the run, first the files that did not work out. */
const summaryOf = (tool: string, report: Result[]): string => {
  const sorted = [...report].sort((a, b) => Number(b.error !== null) - Number(a.error !== null));
  const cell = (texts: string[]) => `<td>${some(texts, 5).map(html).join("<br>")}</td>`;
  // GitHub takes 1 MB of it.
  const rows = sorted
    .slice(0, 500)
    .map(({ inputs, outputs, status, error }) =>
      [inputs, error ? [error.message] : outputs, [status]].map(cell).join(""),
    );
  if (sorted.length > rows.length) rows.push(`<td>and ${sorted.length - rows.length} more</td>`);
  const table = ["<th>File</th><th>Result</th><th>Status</th>", ...rows].map((row) => `<tr>${row}</tr>`).join("\n");
  return `<h3>Novitora: ${html(tool)}</h3>\n<table>\n${table}\n</table>\n\n`;
};

/** Runs the command line. Gives its exit code, its report with an entry for each job, and the last line it said. */
const work = async (tool: string, signal: AbortSignal): Promise<{ code: number; report: Result[]; last: string }> => {
  const apiKey = input("api-key");
  // First of all. GitHub itself hides only what comes from a secret.
  for (const line of linesOf(apiKey)) tellRunner("add-mask", line);
  if (!apiKey)
    throw new InputError(
      `api-key is empty. Give it a secret, such as \${{ secrets.NOVITORA_API_KEY }}. A run for a pull request from a fork or from Dependabot gets no secrets.`,
    );

  const args = [
    "run",
    "--json",
    "--overwrite",
    `--out=${filled("output-dir")}/`,
    "--options=-",
    ...flag("together"),
    ...flag("each"),
    ...flag("again"),
  ];
  for (const name of ["to", "from"]) if (input(name)) args.push(`--${name}=${input(name)}`);
  for (const line of linesOf(input("file-fields"))) args.push(`--file=${line}`);
  // Behind `--` nothing is read as a flag, so the name of a file cannot change what is done.
  args.push("--", tool, ...linesOf(input("files")));
  const options = optionsOf(input("options"));

  const version = (env.GITHUB_ACTION_REF ?? "").replace(/[^\w.-]/g, "-");
  let out = "";
  let last = "";
  let endsWithWords = false;
  const code = await run(args, {
    cwd: workspace,
    // Nothing else of the environment: a step before this one can have set an address there, which would get the key.
    env: {
      NOVITORA_API_KEY: apiKey,
      NOVITORA_BASE_URL: filled("base-url"),
      NOVITORA_USER_AGENT: version ? `novitora-action/${version}` : "novitora-action",
    },
    signal,
    io: {
      stdout: (text) => {
        out += text;
        endsWithWords = false;
      },
      stderr: (text) => {
        last = text
          .replace(/^novitora: /, "")
          .replace("NOVITORA_BASE_URL", "base-url")
          .trimEnd();
        log(last);
        endsWithWords = true;
      },
      stdin: async () => options,
    },
  });
  // When the whole line has failed, the command answers with one entry that is no job. The outputs list jobs only. A job
  // without files, such as that of a web page, looks the same when it fails before it has an id. But why a job failed is
  // said before the report, and why the line failed behind it.
  const isJob = ({ inputs, job_id, error }: Result): boolean =>
    inputs.length > 0 ||
    job_id !== null ||
    error === null ||
    !(endsWithWords || ["wrong_command", "stopped"].includes(error.code ?? ""));
  const report = ((out ? JSON.parse(out) : []) as Result[]).filter(isJob);
  for (const one of report) {
    one.inputs = one.inputs.map(fromWorkspace);
    one.outputs = one.outputs.map(fromWorkspace);
  }
  return { code, report, last };
};

// The runner sends these when somebody cancels the run.
const stop = new AbortController();
for (const signal of ["SIGINT", "SIGTERM"] as const) process.once(signal, () => stop.abort());

const tool = input("tool") || "convert";
const { code, report, last } = await work(tool, stop.signal).catch((error: unknown) => {
  if (!(error instanceof InputError)) throw error;
  return { code: EXIT_USAGE, report: [], last: error.message };
});
setOutput("paths", report.flatMap(({ outputs }) => outputs).join("\n"));
setOutput("json", JSON.stringify(report));
// What a tool found out goes nowhere but into `json`: many people can read the log and the summary.
if (report.length > 0 && env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, summaryOf(tool, report));
/** A job without files, such as that of a web page, goes by the name of its tool. */
const nameOf = ({ inputs }: Result): string => some(inputs, 2).join(", ") || tool;
for (const one of report) for (const path of one.outputs) log(`${nameOf(one)} -> ${path}`);
if (code !== 0) {
  const failed = report.find(({ error }) => error !== null);
  const about = failed ? `${nameOf(failed)}: ${failed.error?.message}` : last;
  tellRunner("error title=Novitora", withoutControls(failed && report.length > 1 ? `${about} ${last}` : about));
}
process.exitCode = code;
