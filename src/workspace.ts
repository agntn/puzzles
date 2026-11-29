/** The puzzle a harness session sits in. Node only, since it asks Git. */

import { execFile } from "node:child_process";
import { basename } from "node:path";
import { promisify } from "node:util";
import { workspacePrompt } from "./tool-operations.ts";

const run = promisify(execFile);

/**
 * One line of Git output, if Git has an answer.
 *
 * @param {string} cwd - Where Git runs.
 * @param {readonly string[]} args - The Git arguments.
 * @returns {Promise<string | undefined>} The trimmed output.
 */
async function git(cwd: string, args: readonly string[]): Promise<string | undefined> {
  try {
    const { stdout } = await run("git", args, { cwd, encoding: "utf8", timeout: 2000 });
    return stdout.trim() || undefined;
  } catch {
    return undefined;
  }
}

/**
 * The workspace's names: `origin` repository, checkout top, then the directory.
 *
 * @param {string} cwd - The harness's working directory.
 * @returns {Promise<string[]>} Lowercase names without duplicates.
 */
export async function workspaceNames(cwd: string): Promise<string[]> {
  const [remote, top] = await Promise.all([
    git(cwd, ["remote", "get-url", "origin"]),
    git(cwd, ["rev-parse", "--show-toplevel"]),
  ]);
  const repository = remote
    ?.replace(/\/+$/u, "")
    .split(/[/:]/u)
    .at(-1)
    ?.replace(/\.git$/u, "");
  const names = [repository, top === undefined ? undefined : basename(top), basename(cwd)];
  const known = names.filter((name): name is string => name !== undefined && name !== "");
  return [...new Set(known.map((name) => name.toLowerCase()))];
}

/** One answer per directory, since every run asks again. */
const prompts = new Map<string, Promise<string | undefined>>();

/**
 * The prompt record for the puzzle a directory belongs to.
 *
 * @param {string} cwd - The harness's working directory.
 * @returns {Promise<string | undefined>} The prompt text, or nothing outside a puzzle's workspace.
 */
export function puzzleWorkspacePrompt(cwd: string): Promise<string | undefined> {
  let prompt = prompts.get(cwd);
  if (prompt === undefined) {
    prompt = workspaceNames(cwd).then(workspacePrompt);
    prompts.set(cwd, prompt);
    prompt.catch(() => prompts.delete(cwd));
  }
  return prompt;
}
