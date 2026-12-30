// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { open, readFile, rm, stat, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import type { RecordLine, Result } from "novitora";
import { download, upload } from "./github-cache.js";
import { env, workspace } from "./runner.js";

// The results of earlier runs, in GitHub's cache. An entry there (a pack) begins with the length of a list and the list,
// which only the API key opens, and behind it lie the files. The list has the record of the command line and where each file lies: in this pack, or in
// one before it. So a run adds what is new, and reads the newest pack and the few that it names.

/**
 * The form of a pack. Another number makes every workflow pay for everything once more, so it changes only when an old
 * pack or the record in it cannot be read any more, and then the notes of the release say what it costs. Never the version of the action.
 */
const FORM = 1;
/** Of a repository's 10 GB this would take too much, and push out what others keep there. */
const MOST_BYTES = 5 * 2 ** 30;
const MOST_PACKS = 5;
/** A list of a million files is smaller. Whoever says that theirs is bigger wants to use up the memory. */
const MOST_LIST = 2 ** 28;
const NONCE = 12;
const TAG = 16;
/** Longer than this no build waits for its cache. */
const PATIENCE_MS = 10 * 60_000;

interface Place {
  /** The pack that has it. Empty for the one with this list. */
  pack: string;
  at: number;
  size: number;
}
interface List {
  record: string;
  /** The files of a job, by its id: the name of each, and the checksum of what is in it. */
  jobs: Record<string, [name: string, sha256: string][]>;
  files: Record<string, Place>;
}

const sha256 = async (path: string): Promise<string> => {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(path)) hash.update(chunk as Buffer);
  return hash.digest("hex");
};

/** The job of a line of the record. Undefined for its first line, and for one that is not whole. */
const jobOf = (line: string): string | undefined => {
  try {
    return JSON.parse(line).job_id ?? undefined;
  } catch {
    return undefined;
  }
};

export class Kept {
  /** Where the command line keeps its record. */
  readonly record: string;
  /** The beginning of the names of entries with the same tool and options, and of those with the same files too. */
  private readonly alike: string;
  private readonly prefix: string;
  /** The newest entry was made for the same files, so it is found again. */
  private isOwn = false;
  private list: List = { record: "", jobs: {}, files: {} };
  /** The packs that are here: the file of each, and where the first of its files begins. */
  private readonly packs = new Map<string, { path: string; start: number; size: number }>();
  private readonly taken = new Map<string, Promise<string>>();
  /** The checksums of the files that were taken out and are right. */
  private readonly sound = new Set<string>();

  /**
   * `work`: what decides how a result looks, so that nothing of another work is ever taken. `files`: which files the step
   * names. Two steps with the same work each have entries of their own, because an entry has only what one run made. But
   * when the files have changed, the newest of the same work serves too. Options are a part of `work`, and one can be a
   * password, while everybody who can read the repository can read its cache. So the API key is in the name of an entry
   * and closes its list: nobody else can find out by trying what was in them.
   */
  constructor(
    private readonly folder: string,
    work: unknown,
    files: unknown,
    private readonly apiKey: string,
    private readonly signal: AbortSignal,
  ) {
    this.record = join(folder, "record.jsonl");
    const sumOf = (what: string, value: unknown) => this.keyed(`${what}\n${JSON.stringify(value)}`).toString("hex");
    this.alike = `novitora-${FORM}-${sumOf("work", work).slice(0, 32)}-`;
    this.prefix = `${this.alike}${sumOf("files", files).slice(0, 16)}-`;
  }

  /** Until when a transfer may go on. Somebody who cancels a run does not want to wait for it. */
  private patience(): AbortSignal {
    return AbortSignal.any([this.signal, AbortSignal.timeout(PATIENCE_MS)]);
  }

  private keyed(text: string): Buffer {
    return createHmac("sha256", this.apiKey).update(`novitora-convert-action ${text}`).digest();
  }

