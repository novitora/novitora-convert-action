// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act, api, newApi, newWorkspace, put, read, workspace } from "./act.js";
import { startMockCache } from "./mock-cache.js";

let cache: Awaited<ReturnType<typeof startMockCache>>;
beforeEach(async () => {
  cache = await startMockCache();
});
afterEach(() => cache.close());

const names = (count: number) => Array.from({ length: count }, (_, at) => `docs/${at % 7}/${at}.docx`);
/** A build: an empty folder, an API that has forgotten everything, and the cache of the repository. */
const build = async (
  prepare: () => Promise<unknown>,
  inputs: Record<string, string> = {},
  more: Record<string, string> = {},
) => {
  await newWorkspace();
  await newApi();
  await prepare();
  const done = await act({ files: "docs/**/*.docx", to: "pdf", cache: "true", ...inputs }, { ...cache.env, ...more });
  return { ...done, starts: api.starts.length };
};

describe("cache: true", () => {
  it("pays only for what has changed, and gives all results in their places", async () => {
    const all = names(20);
    const first = await build(() => put(...all));
    expect(first).toMatchObject({ exit: 0, starts: 20 });
    expect(cache.entries).toHaveLength(1);
    const second = await build(async () => {
      await put(...all);
      await writeFile(join(workspace, "docs/3/3.docx"), "changed");
    });
    expect(second).toMatchObject({ exit: 0, starts: 1, paths: first.paths });
    for (const at of [3, 4]) expect(await read(`novitora-output/${at}/${at}.pdf`)).toBe(`convert: ${at}.docx`);
    expect(second.json.filter((one: { from_record: boolean }) => one.from_record)).toHaveLength(19);
    expect(second.summary).toContain("<p>20 files: 20 done. 19 from the cache.");
    expect(second.summary).toContain(" 1 credit.</p>");
    expect(second.summary.match(/<td>0<\/td><td>from the cache<\/td>/g)).toHaveLength(19);
    expect(second.log).toContain("novitora: 19 files came from the cache, so nothing was sent for them.\n");
    // Only the one new result was sent, and then nothing at all.
    expect(cache.entries).toHaveLength(2);
    const third = await build(async () => {
      await put(...all);
      await writeFile(join(workspace, "docs/3/3.docx"), "changed");
    });
    expect(third).toMatchObject({ exit: 0, starts: 0, paths: first.paths });
    expect(cache.entries).toHaveLength(2);
  });

  it("finds two equal files whose results have different names", async () => {
    const pictures = { files: "docs/**/*.{png,jpg}", to: "webp" };
    const prepare = async () => {
      await put("docs/a/logo.png", "docs/a/logo.jpg", "docs/b/logo.png");
      for (const one of ["a", "b"]) await writeFile(join(workspace, `docs/${one}/logo.png`), "the same");
    };
    const first = await build(prepare, pictures);
    expect(first.paths).toContain("novitora-output/a/logo.png.webp");
    expect(first.paths).toContain("novitora-output/b/logo.webp");
    expect(await build(prepare, pictures)).toMatchObject({ exit: 0, starts: 0, paths: first.paths });
  });

  it("remembers a copy of a file that it knows already", async () => {
    const equal = async (...all: string[]) => {
      await put(...all);
      for (const one of all) await writeFile(join(workspace, one), "the same");
    };
    await build(() => equal("docs/a/x.docx"));
    const both = () => equal("docs/a/x.docx", "docs/b/x.docx");
    expect(await build(both)).toMatchObject({ exit: 0, starts: 1 });
    expect(await build(both)).toMatchObject({ exit: 0, starts: 0 });
  });

  it("keeps nothing of a page or a text behind a link, because that is read anew each time", async () => {
    const speech = (text: string) => ({ tool: "make-speech", files: "", options: `text=${text}`, to: "mp3" });
    const escaped = { options: '{"text":"https:\\/\\/example.com\\/a"}' };
    for (const more of [{}, escaped]) {
      const inputs = { ...speech("https://example.com/a"), ...more };
      expect(await build(async () => {}, inputs)).toMatchObject({ exit: 0, starts: 1 });
    }
    expect(cache.entries).toHaveLength(0);
    for (const starts of [1, 0])
      expect(await build(async () => {}, speech("See https://example.com/a"))).toMatchObject({ exit: 0, starts });
  });

  it("pays nothing for 500 files that have not changed", async () => {
    await build(() => put(...names(500)));
    const second = await build(() => put(...names(500)));
    expect(second).toMatchObject({ exit: 0, starts: 0 });
    expect(second.paths).toHaveLength(500);
    expect(cache.entries).toHaveLength(1);
  });

  it("puts a result where this run wants it, with the name that it would have without a cache", async () => {
    const pictures = { files: "docs/**/*.{png,jpg}", to: "webp" };
    await build(() => put("docs/old/a.png"), pictures);
    const moved = await build(async () => {
      await put("docs/new/a.png");
      await writeFile(join(workspace, "docs/new/a.png"), "about docs/old/a.png");
      await put("docs/new/a.jpg");
    }, pictures);
    expect(moved).toMatchObject({ exit: 0, starts: 1 });
    expect(moved.paths).toEqual(["novitora-output/new/a.jpg.webp", "novitora-output/new/a.png.webp"]);
    expect(await read("novitora-output/new/a.png.webp")).toBe("convert: a.png");
  });

  it("works where the results lie beside their files", async () => {
    const inPlace = { tool: "add-watermark", to: "", files: "docs/*.pdf", options: "text=Draft", "output-dir": "docs" };
    const made = ["docs/a-add-watermark.pdf", "docs/b-add-watermark.pdf"];
    const first = await build(() => put("docs/a.pdf", "docs/b.pdf"), inPlace);
    expect(first).toMatchObject({ exit: 0, starts: 2, paths: made });
    expect(first.json[0]).toMatchObject({ input_bytes: 16, output_bytes: 20 });
    const second = await build(() => put("docs/a.pdf", "docs/b.pdf"), inPlace);
    expect(second).toMatchObject({ exit: 0, starts: 0, paths: made });
    expect(second.json[0]).toMatchObject({ input_bytes: 16, output_bytes: 20 });
    expect(await read("docs/a-add-watermark.pdf")).toBe("add-watermark: a.pdf");
  });

  it("keeps parts, facts and remarks, tries again what failed, and reads a link anew", async () => {
    const each = { tool: "split-pdf", to: "", files: "docs/*.pdf", each: "true" };
    const parts = await build(() => put("docs/a.pdf"), each);
    expect(await build(() => put("docs/a.pdf"), each)).toMatchObject({ starts: 0, paths: parts.paths });
    const facts = { tool: "file-info", to: "", files: "docs/*.pdf" };
    const [found] = (await build(() => put("docs/a.pdf"), facts)).json;
    const again = await build(() => put("docs/a.pdf"), facts);
    expect(again).toMatchObject({ starts: 0, json: [{ data: found.data }] });
    const some = { files: "docs/*.docx\nhttps://example.com/x.docx" };
    await build(() => put("docs/odd.docx", "docs/bad.docx"), some);
    const { length } = cache.entries;
    const next = await build(() => put("docs/odd.docx", "docs/bad.docx"), some);
    expect(next).toMatchObject({ exit: 1, starts: 2 });
    // The result of a link is of no use to the next run, so it is not kept.
    expect(cache.entries).toHaveLength(length);
    expect(next.log).toContain("::warning file=docs/odd.docx,title=Novitora::docs/odd.docx: The font Gotham");
  });

  it("finds the others when a line is added, and keeps two steps with the same tool apart", async () => {
    const both = () => put("docs/a.docx", "docs/b.docx", "more/c.docx");
    await build(both, { files: "docs/a.docx" });
    expect((await build(both, { files: "docs/a.docx\ndocs/b.docx" })).starts).toBe(1);
    // It paid for nothing, but from now on it has an entry of its own.
    expect((await build(both, { files: "docs/b.docx", "output-dir": "out" })).starts).toBe(0);
    await build(both, { files: "more" });
    for (const files of ["docs/b.docx", "more"])
      expect((await build(both, { files, ...(files === "more" ? {} : { "output-dir": "out" }) })).starts).toBe(0);
  });

  it("keeps nothing of a run that made nothing, so that the entry before it stays the newest", async () => {
    const both = () => put("docs/a.docx", "docs/b.docx", "bad.docx");
    await build(both, { files: "docs/a.docx" });
    expect((await build(both, { files: "bad.docx" })).exit).toBe(1);
    await build(both, { files: "*.odt", "if-no-files-found": "ignore" });
    expect((await build(both, { files: "*.docx", tool: "nonsense", to: "" })).log).not.toMatch(/cache cannot/);
    expect(cache.entries).toHaveLength(1);
    expect((await build(both, { files: "docs/a.docx\ndocs/b.docx" })).starts).toBe(1);
  });

  it("tells every remark again, and takes what `again` has made", async () => {
    const odd = Array.from({ length: 12 }, (_, at) => `docs/odd${at}.docx`);
    await build(() => put(...odd));
    const anew = await build(() => put(...odd), { again: "true" });
    expect(anew.starts).toBe(12);
    const next = await build(() => put(...odd));
    expect(next.starts).toBe(0);
    expect(next.json.map((one: { job_id: string }) => one.job_id)).toEqual(
      anew.json.map((one: { job_id: string }) => one.job_id),
    );
    for (const path of odd) expect(next.log).toContain(`${path}: The font Gotham`);
  });

  it("keeps other steps apart, and other options", async () => {
    const mark = (text: string) => ({ tool: "add-watermark", to: "", files: "docs/*.pdf", options: `text=${text}` });
    for (const text of ["one", "two"]) await build(() => put("docs/a.pdf"), mark(text));
    for (const text of ["one", "two"])
      expect(await build(() => put("docs/a.pdf"), mark(text))).toMatchObject({ exit: 0, starts: 0 });
    // Everybody who can read a repository sees the names of its entries.
    expect(cache.entries.map(({ key }) => key).join()).not.toMatch(/one|two|watermark/);
    expect(await build(() => put("docs/a.pdf"), { ...mark("one"), again: "true" })).toMatchObject({ starts: 1 });
  });

  it("keeps few entries, however many builds there are, and forgets what is gone", async () => {
    let paid = 0;
    for (let at = 1; at <= 12; at++) paid += (await build(() => put(...names(3 * at)))).starts;
    expect(paid).toBe(36);
    cache.calls.length = 0;
    expect(await build(() => put(...names(36)))).toMatchObject({ starts: 0 });
    expect(cache.calls.filter((one) => one === "GetCacheEntryDownloadURL").length).toBeLessThanOrEqual(5);
    await build(() => put("docs/new.docx"));
    expect(cache.entries.at(-1)?.body.toString()).not.toContain("35.docx");
    expect((await build(() => put("docs/new.docx", ...names(1)))).starts).toBe(1);
  });
});

