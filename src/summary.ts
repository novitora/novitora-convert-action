// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import type { Result } from "novitora";
import { isUnsent } from "./marks.js";
import { plural, some, withoutControls } from "./runner.js";

/** GitHub takes 1 MiB, and shows nothing at all of more. */
const MOST_LETTERS = 900_000;
const MOST_ROWS = 500;

const html = (text: string): string =>
  withoutControls(text).replace(/[&<>"'\r\n]/g, (one) => `&#${one.charCodeAt(0)};`);

const UNITS = ["bytes", "KB", "MB", "GB", "TB"];
const bytes = (value: number): string => {
  let at = 0;
  let left = value;
  for (; left >= 1000 && at < UNITS.length - 1; at++) left /= 1024;
  if (at === 0) return plural(value, "byte");
  return `${left < 10 ? left.toFixed(1).replace(/\.0$/, "") : Math.round(left)} ${UNITS[at]}`;
};

const sum = (values: (number | null)[]): number => values.reduce<number>((all, one) => all + (one ?? 0), 0);

/** `20 files: 19 done, 1 failed. 12 from the cache. 4.2 MB became 1.1 MB. 7 credits.` */
const sumsOf = (report: Result[]): string => {
  const unsent = report.filter(isUnsent).length;
  const failed = report.filter(({ error }) => error !== null).length - unsent;
  const done = report.filter(({ error, status }) => error === null && status === "succeeded").length;
  // Somebody has stopped the run.
  const open = report.length - done - failed - unsent;
  const cached = report.filter(({ from_record }) => from_record).length;
  // A job can have several files, or none.
  const files = report.reduce((all, { inputs }) => all + inputs.length, 0);
  const what =
    files === report.length ? plural(files, "file") : `${plural(report.length, "job")} with ${plural(files, "file")}`;
  const counts = [`${done} done`];
  if (failed > 0) counts.push(`${failed} failed`);
  if (unsent > 0) counts.push(`${unsent} not sent`);
  if (open > 0) counts.push(`${open} not finished`);
  const parts = [`${what}: ${counts.join(", ")}.`];
  if (cached > 0) parts.push(`${cached} from the cache.`);
  const sized = report.filter((one) => one.error === null && one.input_bytes !== null && one.output_bytes !== null);
  if (sized.length > 0)
    parts.push(
      `${bytes(sum(sized.map((one) => one.input_bytes)))} became ${bytes(sum(sized.map((one) => one.output_bytes)))}.`,
    );
  parts.push(`${plural(paidFor(report), "credit")}.`);
  return parts.join(" ");
};

/** What came from the cache was paid by an earlier run. */
const paidFor = (report: Result[]): number => sum(report.map((one) => (one.from_record ? 0 : one.credits)));

/** A table for the page of the run, first the files that did not work out. */
export const summaryOf = (tool: string, report: Result[]): string => {
  const sorted = [...report].sort((a, b) => Number(b.error !== null) - Number(a.error !== null));
  const cell = (texts: string[]) => `<td>${some(texts, 5).map(html).join("<br>")}</td>`;
  const size = (value: number | null) => (value === null ? [] : [bytes(value)]);
  const rows: string[] = [];
  let letters = 0;
  for (const one of sorted.slice(0, MOST_ROWS)) {
    const { inputs, outputs, status, error, credits, from_record } = one;
    const row = [
      inputs,
      error ? [error.message] : outputs,
      size(one.input_bytes),
      size(one.output_bytes),
      credits === null ? [] : [from_record ? "0" : credits.toLocaleString("en-US")],
      [from_record ? "from the cache" : status],
    ]
      .map(cell)
      .join("");
    letters += Buffer.byteLength(row);
    if (letters > MOST_LETTERS) break;
    rows.push(row);
  }
  if (sorted.length > rows.length) rows.push(`<td>and ${sorted.length - rows.length} more</td>`);
  const heads = ["File", "Result", "Before", "After", "Credits", "Status"].map((one) => `<th>${one}</th>`).join("");
  const table = [heads, ...rows].map((row) => `<tr>${row}</tr>`).join("\n");
  return `${titleOf(tool)}<p>${html(sumsOf(report))}</p>\n<table>\n${table}\n</table>\n\n`;
};

const titleOf = (tool: string): string => `<h3>Novitora: ${html(tool)}</h3>\n`;

/** For a run that did nothing, and says why. */
export const noteOf = (tool: string, text: string): string => `${titleOf(tool)}<p>${html(text)}</p>\n\n`;
