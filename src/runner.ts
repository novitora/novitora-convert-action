// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { randomUUID } from "node:crypto";
import { appendFileSync } from "node:fs";
import { isAbsolute, relative, sep } from "node:path";

export const { env } = process;
export const workspace = env.GITHUB_WORKSPACE || process.cwd();

/** An input is wrong, and nothing was sent. */
export class InputError extends Error {}

/** An input of action.yml, as the runner passes it. */
export const input = (name: string): string => (env[`INPUT_${name.toUpperCase()}`] ?? "").trim();

/** One that has a default, so it is empty only when somebody gave it something empty. */
export const filled = (name: string): string => {
  const value = input(name);
  if (!value) throw new InputError(`${name} is empty. Is a variable not set?`);
  return value;
};

/** One of a few words. The first is what counts when nothing is given. */
export const choice = <const T extends string>(name: string, words: readonly [T, ...T[]]): T => {
  const value = input(name).toLowerCase() || words[0];
  const found = words.find((word) => word === value);
  const last = words.at(-1);
  if (!found) throw new InputError(`${name} has to be ${words.slice(0, -1).join(", ")} or ${last}.`);
  return found;
};

export const isOn = (name: string): boolean => {
  const value = input(name).toLowerCase();
  if (!["", "true", "false"].includes(value)) throw new InputError(`${name} has to be true or false.`);
  return value === "true";
};

export const linesOf = (text: string): string[] =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

/** Without what a terminal would obey, such as a colour. The ends of lines stay: whoever takes this writes them safely. */
export const withoutControls = (text: string): string => text.replace(/(?![\r\n])\p{Cc}/gu, " ");

const escaped = (text: string): string => text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");

/** Tells the runner something. It reads such lines out of the log, one command on each. */
export const tellRunner = (command: string, text: string, properties: Record<string, string> = {}): void => {
  // Between the properties a `,` and a `:` mean something too, and both can stand in the name of a file.
  const given = Object.entries(properties)
    .map(([name, value]) => `${name}=${escaped(value).replaceAll(":", "%3A").replaceAll(",", "%2C")}`)
    .join(",");
  console.log(`::${command}${given && ` ${given}`}::${escaped(text)}`);
};

/** A line for people. No name of a file in it is a command: those begin a line with `::`, or have `##[` anywhere. */
export const log = (text: string): void =>
  console.log(`novitora: ${text}`.replace(/\p{Cc}/gu, " ").replaceAll("##[", "## ["));

export const setOutput = (name: string, value: string): void => {
  const end = randomUUID();
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, `${name}<<${end}\n${value}\n${end}\n`);
};

/** As seen from the workspace, and with `/` on Windows too. Links and ids stay as they are. */
export const fromWorkspace = (path: string): string =>
  isAbsolute(path) ? relative(workspace, path).split(sep).join("/") : path;

/** The beginning of a long list, and how much more there is. */
export const some = (all: string[], most: number): string[] =>
  all.length > most ? [...all.slice(0, most), `and ${all.length - most} more`] : all;

export const plural = (value: number, one: string): string =>
  `${value.toLocaleString("en-US")} ${one}${value === 1 ? "" : "s"}`;

/** What a failure says to people. */
export const reasonOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));