describe("a cache with a fault", () => {
  it("does not hold up a run that somebody cancels, nor what is done already", async () => {
    const stop = join(workspace, "../stop");
    cache.trouble.onSilence = () => void writeFile(stop, "");
    const watch = `import {existsSync} from 'node:fs';const t=setInterval(()=>{if(existsSync(${JSON.stringify(stop).replaceAll('"', "'")})){clearInterval(t);process.emit('SIGINT')}},20);t.unref()`;
    const env = { NODE_OPTIONS: `--import=data:text/javascript,${encodeURIComponent(watch)}` };
    const { paths, log } = await build(() => put("docs/a.docx"), {}, env);
    expect(paths).toEqual(["novitora-output/a.pdf"]);
    expect(log).not.toContain("in the cache for the next run");
    expect(log).not.toContain("::warning");
  });

  const files = names(8);
  it("is tried again when a call fails or a download breaks off", async () => {
    await build(() => put(...files));
    cache.trouble.failing = 1;
    cache.trouble.breaking = 1;
    expect(await build(() => put(...files))).toMatchObject({ exit: 0, starts: 0 });
  });

  it("never stops the work, and nothing broken is taken from it", async () => {
    await build(() => put(...files));
    const [entry] = cache.entries;
    if (!entry) throw new Error("nothing was kept");
    const whole = Buffer.from(entry.body);
    // One byte of the last result is another one.
    entry.body[entry.body.length - 1] = 0;
    const one = await build(() => put(...files));
    expect(one).toMatchObject({ exit: 0, starts: 1 });
    // And the next run has it again.
    expect(await build(() => put(...files))).toMatchObject({ exit: 0, starts: 0 });
    for (const path of one.paths ?? []) expect(await read(path)).toMatch(/^convert: \d\.docx$/);
    for (const body of [Buffer.alloc(0), whole.subarray(0, 5), whole.subarray(0, 60), Buffer.alloc(400, 0xff)]) {
      cache.entries.splice(0, cache.entries.length, { ...entry, body });
      const { exit, starts, log } = await build(() => put(...files));
      expect({ exit, starts }).toEqual({ exit: 0, starts: 8 });
      expect(log).toMatch(/^::warning title=Novitora::The cache cannot be read: /m);
    }
  });

  it("takes nothing that somebody without the key has put there", async () => {
    await build(() => put(...files));
    const [entry] = cache.entries;
    if (!entry) throw new Error("nothing was kept");
    // What everybody can read there are the results, and nothing of the record.
    expect(entry.body.toString("latin1")).toContain("convert: 7.docx");
    expect(entry.body.toString("latin1")).not.toMatch(/sha256|job_/);
    const changed = Buffer.from(entry.body);
    changed.writeUInt8(changed.readUInt8(200) ^ 1, 200);
    for (const forged of [
      { ...entry, body: changed },
      { ...entry, key: `${entry.key}0` },
    ]) {
      cache.entries.splice(0, cache.entries.length, forged);
      const { exit, starts, paths, log } = await build(() => put(...files));
      expect({ exit, starts }).toEqual({ exit: 0, starts: 8 });
      for (const path of paths ?? []) expect(await read(path)).toMatch(/^convert: /);
      expect(log).toContain("The cache cannot be read: the newest entry was not made by this action");
    }
  });

  it("does the work where there is none, and where it may not be written", async () => {
    const none = await build(() => put(...files), {}, { ACTIONS_RESULTS_URL: "" });
    expect(none).toMatchObject({
      exit: 0,
      starts: 8,
      log: expect.stringMatching(/^::warning .*There is no cache here/m),
    });
    const server = await build(() => put(...files), {}, { GITHUB_SERVER_URL: "https://git.example.com" });
    expect(server.log).toMatch(/^::warning .*GitHub Enterprise Server/m);
    cache.trouble.isReadOnly = true;
    const fork = await build(() => put(...files));
    expect(fork).toMatchObject({ exit: 0, starts: 8 });
    // Nobody can change that in a pull request of somebody else, so there is no mark.
    expect(fork.log).not.toMatch(/^::warning/m);
    expect(fork.log).toContain("The cache cannot be written: this run may not use it.");
    cache.trouble.isReadOnly = false;
    await build(() => put(...files), {}, { ACTIONS_CACHE_MODE: "none" });
    expect(cache.entries).toHaveLength(0);
  });

  it("shows no address with a signature, and asks nothing without `cache`", async () => {
    const { log } = await build(() => put(...files));
    expect(log).not.toMatch(/sig=|runtime/);
    cache.calls.length = 0;
    await build(() => put(...files), { cache: "false" });
    expect(cache.calls).toEqual([]);
  });
});
