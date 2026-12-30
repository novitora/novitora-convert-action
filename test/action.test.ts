// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { chmod, readdir, rm, symlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Result } from "novitora";
import { describe, expect, it } from "vitest";
import { summaryOf } from "../src/summary.js";
import { act, api, folder, put, read, workspace } from "./act.js";
import { KEY } from "./mock-api.js";

const isWindows = process.platform === "win32";

describe("a run that works", () => {
  it("converts what the lines name, and tells later steps where the results are", async () => {
    await put("docs/a.docx", "docs/sub/b.docx", "c.md");
    const { exit, log, paths, json, summary } = await act({ files: "docs/**/*.docx\n\n  c.md  \n", to: "pdf" });
    expect({ exit, paths }).toEqual({
      exit: 0,
      paths: ["novitora-output/a.pdf", "novitora-output/c.pdf", "novitora-output/sub/b.pdf"],
    });
    expect(await read("novitora-output/sub/b.pdf")).toBe("convert: b.docx");
    expect(json).toHaveLength(3);
    expect(json[0]).toMatchObject({ inputs: ["docs/a.docx"], outputs: ["novitora-output/a.pdf"], credits: 1 });
    expect(log).toContain("novitora: docs/sub/b.docx -> novitora-output/sub/b.pdf\n");
    // The log of a public repository is public.
    expect(log).toContain("novitora: 3 files, 48 bytes. At least 3 credits.\n");
    expect(log).not.toContain("1,000");
    expect(summary.match(/<td>succeeded<\/td>/g)).toHaveLength(3);
    expect(api.starts[0]?.userAgent).toMatch(/^novitora-action\/v1 novitora-cli\/\S+ novitora-node\//);
  });

  it("says how the calls before ended, unless NOVITORA_TELEMETRY switches it off", async () => {
    // More files than are sent at the same time.
    const names = Array.from({ length: 20 }, (_, place) => `docs/${place}.docx`);
    await put(...names);
    await act({ files: "docs/", to: "pdf" });
    const told = () => api.starts.map((start) => start.told).join("");
    expect(told()).toContain("start;end=ok;ms=");
    expect(told()).not.toMatch(/docx|pdf|nvt/);
    api.starts.length = 0;
    await act({ files: "docs/", to: "pdf", again: "true" }, { NOVITORA_TELEMETRY: "0" });
    expect(api.starts).toHaveLength(20);
    expect(told()).toBe("");
  });

  it("replaces what lies in the folder for the results", async () => {
    await put("a.docx", "public/a.pdf");
    expect((await act({ files: "a.docx", to: "pdf", "output-dir": "public" })).paths).toEqual(["public/a.pdf"]);
    expect(await read("public/a.pdf")).toBe("convert: a.docx");
  });

  it("starts the same work anew only when `again` says so", async () => {
    await put("a.docx");
    for (const again of ["false", "false", "true"]) await act({ files: "a.docx", to: "pdf", again });
    const [first, second, third] = api.starts.map(({ key }) => key);
    expect(second).toBe(first);
    expect(third).not.toBe(first);
  });

  it("takes options as lines, or as JSON for a text with two lines", async () => {
    await put("a.pdf");
    const run = (options: string) => act({ tool: "add-watermark", files: "a.pdf", options });
    await run("text = Draft = not final\n\ncolor=red");
    await run('{"text": "First line\\nsecond line", "color": "red"}');
    expect(api.starts.map(({ options }) => options)).toMatchObject([
      { text: "Draft = not final", color: "red" },
      { text: "First line\nsecond line", color: "red" },
    ]);
  });

  it("runs tools with a second file, with all files in one job, and with a link", async () => {
    await put("film.mp4", "film.srt", "1.png", "2.png", "book.pdf");
    await act({ tool: "add-subtitles", files: "film.mp4", "file-fields": "subtitles=film.srt" });
    const album = await act({ files: "*.png", to: "pdf", together: "true", "output-dir": "album.v2" });
    expect(album.paths).toEqual(["album.v2/1.pdf"]);
    await act({ files: "https://example.com/letter.docx", to: "pdf" });
    expect(api.starts.map(({ files }) => files)).toEqual([
      [
        ["file", "film.mp4"],
        ["subtitles", "film.srt"],
      ],
      [
        ["files", "1.png"],
        ["files", "2.png"],
      ],
      [["file", "https://example.com/letter.docx"]],
    ]);
    expect((await act({ tool: "split-pdf", files: "book.pdf" })).paths).toEqual(["novitora-output/book.zip"]);
    const { paths } = await act({ tool: "split-pdf", files: "book.pdf", each: "true", "output-dir": "pages" });
    expect(paths).toEqual(["pages/book-1.pdf", "pages/book-2.pdf", "pages/book-3.pdf"]);
  });

  it("runs a tool that takes a text in the place of a file", async () => {
    const { exit, log, paths } = await act({ tool: "make-speech", options: "text=It is ready.", to: "mp3" });
    expect({ exit, paths }).toEqual({ exit: 0, paths: ["novitora-output/result.mp3"] });
    expect(api.starts[0]).toMatchObject({ files: [], options: { text: "It is ready.", to: "mp3" } });
    expect(log).toContain("novitora: make-speech -> novitora-output/result.mp3\n");
  });

  it("gives what a tool finds only to later steps, because others can read the log", async () => {
    await put("plan.pdf");
    const { exit, log, json, summary } = await act({ tool: "file-info", files: "plan.pdf" });
    expect({ exit, data: json[0].data }).toEqual({ exit: 0, data: { format: "pdf", title: "Our secret plan" } });
    expect(log + summary).not.toContain("secret");
  });

  it("shows once on the page of the run that its version is outdated", async () => {
    await put("a.docx", "b.docx", "c.docx");
    const page = "https://novitora.com/docs/api/sdk-versions/action-1.1.0";
    Object.assign(api.beside, {
      deprecation: "@1893456000",
      sunset: "\u009b31mWed, 01 Jan 2031 00:00:00 GMT",
      link: `<${page}>; rel="deprecation"; type="text/html"`,
    });
    const { exit, log, json } = await act({ files: "*.docx", to: "pdf" }, { GITHUB_ACTION_REF: "v1.1.0" });
    expect({ exit, jobs: json.length }).toEqual({ exit: 0, jobs: 3 });
    const warnings = log.split("\n").filter((line) => line.includes("outdated"));
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toMatch(/^::warning title=Novitora::/);
    expect(warnings[0]).not.toMatch(/\p{Cc}/u);
    for (const part of [page, "Wed, 01 Jan 2031", "novitora-action/v1.1.0"]) expect(warnings[0]).toContain(part);
  });
});

describe("a run that fails", () => {
  it("does the other files, fails, and says why where people look", async () => {
    await put("bad.docx", "good.docx");
    const { exit, log, paths, summary } = await act({ files: "*.docx", to: "pdf" });
    expect({ exit, paths }).toEqual({ exit: 1, paths: ["novitora-output/good.pdf"] });
    expect(log).toContain("novitora: 1 of 2 files done, 1 failed.\n");
    expect(log).toContain("::error file=bad.docx,title=Novitora::bad.docx: The file is damaged.\n");
    expect(summary).toContain("<p>2 files: 1 done, 1 failed. 15 bytes became 18 bytes. 1 credit.</p>");
    const [bad, good] = ["bad.docx</td><td>The file is damaged.</td><td>14 bytes</td><td></td><td>0", "good.docx"];
    expect(summary).toContain(`<tr><td>${bad}</td><td>failed</td></tr>\n<tr><td>${good}</td>`);
  });

  it("refuses a wrong input before anything is sent", async () => {
    await put("a.docx", "a.pdf");
    const slips: [inputs: Record<string, string>, message: string][] = [
      [{ files: "a.docx", to: "pdf", "api-key": "" }, "api-key is empty. Give it a secret, such as ${{ secrets."],
      [{ files: "a.docx", to: "pdf", "output-dir": " " }, "output-dir is empty"],
      [{ files: "a.docx", to: "pdf", together: "yes" }, "together has to be true or false"],
      [{ tool: "add-watermark", files: "a.pdf", options: "text=Draft\nhidden" }, "Line 2 of options is not name=value"],
      [{ tool: "add-watermark", files: "a.pdf", options: '{"text": "hidden' }, "--options is not JSON"],
      [{ files: "a.docx" }, "Say with --to what to make"],
      [{ files: " \n ", to: "pdf" }, "Say which files"],
      [{ files: "*.odt", to: "pdf" }, 'No files match "*.odt"'],
      [{ files: "a.docx\n!", to: "pdf" }, "A line of files has nothing behind its !."],
      [{ files: "a.docx\n!*.docx", to: "pdf" }, "A line with ! leaves out every file."],
      [{ tool: "nonsense", files: "a.docx" }, "There is no tool `nonsense`"],
      [{ files: "a.docx", to: "pdf", options: "qualty=7" }, "convert has no option"],
      [{ files: "-", to: "pdf" }, "A line is only a dash. Write a file of that name as ./-"],
    ];
    for (const [inputs, message] of slips) {
      const { exit, log, paths, json, summary } = await act(inputs);
      expect({ inputs, exit, paths, json, summary }).toEqual({ inputs, exit: 2, paths: [], json: [], summary: "" });
      expect(log).toContain(`::error title=Novitora::${message}`);
      expect(log).not.toContain("hidden");
    }
    expect(api.starts).toHaveLength(0);
  });

  it("lists jobs only, also when a tool without files fails", async () => {
    const speech = { tool: "make-speech", options: "text=It is ready.", to: "mp3" };
    // Nothing answers, so there is no job.
    const none = await act({ ...speech, "base-url": "http://127.0.0.1:9" });
    expect(none).toMatchObject({ json: [], summary: "" });
    expect(none.exit).not.toBe(0);
    expect(none.log).toMatch(/::error title=Novitora::(?!make-speech)/);
    // The key is refused when the job starts: that is one that failed.
    const refused = await act({ ...speech, "api-key": "nvt_live_eu_wrong" });
    expect(refused).toMatchObject({ exit: 3, json: [{ inputs: [], job_id: null }] });
    expect(refused.summary).toContain("The key is not right.");
  });

  it("hides the key first of all, and tells a wrong one from a broken file", async () => {
    await put("a.docx");
    const { exit, log } = await act({ files: "a.docx", to: "pdf", "api-key": "nvt_live_eu_100%wrong" });
    expect({ exit, first: log.split("\n")[0] }).toEqual({ exit: 3, first: "::add-mask::nvt_live_eu_100%25wrong" });
    expect(log.split("nvt_live")).toHaveLength(2);
    expect(log).toContain("The key is not right.");
  });

  it("stops when the run is cancelled", async () => {
    await put("a.docx");
    // As soon as the action listens for it.
    const cancel = "process.on('newListener',(e)=>e==='SIGINT'&&setImmediate(()=>process.emit(e)))";
    const { exit, log } = await act(
      { files: "a.docx", to: "pdf" },
      { NODE_OPTIONS: `--import=data:text/javascript,${cancel}` },
    );
    expect({ exit, log }).toEqual({ exit: 130, log: expect.stringContaining("stopped") });
    const one = { inputs: ["a.docx"], outputs: [], error: null, credits: null, input_bytes: 7, output_bytes: null };
    const report = ["succeeded", "running", "not_started"].map((status) => ({ ...one, status }) as unknown as Result);
    expect(summaryOf("convert", report)).toContain("<p>3 files: 1 done, 2 not finished. 0 credits.</p>");
  });
});

describe("marks at the files", () => {
  const marksIn = (log: string, kind: string) => log.split("\n").filter((line) => line.startsWith(`::${kind} `));
  const numbered = (start: string, count: number) =>
    Array.from({ length: count }, (_, at) => `docs/${start}${String(at).padStart(2, "0")}.docx`);

  it("stand at each file that failed, and the tenth counts the rest", async () => {
    await put(...numbered("bad", 6), "docs/good.docx");
    const six = marksIn((await act({ files: "docs", to: "pdf" })).log, "error");
    const markAt = (path: string) => `::error file=${path},title=Novitora::${path}: The file is damaged.`;
    expect(six).toEqual(numbered("bad", 6).map(markAt));
    await put(...numbered("bad", 20));
    const { exit, log, summary } = await act({ files: "docs", to: "pdf" });
    expect(marksIn(log, "error")).toEqual([
      ...numbered("bad", 20).slice(0, 9).map(markAt),
      "::error title=Novitora::11 more files failed. The log has all of them.",
    ]);
    for (const path of numbered("bad", 20)) expect(log).toContain(`${path}: The file is damaged.`);
    expect({ exit, rows: summary.match(/<td>failed<\/td>/g)?.length }).toEqual({ exit: 1, rows: 20 });
  });

  it("say once that the others were not sent", async () => {
    await put(...numbered("a", 30));
    const { exit, log } = await act({ files: "docs", to: "pdf", "api-key": "nvt_live_eu_wrong" });
    const marks = marksIn(log, "error");
    expect(exit).toBe(3);
    expect(marks.length).toBeLessThanOrEqual(10);
    expect(marks.filter((one) => /\d+ files were not sent/.test(one)).length).toBeLessThanOrEqual(1);
    const refused = { status: "not_started", code: "invalid_api_key", message: "The key is not right." };
    const unsent = { ...refused, code: null, message: "Not sent, because the answer would be the same." };
    const report = [refused, unsent, unsent].map(({ status, ...error }) => ({
      ...{ inputs: ["a.docx"], outputs: [], credits: null, input_bytes: 7, output_bytes: null },
      ...{ status, error },
    })) as unknown as Result[];
    expect(summaryOf("convert", report)).toContain("<p>3 files: 0 done, 1 failed, 2 not sent. 0 credits.</p>");
  });

  it("are yellow for a remark, and none stands at a link or outside the workspace", async () => {
    await put(...numbered("odd", 12));
    const { exit, log } = await act({ files: "docs", to: "pdf" });
    const marks = marksIn(log, "warning");
    expect({ exit, count: marks.length }).toEqual({ exit: 0, count: 10 });
    const font = "The font Gotham is not in odd00.docx. We used Montserrat.";
    expect(marks[0]).toBe(`::warning file=docs/odd00.docx,title=Novitora::docs/odd00.docx: ${font}`);
    expect(marks[9]).toBe("::warning title=Novitora::3 more remarks. The log has all of them.");
    await writeFile(join(workspace, "..", "bad.docx"), "");
    const { log: other } = await act({ files: "https://example.com/bad.docx\n../bad.docx", to: "pdf" });
    expect(marksIn(other, "error")).toEqual([
      "::error title=Novitora::https://example.com/bad.docx: The file is damaged.",
      "::error title=Novitora::../bad.docx: The file is damaged.",
    ]);
  });

  it.skipIf(isWindows)("stand at the right file whatever its name is", async () => {
    await put("bad, a:b=100%.docx", "a:b/bad.docx");
    const { log } = await act({ files: "*.docx", to: "pdf" });
    const [mark] = marksIn(log, "error");
    expect((await act({ files: "a:b", to: "pdf" })).log).toContain("::error file=a%3Ab/bad.docx,");
    expect(mark).toBe(
      "::error file=bad%2C a%3Ab=100%25.docx,title=Novitora::bad, a:b=100%25.docx: The file is damaged.",
    );
  });
});

describe("which files", () => {
  it("leaves out what a line with ! names, and not what a pattern with !( ) means", async () => {
    await put("docs/a.docx", "docs/drafts/b.docx", "docs/drafts/deep/c.docx", "docs/d.docx");
    const some = await act({ files: "docs/**/*.docx\n!docs/drafts/**\n! docs/d.docx", to: "pdf" });
    expect({ exit: some.exit, paths: some.paths }).toEqual({ exit: 0, paths: ["novitora-output/a.pdf"] });
    expect(some.log).not.toContain("--exclude");
    await put("a.docx", "d.docx");
    const pattern = await act({ files: "!(a).docx", to: "pdf", "output-dir": "other" });
    expect(pattern.paths).toEqual(["other/d.pdf"]);
  });

  it("takes finding nothing as an error, a remark or nothing", async () => {
    await put("a.docx");
    const files = "*.odt\nmissing.docx";
    expect((await act({ files, to: "pdf" })).exit).toBe(2);
    for (const word of ["warn", "ignore"]) {
      const nothing = await act({ files, to: "pdf", "if-no-files-found": word });
      expect(nothing).toMatchObject({ exit: 0, paths: [], json: [] });
      expect(nothing.log.match(/^::warning title=Novitora::No file/gm)?.length ?? 0).toBe(word === "warn" ? 2 : 0);
      expect(nothing.summary).toContain("<p>Nothing was converted: no files were found.</p>");
      const rest = await act({ files: `a.docx\n${files}`, to: "pdf", "if-no-files-found": word });
      expect(rest).toMatchObject({ exit: 0, paths: ["novitora-output/a.pdf"] });
    }
    expect((await act({ files: "a.docx\n!a.docx", to: "pdf", "if-no-files-found": "ignore" })).exit).toBe(0);
    const album = { files: "*.png", to: "pdf", together: "true", "if-no-files-found": "ignore" };
    expect(await act(album)).toMatchObject({ exit: 0, json: [] });
    expect((await act({ files, to: "pdf", "if-no-files-found": "no" })).log).toContain(
      "if-no-files-found has to be error, warn or ignore.",
    );
  });

  it("stays green without a key only when `without-key` says so", async () => {
    await put("a.docx");
    const fork = { files: "a.docx", to: "pdf", "api-key": "" };
    expect(await act(fork)).toMatchObject({ exit: 2, log: expect.stringContaining("for a pull request from a fork") });
    const { exit, log, paths, json, summary } = await act({ ...fork, "without-key": "skip" });
    expect({ exit, paths, json }).toEqual({ exit: 0, paths: [], json: [] });
    for (const place of [log, summary]) expect(place).toContain("Nothing was converted, because there is no API key.");
    expect(log).not.toMatch(/^::/m);
    // The address can lie in a secret as well, and then it is gone too.
    expect((await act({ ...fork, "without-key": "skip", "base-url": "" })).exit).toBe(0);
    // A slip in the workflow is told all the same.
    expect((await act({ ...fork, "without-key": "skip", each: "yes" })).exit).toBe(2);
    expect(api.starts).toHaveLength(0);
  });
});

it("tells nobody what is in the account", async () => {
  const names = ["a.docx", "bad.docx", "empty.docx", "capped.docx", "hour.docx", "one.docx", "low.docx"];
  await put(...names);
  for (const files of [...names, "*.docx"]) {
    const { log, summary } = await act({ files, to: "pdf" });
    expect(log + summary).not.toMatch(/12.?345|\b(723|800|77)\b|You have|may spend/);
  }
  expect((await act({ files: "empty.docx", to: "pdf" })).summary).toContain(
    "This job needs 2 credits, more than you have.",
  );
  expect((await act({ files: "capped.docx", to: "pdf" })).log).toContain("This key has too little left for the day.");
});

describe("words from outside", () => {
  it("sends the key to no address that another step left in the environment", async () => {
    await put("a.docx");
    const elsewhere = { NOVITORA_BASE_URL: "http://127.0.0.1:1" };
    expect((await act({ files: "a.docx", to: "pdf" }, elsewhere)).paths).toEqual(["novitora-output/a.pdf"]);
    const { exit, log } = await act({ files: "a.docx", to: "pdf", "base-url": "" }, elsewhere);
    expect({ exit, log }).toEqual({ exit: 2, log: expect.stringContaining("base-url is empty") });
    const half = await act({ files: "a.docx", to: "pdf", "base-url": "api.example.com" }, elsewhere);
    expect(half).toMatchObject({ exit: 2, log: expect.stringContaining("base-url has to be a whole address") });
  });

  it("sends the key of an API in the user's own network not to ours", async () => {
    await put("a.docx");
    const self = { "api-key": "nvt_live_self_mock", "base-url": "https://api.novitora.com" };
    // Through a proxy that nobody is behind, so that not even a failure of this test sends anything.
    const { exit, log } = await act({ files: "a.docx", to: "pdf", ...self }, { HTTPS_PROXY: "http://127.0.0.1:1" });
    expect({ exit, log }).toEqual({ exit: 2, log: expect.stringContaining("your own network") });
  });

  it("never reads an input as a flag", async () => {
    await put("a.docx");
    const other = "--no-wait";
    expect((await act({ files: `${other}\na.docx`, to: "pdf" })).log).toMatch(
      /::error title=Novitora::No file at .*--no-wait/,
    );
    expect((await act({ tool: other, files: "a.docx", to: "pdf" })).exit).toBe(2);
    expect((await act({ files: "a.docx", to: other })).exit).toBe(2);
    expect((await act({ files: "a.docx", to: "pdf", options: other })).exit).toBe(2);
    expect((await act({ files: "a.docx", to: "pdf", "file-fields": other })).exit).toBe(2);
    expect((await act({ files: "a.docx", to: "pdf", "output-dir": "--help" })).paths).toEqual(["--help/a.pdf"]);
    expect(api.starts).toHaveLength(1);
  });

  it.skipIf(isWindows)("lets no file name give the runner a command or put HTML on the page", async () => {
    await put("x\n::error title=Fake::a.docx", "::set-output name=json::b.docx", "c##[add-mask]d.docx");
    await put("bad\u001b[31m\n::stop-commands::##[debug]e.docx", "<img src=x>|`f`.docx");
    await put("in\n/etc/g.docx");
    const { log, summary, paths } = await act({ files: "*.docx\n*/etc/*.docx", to: "pdf" });
    expect(paths).toHaveLength(5);
    expect(paths).toContain("novitora-output/in /etc/g.pdf");
    // How the runner finds commands: ActionCommand.cs in github.com/actions/runner.
    expect(log.split("\n").filter((line) => /^\s*::|##\[/.test(line))).toEqual([
      `::add-mask::${KEY}`,
      "::error file=bad [31m%0A%3A%3Astop-commands%3A%3A##[debug]e.docx,title=Novitora::bad [31m%0A::stop-commands::##[debug]e.docx: The file is damaged.",
    ]);
    expect(summary).toContain("&#60;img src=x&#62;|`f`.docx");
    expect(summary).not.toContain("<img");
    expect(log + summary).not.toContain("\u001b");
  });

  it.skipIf(isWindows)("follows no link out of the workspace when somebody else can have brought it", async () => {
    await put("a.docx", "sub/b.docx", ".git/config");
    await writeFile(join(folder, "own.docx"), "PRIVATE");
    await symlink(join(folder, "own.docx"), join(workspace, "link.docx"));
    await symlink(folder, join(workspace, "out"));
    await symlink(".git/config", join(workspace, "config.docx"));
    await symlink(join(folder, "nothing"), join(workspace, "gone"));
    await symlink("sub", join(workspace, "inside"));
    const stranger = { GITHUB_EVENT_NAME: "pull_request_target" };
    const refused: Record<string, string>[] = [
      { files: "link.docx" },
      { files: "a.docx\nout/own.docx" },
      { files: "out/*.docx" },
      { files: "out" },
      { files: "./sub/../config.docx" },
      { files: "a.docx", "output-dir": "out" },
      { files: "a.docx", "output-dir": "out/new" },
      { files: "a.docx", "output-dir": "gone" },
      { files: "a.docx", "file-fields": "subtitles=link.docx" },
      { files: join(workspace, "link.docx") },
      { files: "a.docx", "output-dir": join(workspace, "out") },
      { files: "a.docx", "output-dir": `${workspace}/sub/../out/new` },
    ];
    for (const inputs of refused) {
      const { exit, log } = await act({ to: "pdf", ...inputs }, stranger);
      expect({ inputs, exit, isTold: log.includes("leads out of the workspace") }).toEqual({
        inputs,
        exit: 2,
        isTold: true,
      });
    }
    expect(api.starts).toEqual([]);
    const others = (await readdir(folder)).filter((one) => one !== "temp" && join(folder, one) !== workspace);
    expect(others.sort()).toEqual(["output", "own.docx", "summary"]);
    // A folder inside the one for the results, where the result of `docs/sub/b.docx` would go.
    await put("docs/hooks/b.docx", "results/a.txt", "good/sub/a.txt");
    await symlink(folder, join(workspace, "results", "hooks"));
    await symlink("sub", join(workspace, "good", "same"));
    await symlink(join(folder, "nothing"), join(workspace, "good", "gone"));
    const inside = await act({ to: "pdf", files: "docs", "output-dir": "results" }, stranger);
    expect([inside.exit, inside.log.includes("leads out of the workspace")]).toEqual([2, true]);
    // In two steps: the first link stays in the workspace, and there the next one waits.
    await put("docs/one/two/b.docx", "helper/a.txt", "steps/a.txt");
    await symlink("../helper", join(workspace, "steps", "one"));
    await symlink("..", join(workspace, "helper", "round"));
    expect((await act({ to: "pdf", files: "docs", "output-dir": "steps" }, stranger)).exit).toBe(2);
    await rm(join(workspace, "out"));
    await rm(join(workspace, "results", "hooks"));
    expect((await act({ to: "pdf", files: "docs", "output-dir": "steps" }, stranger)).exit).toBe(0);
    await rm(join(workspace, "helper", "two"), { recursive: true });
    await symlink(folder, join(workspace, "helper", "two"));
    api.starts.length = 0;
    const steps = await act({ to: "pdf", files: "docs", "output-dir": "steps" }, stranger);
    expect([steps.exit, steps.log.includes("leads out of the workspace")]).toEqual([2, true]);
    await symlink(folder, join(workspace, "out"));
    // Patterns go through no link, however the folder is written.
    for (const files of ["{out,x}/own.docx", "ou?/own.docx", "@(out)/own.docx", "[o]ut/own.docx", "**/own.docx"]) {
      const { exit } = await act({ to: "pdf", files }, stranger);
      expect({ files, exit }).toEqual({ files, exit: 2 });
    }
    for (const GITHUB_EVENT_NAME of ["issue_comment", "workflow_run", "deployment_status", "check_suite", "status"])
      expect((await act({ to: "pdf", files: "link.docx" }, { GITHUB_EVENT_NAME })).exit).toBe(2);
    expect(api.starts).toEqual([]);
    // A link inside the workspace, a path that says itself where it leads, and any link in a run that is your own.
    const own = { files: `inside/b.docx\n${join(folder, "own.docx")}`, to: "pdf" };
    expect((await act(own, stranger)).exit).toBe(0);
    expect((await act({ files: "docs", to: "pdf", "output-dir": "good" }, stranger)).exit).toBe(0);
    expect((await act({ files: "link.docx", to: "pdf" }, { GITHUB_EVENT_NAME: "push" })).exit).toBe(0);
  });

  it.skipIf(isWindows)("sends no file that a link of somebody else stands for in a folder or a pattern", async () => {
    await put("docs/a.docx", "results/a.txt", ".git/config", "docs/.git/b.docx");
    await writeFile(join(folder, "own.docx"), "PRIVATE");
    await symlink(join(folder, "own.docx"), join(workspace, "docs", "link.docx"));
    await symlink(folder, join(workspace, "docs", "sub"));
    await symlink(join(folder, "own.docx"), join(workspace, "top.docx"));
    await put("b.docx");
    for (const GITHUB_EVENT_NAME of ["pull_request_target", "push"])
      for (const files of ["docs", "docs/*.docx", "docs/**/*.docx", "*.docx", "**/*.docx"]) {
        await act({ files, to: "pdf", again: "true" }, { GITHUB_EVENT_NAME });
        const sent = api.starts.splice(0).flatMap((start) => start.files.map(([, name]) => name));
        expect({ files, sent: sent.filter((name) => /own|link|top/.test(name)) }).toEqual({ files, sent: [] });
        expect(sent.length).toBeGreaterThan(0);
      }
    // What nobody expected, here a folder that cannot be opened, is told in one line, whatever its name.
    await put("locked/x\n::stop-commands::y/a.txt");
    await chmod(join(workspace, "locked", "x\n::stop-commands::y"), 0);
    const locked = await act(
      { files: "docs/a.docx", to: "pdf", "output-dir": "locked" },
      { GITHUB_EVENT_NAME: "pull_request_target" },
    );
    await chmod(join(workspace, "locked", "x\n::stop-commands::y"), 0o700);
    expect(locked.exit).toBe(1);
    expect(locked.log).toContain("::error title=Novitora::Error: EACCES");
    expect(locked.log).not.toMatch(/^::stop/m);
    // The name of the link says `.git`, and nobody but the link does.
    await symlink("../.git", join(workspace, "results", ".git"));
    const stranger = { GITHUB_EVENT_NAME: "pull_request_target" };
    expect((await act({ files: "docs/a.docx", to: "pdf", "output-dir": "results" }, stranger)).exit).toBe(2);
    for (const GITHUB_EVENT_NAME of ["commit_comment", "fork", "gollum", "watch"])
      expect((await act({ files: "top.docx", to: "pdf" }, { GITHUB_EVENT_NAME })).exit).toBe(2);
    expect(api.starts).toEqual([]);
  });

  it("keeps the summary short enough for GitHub", async () => {
    await put(...Array.from({ length: 503 }, (_, at) => `in/${at}.docx`), "in/bad.docx", "in/notes.db");
    const { log, summary, json } = await act({ files: "in", to: "pdf" });
    expect(log).toContain("novitora: 1 file in in left out (.db).\n");
    expect(json).toHaveLength(504);
    expect(summary.match(/<tr>/g)).toHaveLength(502);
    expect(summary).toContain("</th></tr>\n<tr><td>in/bad.docx</td>");
    expect(summary).toContain("<tr><td>and 4 more</td></tr>");
    expect(await readdir(join(workspace, "novitora-output"))).toHaveLength(503);
  });
});
