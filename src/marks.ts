// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import type { Result } from "novitora";
import { log, plural, some, tellRunner, withoutControls } from "./runner.js";

/** GitHub shows ten errors and ten warnings of a step. */
const MOST = 10;

/** A mark on the page of the run. With a file, it stands at that file in a pull request too. */
export interface Mark {
  text: string;
  file?: string | undefined;
}

export const putUp = (kind: "error" | "warning", { text, file }: Mark): void =>
  tellRunner(kind, withoutControls(text), { ...(file ? { file: withoutControls(file) } : {}), title: "Novitora" });

/** Puts them up, and in the place of the last one says how many more there are. Those stand in the log. */
const show = (kind: "error" | "warning", marks: Mark[], restOf: (count: number) => string): void => {
  const shown = marks.length > MOST ? marks.slice(0, MOST - 1) : marks;
  for (const mark of shown) putUp(kind, mark);
  if (shown.length === marks.length) return;
  for (const { text } of marks.slice(shown.length)) log(text);
  putUp(kind, { text: restOf(marks.length - shown.length) });
};

/** The command line leaves out every file after one that failed for a reason that holds for all. */
export const isUnsent = ({ status, error }: Result): boolean =>
  status === "not_started" && error !== null && error.code === null && error.message.startsWith("Not sent");

/** The file that a mark stands at: the first one, when it lies in the workspace. */
const fileOf = ({ inputs: [path = ""] }: Result): string | undefined =>
  /^(https?:|\.\.\/|[a-z]:\/|(file|job)_[A-Za-z0-9]+$|$)/i.test(path) ? undefined : path;

/** A job without files, such as that of a web page, goes by the name of its tool. */
export const nameOf = ({ inputs }: Result, tool: string): string => some(inputs, 2).join(", ") || tool;

/** Our messages often begin with the name of the file already. */
const about = (one: Result, tool: string, text: string): string => {
  const name = nameOf(one, tool);
  return text.startsWith(`${name.split("/").at(-1)} `) ? text : `${name}: ${text}`;
};

/** A red mark at each file that failed. False when no single file is to blame. */
export const markFailures = (tool: string, report: Result[]): boolean => {
  const failed = report.filter((one) => one.error !== null && !isUnsent(one));
  const unsent = report.filter(isUnsent).length;
  const marks: Mark[] = failed.map((one) => ({ text: about(one, tool, one.error?.message ?? ""), file: fileOf(one) }));
  const were = `${plural(unsent, "file")} ${unsent === 1 ? "was" : "were"} not sent, because the answer would be the same.`;
  if (unsent > 0) marks.push({ text: were });
  show("error", marks, (count) => {
    const rest = count - (unsent > 0 ? 1 : 0);
    return `${plural(rest, "more file")} failed. The log has all of them.${unsent > 0 ? ` ${were}` : ""}`;
  });
  return marks.length > 0;
};

/** A yellow mark at each file with a remark, such as a font that is missing. `first`: what is not about one file. */
export const markWarnings = (tool: string, report: Result[], first: Mark[]): void => {
  const marks = report.flatMap((one): Mark[] => {
    const texts = (one.warnings as { message?: unknown }[]).map(({ message }) => String(message ?? "")).filter(Boolean);
    if (texts.length === 0) return [];
    return [{ text: about(one, tool, texts.join(" ")), file: fileOf(one) }];
  });
  show("warning", [...first, ...marks], (count) => `${plural(count, "more remark")}. The log has all of them.`);
};
