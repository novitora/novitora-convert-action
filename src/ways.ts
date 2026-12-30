// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { lstatSync, readdirSync, realpathSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { env, InputError, workspace } from "./runner.js";

/** The way from a folder to what lies in it, or undefined for what lies elsewhere. */
const wayTo = (folder: string, path: string): string | undefined => {
  const way = relative(folder, path);
  return way === ".." || way.startsWith(`..${sep}`) || isAbsolute(way) ? undefined : way;
};

/**
 * Events that run with the secrets of the repository, though a stranger may have made what is checked out. There a path
 * of the workspace can be a link of theirs: to a file of the runner, or to the token that `git` keeps in `.git`.
 */
const isFromStranger =
  /^(pull_request_|issue|discussion|commit_comment|workflow_run|deployment|check_|status|fork|gollum|watch)/.test(
    env.GITHUB_EVENT_NAME ?? "",
  );

/**
 * Refuses a path that leads elsewhere than it says. Of a pattern, the folders at its beginning count. `said` is what the
 * workflow wrote, when the path was found behind it.
 */
export const checkWay = (name: string, text: string, said = text): void => {
  if (!isFromStranger) return;
  const path = resolve(workspace, text);
  const way = wayTo(workspace, path);
  // The workflow itself says that it goes elsewhere.
  if (way === undefined) return;
  let real = workspace;
  try {
    let there = path;
    while (there !== workspace && !lstatSync(there, { throwIfNoEntry: false })) there = dirname(there);
    real = realpathSync(there);
  } catch {
    real = ""; // a link to nothing, or in a circle
  }
  const found = real && wayTo(realpathSync(workspace), real);
  const isGit = (one: string) => one.split(sep).some((part) => part.toLowerCase() === ".git");
  if (!real || found === undefined || (isGit(found) && !isGit(wayTo(workspace, resolve(workspace, said)) ?? "")))
    throw new InputError(
      `${name}: ${join(text)} is a link that leads out of the workspace, and in this kind of run a stranger can have made it. If it is yours, give the whole path that it leads to.`,
    );
};

/** The same for every folder inside one, because a result keeps the folders that its file lies in. */
export const checkInside = (name: string, text: string): void => {
  const folder = resolve(workspace, text);
  if (!isFromStranger || wayTo(workspace, folder) === undefined) return;
  const folders = isFolder(folder) ? [folder] : [];
  const seen = new Set<string>();
  for (const one of folders) {
    // Behind a link that stays in the workspace the next one can wait, or the same folder again.
    const real = realpathSync(one);
    if (seen.has(real)) continue;
    seen.add(real);
    for (const entry of readdirSync(one, { withFileTypes: true })) {
      const path = join(one, entry.name);
      // A link to nothing takes no file, and one to a file is replaced.
      if (entry.isSymbolicLink() && isFolder(path)) checkWay(name, path, text);
      else if (!entry.isDirectory()) continue;
      folders.push(path);
    }
  }
};

const isFolder = (path: string): boolean => {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
};
