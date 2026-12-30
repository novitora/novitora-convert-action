// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { appendFileSync } from "node:fs";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { EXIT_FAILED, EXIT_USAGE, type Result, run } from "novitora";
import { CacheClosedError, missingCache, whyNot } from "./github-cache.js";
import { Kept } from "./kept.js";
import { type Mark, markFailures, markWarnings, nameOf, putUp } from "./marks.js";
import {
  choice,
  env,
  filled,
  fromWorkspace,
  InputError,
  input,
  isOn,
  linesOf,
  log,
  setOutput,
  tellRunner,
  workspace,
} from "./runner.js";
import { noteOf, summaryOf } from "./summary.js";
import { checkInside, checkWay } from "./ways.js";

/** A job works for 45 minutes at most, and can stand in line behind another one. A limit that lasts for longer is told at once. */
const MAX_WAIT_SECONDS = 7200;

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

/** What the command line says, with the names that things have in a workflow. */
const inWorkflow = (text: string): string =>
  text
    .trimEnd()
    .replace(/^novitora: /, "")
    .replace("NOVITORA_BASE_URL", "base-url")
    .replace(/^Only one thing can come through the pipe.*/, "A line is only a dash. Write a file of that name as ./-")
    .replace("pass --again.", "set `again: true`.")
    .replace("--again --overwrite makes", "`again: true` makes")
    .replace(
      / Get the result with: novitora jobs wait \S+ --out <path>/,
      " Run the workflow again within 24 hours to get it.",
    )
    .replace(/--exclude "(.*?)" fits/, "!$1 fits")
    .replace(" left out by --exclude", " left out by a line with !")
    .replace("--exclude leaves", "A line with ! leaves")
    .replace("--exclude is empty. Is a variable not set?", "A line of files has nothing behind its !.")
    .replace(/, but --file (\S+) needs it/, ", but $1 in file-fields needs it")
    .replace(/ (is|are) done already in .+?, so nothing was sent/, " came from the cache, so nothing was sent")
    // Everybody can read the log of a public repository, so what is in the account, and what the key may still spend, stay
    // out of it.
    .replace(/(At least [\d,]+ credits?\.).*?( That is not enough for all of them\.)?$/s, "$1$2")
    .replace(/,? and you (only )?have [\d.,]*\d( credits?)?( left)?/g, ", more than you have")
    .replace(
      /may use [\d.,]*\d credits? (?:an?|per|each) (\w+) and has (?:[\d.,]*\d|none)( credits?)? left(, and this \w+ needs [\d,]*\d)?/g,
      "has too little left for the $1",
    )
    .replace(/limit of [\d.,]*\d credits? (?:an?|per|each) (\w+)/g, "limit for the $1");

const hostOf = (address: string): string => (URL.canParse(address) ? new URL(address).hostname : address);

interface Outcome {
  code: number;
  report: Result[];
  /** The last line that the command line said. */
  last: string;
  /** Why it did nothing, when that is as it should be. */
  nothing?: string;
}

const NO_KEY = "A run for a pull request from a fork or from Dependabot gets no secrets.";

/** Yellow marks that are not about one file. */
const remarks: Mark[] = [];
const remark = (text: string): void => {
  remarks.push({ text });
  log(text);
};

// The library says with this that its version, or a tool, is going to end: once, whatever the number of files. In the log
// nobody reads it, so it becomes a mark on the page of the run.
console.warn = (text: string): void => void remarks.push({ text });

/** What `cache: true` asks for. Without a cache the work is done all the same. */
const openCache = async (
  work: unknown,
  files: unknown,
  apiKey: string,
  signal: AbortSignal,
): Promise<Kept | undefined> => {
  const missing = missingCache();
  if (missing) {
    remark(`There is no cache here: ${missing}. So every file is made anew.`);
    return undefined;
  }
  const kept = new Kept(
    await mkdtemp(join(env.RUNNER_TEMP || tmpdir(), "novitora-cache-")),
    work,
    files,
    apiKey,
    signal,
  );
  await kept.load().catch((error) => {
    if (signal.aborted) return;
    const text = `The cache cannot be read: ${whyNot(error)}. So every file is made anew.`;
    if (error instanceof CacheClosedError) log(text);
    else remark(text);
  });
  return kept;
};

const saveCache = async (kept: Kept, report: Result[], signal: AbortSignal): Promise<void> => {
  try {
    if (await kept.save(report)) log("The results are in the cache for the next run.");
  } catch (error) {
    if (signal.aborted) return;
    const text = `The cache cannot be written: ${whyNot(error)}. The next run makes these files anew.`;
    if (error instanceof CacheClosedError) log(text);
    else remark(text);
  }
};