  /**
   * Every job of the repository can write an entry, also one that runs the code of strangers and never sees the key. So a
   * list counts only when it was closed with the key, and for the name that it stands under.
   */
  private seal(name: string, list: Buffer): Buffer {
    const nonce = randomBytes(NONCE);
    const cipher = createCipheriv("aes-256-gcm", this.keyed("list"), nonce).setAAD(Buffer.from(name));
    const closed = Buffer.concat([cipher.update(list), cipher.final()]);
    return Buffer.concat([nonce, cipher.getAuthTag(), closed]);
  }

  private unseal(name: string, closed: Buffer): Buffer {
    try {
      const decipher = createDecipheriv("aes-256-gcm", this.keyed("list"), closed.subarray(0, NONCE), {
        authTagLength: TAG,
      })
        .setAAD(Buffer.from(name))
        .setAuthTag(closed.subarray(NONCE, NONCE + TAG));
      return Buffer.concat([decipher.update(closed.subarray(NONCE + TAG)), decipher.final()]);
    } catch {
      throw new Error("the newest entry was not made by this action");
    }
  }

  private async open(...keys: [string, ...string[]]): Promise<{ name: string; list: List } | undefined> {
    const path = join(this.folder, `${randomBytes(8).toString("hex")}.pack`);
    const name = await download(keys, path, this.patience());
    if (name === undefined) return undefined;
    const file = await open(path);
    try {
      const { size } = await file.stat();
      const { buffer: head } = await file.read(Buffer.alloc(8), 0, 8, 0);
      const length = Number(head.readBigUInt64BE());
      const start = 8 + length;
      if (start > size || length > MOST_LIST) throw new Error("an entry is not whole");
      const { buffer: sealed } = await file.read(Buffer.alloc(length), 0, length, 8);
      // Only this action can have made it, so it is as it should be.
      const list = JSON.parse(this.unseal(name, sealed).toString()) as List;
      this.packs.set(name, { path, start, size: size - start });
      return { name, list };
    } finally {
      await file.close();
    }
  }

  /** Gets what earlier runs left. Afterwards the record is where the command line looks for it. */
  async load(): Promise<void> {
    const newest = await this.open(this.prefix, this.alike);
    if (!newest) return;
    const { name, list } = newest;
    this.isOwn = name.startsWith(this.prefix);
    for (const place of Object.values(list.files)) place.pack ||= name;
    const others = new Set(Object.values(list.files).map(({ pack }) => pack));
    others.delete(name);
    // One that is gone takes only its own files along: they are made anew.
    await Promise.all([...others].map((one) => this.open(one).catch(() => {})));
    this.list = list;
    await writeFile(this.record, list.record, { mode: 0o600 });
  }

  /** A file of an earlier run, in a place of its own. Its checksum has to be right. */
  private takeOut(sum: string): Promise<string> {
    const known = this.taken.get(sum);
    if (known) return known;
    const out = async (): Promise<string> => {
      const place = this.list.files[sum];
      const pack = this.packs.get(place?.pack ?? "");
      if (!place || !pack) throw new Error("it is not here");
      const path = join(this.folder, sum);
      const start = pack.start + place.at;
      if (place.size === 0) await writeFile(path, "");
      else await pipeline(createReadStream(pack.path, { start, end: start + place.size - 1 }), createWriteStream(path));
      if ((await sha256(path)) !== sum) throw new Error("it is not what it was");
      this.sound.add(sum);
      return path;
    };
    const made = out();
    this.taken.set(sum, made);
    return made;
  }

  /** The results of a job that the record knows. Undefined when one of them is missing. */
  restore = async ({
    job_id,
    outputs,
  }: Pick<RecordLine, "job_id" | "outputs">): Promise<{ name: string; path: string }[] | undefined> => {
    const names = this.list.jobs[job_id ?? ""];
    if (!names) return undefined;
    // Two equal files have one job, and the result of each can have a name of its own. The record knows both.
    const own = outputs.length === 1 ? outputs[0]?.path.split(/[\\/]/).at(-1) : undefined;
    try {
      return await Promise.all(
        names.map(async ([name, sum]) => ({ name: own ?? name, path: await this.takeOut(sum) })),
      );
    } catch {
      return undefined;
    }
  };

  /** Keeps the results of this run for the next one. Gives false when that has all of them already. */
  async save(report: Result[]): Promise<boolean> {
    const before = this.list;
    const jobs: List["jobs"] = Object.create(null);
    /** What is new, by its checksum. */
    const fresh = new Map<string, { path: string; size: number }>();
    let isNew = false;
    for (const { job_id, error, status, inputs, outputs, from_record } of report) {
      // What stands behind a link can change, so it is read anew each time, and its result is of no use to the next run.
      if (!job_id || error || status !== "succeeded" || inputs.some((one) => /^https?:/i.test(one))) continue;
      const known = before.jobs[job_id];
      if (from_record && known) {
        jobs[job_id] = known;
        continue;
      }
      // Also when its result is known: a copy of a file that was there gives the same job, and a new line in the record.
      isNew = true;
      jobs[job_id] = await Promise.all(
        outputs.map(async (one): Promise<[string, string]> => {
          const path = resolve(workspace, one);
          const sum = await sha256(path);
          if (!this.sound.has(sum)) fresh.set(sum, { path, size: (await stat(path)).size });
          return [basename(path), sum];
        }),
      );
    }
    const ids = Object.keys(jobs);
    // An empty entry would be the newest, and hide the one before it.
    if (ids.length === 0) return false;
    if (this.isOwn && !isNew) return false;

    // Only the lines of these jobs: what is not in the repository any more goes with the next pack.
    const [head = "", ...lines] = (await readFile(this.record, "utf8")).split("\n");
    const record = `${[head, ...lines.filter((line) => Object.hasOwn(jobs, jobOf(line) ?? ""))].join("\n")}\n`;

    const used = new Set(Object.values(jobs).flatMap((names) => names.map(([, sum]) => sum)));
    const old = Map.groupBy(
      [...used].filter((sum) => !fresh.has(sum)),
      (sum) => (before.files[sum] as Place).pack,
    );
    const sizeOf = (sums: string[]) => sums.reduce((total, sum) => total + (before.files[sum] as Place).size, 0);
    let size = [...fresh.values()].reduce((total, one) => total + one.size, 0);
    const total = size + [...old.values()].reduce((all, sums) => all + sizeOf(sums), 0);
    if (total > MOST_BYTES) throw new Error("the results are more than 5 GB together");
    // A small pack goes into the new one, and so does what is left of one that is mostly out of use. So there are few, and
    // a big one is not sent again for each change.
    const bySize = [...old].sort(([, a], [, b]) => sizeOf(a) - sizeOf(b));
    for (const [pack, sums] of bySize) {
      const isMostlyUsed = 2 * sizeOf(sums) >= (this.packs.get(pack)?.size ?? 0);
      if (sizeOf(sums) > size && isMostlyUsed && old.size < MOST_PACKS) continue;
      for (const sum of sums)
        fresh.set(sum, { path: await this.takeOut(sum), size: (before.files[sum] as Place).size });
      size += sizeOf(sums);
      old.delete(pack);
    }

    const files: List["files"] = Object.create(null);
    let at = 0;
    for (const [sum, one] of fresh) {
      files[sum] = { pack: "", at, size: one.size };
      at += one.size;
    }
    for (const sum of [...old.values()].flat()) files[sum] = before.files[sum] as Place;
    const name = `${this.prefix}${env.GITHUB_RUN_ID ?? 0}-${randomBytes(6).toString("hex")}`;
    const list = this.seal(name, Buffer.from(JSON.stringify({ record, jobs, files } satisfies List)));
    const length = Buffer.alloc(8);
    length.writeBigUInt64BE(BigInt(list.length));
    const chunks = async function* (): AsyncGenerator<Buffer> {
      yield Buffer.concat([length, list]);
      for (const { path } of fresh.values()) yield* createReadStream(path);
    };
    await upload(name, chunks(), this.patience());
    return true;
  }

  async close(): Promise<void> {
    // The runner empties this place after the job by itself.
    await rm(this.folder, { recursive: true, force: true }).catch(() => {});
  }
}