/** Runs the command line. Gives its exit code and its report with an entry for each job. */
const work = async (tool: string, signal: AbortSignal): Promise<Outcome> => {
  const apiKey = input("api-key");
  // First of all. GitHub itself hides only what comes from a secret.
  for (const line of linesOf(apiKey)) tellRunner("add-mask", line);
  // All inputs are looked at first, so that a slip does not wait for the first run with a key.
  const withoutKey = choice("without-key", ["fail", "skip"]);
  const ifNothing = choice("if-no-files-found", ["error", "warn", "ignore"]);
  const isCached = isOn("cache");
  const flags = ["together", "each", "again"].filter(isOn);
  const out = filled("output-dir");
  const options = optionsOf(input("options"));
  if (!apiKey) {
    if (withoutKey === "skip") {
      const nothing = `Nothing was converted, because there is no API key. ${NO_KEY}`;
      return { code: 0, report: [], last: "", nothing };
    }
    throw new InputError(`api-key is empty. Give it a secret, such as \${{ secrets.NOVITORA_API_KEY }}. ${NO_KEY}`);
  }

  // Only now: it can come from a secret as the key does, and is empty when that is.
  const baseUrl = filled("base-url");
  // `!(a|b).docx` is a pattern as in a shell.
  const lines = linesOf(input("files"));
  const isOut = (line: string) => /^!(?!\()/.test(line);
  const files = lines.filter((line) => !isOut(line));
  const beside = linesOf(input("file-fields"));
  checkWay("output-dir", out);
  checkInside("output-dir", out);
  for (const one of files) checkWay("files", one);
  for (const one of beside) checkWay("file-fields", one.slice(one.indexOf("=") + 1));

  const args = [
    "run",
    "--json",
    "--overwrite",
    `--max-wait=${MAX_WAIT_SECONDS}`,
    `--out=${out}/`,
    "--options=-",
    ...flags.map((name) => `--${name}`),
    ...lines.filter(isOut).map((line) => `--exclude=${line.slice(1).trim()}`),
  ];
  for (const name of ["to", "from"]) if (input(name)) args.push(`--${name}=${input(name)}`);
  for (const line of beside) args.push(`--file=${line}`);

  // What a server for tests made is nothing for a step with the real one. What `again` makes takes the place of what was
  // there.
  const how = [
    tool,
    input("to"),
    input("from"),
    flags.includes("together"),
    flags.includes("each"),
    options,
    hostOf(baseUrl),
  ];
  // A web page or a text behind a link is read anew each time, so its result is of no use to the next run.
  const isLink =
    files.length === 0 && beside.length === 0 && /"\s*https?:\/\/[^"\s]+\s*"/i.test(options.replaceAll("\\/", "/"));
  const kept = isCached && !isLink ? await openCache(how, [lines, beside, out], apiKey, signal) : undefined;
  if (kept) args.push(`--record=${kept.record}`);
  // Behind `--` nothing is read as a flag, so the name of a file cannot change what is done.
  args.push("--", tool, ...files);

  const version = (env.GITHUB_ACTION_REF ?? "").replace(/[^\w.-]/g, "-");
  let said = "";
  let last = "";
  let endsWithWords = false;
  let isNothing = false;
  const code = await run(args, {
    cwd: workspace,
    // Little else of the environment: a step before this one can have set an address there, which would get the key.
    env: {
      NOVITORA_API_KEY: apiKey,
      NOVITORA_BASE_URL: baseUrl,
      NOVITORA_USER_AGENT: version ? `novitora-action/${version}` : "novitora-action",
      NOVITORA_TELEMETRY: env.NOVITORA_TELEMETRY,
    },
    signal,
    ...(kept ? { restore: kept.restore } : {}),
    ...(ifNothing === "error"
      ? {}
      : {
          nothingFound: (text: string) => {
            isNothing = true;
            if (ifNothing === "warn") remark(inWorkflow(text));
            else log(inWorkflow(text));
          },
        }),
    io: {
      stdout: (text) => {
        said += text;
        endsWithWords = false;
      },
      stderr: (text) => {
        last = inWorkflow(text);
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
  const report = ((said ? JSON.parse(said) : []) as Result[]).filter(isJob);
  if (kept) {
    if (!signal.aborted) await saveCache(kept, report, signal);
    await kept.close();
  }
  for (const one of report) {
    one.inputs = one.inputs.map(fromWorkspace);
    one.outputs = one.outputs.map(fromWorkspace);
    if (one.error) one.error.message = inWorkflow(one.error.message);
  }
  return {
    code: 0,
    report,
    last,
    ...(code === 0 && report.length === 0 && isNothing
      ? { nothing: "Nothing was converted: no files were found." }
      : {}),
  };
};

// The runner sends these when somebody cancels the run.
const stop = new AbortController();
for (const signal of ["SIGINT", "SIGTERM"] as const) process.once(signal, () => stop.abort());

const tool = input("tool") || "convert";
const { code, report, last, nothing } = await work(tool, stop.signal).catch((error: unknown): Outcome => {
  if (error instanceof InputError) return { code: EXIT_USAGE, report: [], last: error.message };
  // Nobody expected it, so nobody knows what stands in it. Thrown on, it would reach the log as it is.
  log(inWorkflow(String(error instanceof Error ? error.stack : error)));
  return { code: EXIT_FAILED, report: [], last: inWorkflow(String(error)) };
});

const list = JSON.stringify(report);
setOutput("paths", report.flatMap(({ outputs }) => outputs).join("\n"));
setOutput("json", list);
// A variable of the environment holds 128 KB on Linux, and a list of a few hundred files is longer.
const temporary = env.RUNNER_TEMP || tmpdir();
const file = join(await mkdtemp(join(temporary, "novitora-")), "results.json");
await writeFile(file, list);
setOutput("json-file", file);

if (nothing) log(nothing);
// What a tool found out goes nowhere but into the outputs: many people can read the log and the summary.
const summary = nothing ? noteOf(tool, nothing) : report.length > 0 ? summaryOf(tool, report) : "";
if (summary && env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, summary);
for (const one of report) for (const path of one.outputs) log(`${nameOf(one, tool)} -> ${path}`);
markWarnings(tool, report, remarks);
if (code !== 0 && !markFailures(tool, report)) putUp("error", { text: last });
process.exitCode = code;
