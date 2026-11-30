import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerPiTools } from "@agntn/tools/pi";

import type * as PuzzlesOutside from "../../src/outside.ts";
import type * as PuzzlesTools from "../../src/tools.ts";
import type * as PuzzlesWorkspace from "../../src/workspace.ts";

const sourceModulePath = fileURLToPath(new URL("../../src/tools.ts", import.meta.url));

/** The prompt section tag for the workspace's puzzle. */
const section = "puzzle_workspace";

/**
 * Loads the tools: `src/` and its commit in a checkout, `dist/` once installed.
 *
 * @returns {Promise<typeof PuzzlesTools>} The tool definitions.
 */
async function loadTools(): Promise<typeof PuzzlesTools> {
  if (!existsSync(sourceModulePath)) {
    return import("../../dist/tools.mjs") as Promise<typeof PuzzlesTools>;
  }
  const { useCheckoutAssets } = await import("../../src/checkout.ts");
  useCheckoutAssets(fileURLToPath(new URL("../../", import.meta.url)));
  return import("../../src/tools.ts");
}

/**
 * Loads the `PUZZLES_COLLECTIONS` reader from the tools' layout, so both share one registry.
 *
 * @returns {Promise<typeof PuzzlesOutside>} The reader.
 */
async function loadOutside(): Promise<typeof PuzzlesOutside> {
  return existsSync(sourceModulePath)
    ? import("../../src/outside.ts")
    : (import("../../dist/outside.mjs") as Promise<typeof PuzzlesOutside>);
}

/**
 * Loads the workspace lookup from the tools' layout.
 *
 * @returns {Promise<typeof PuzzlesWorkspace>} The lookup.
 */
async function loadWorkspace(): Promise<typeof PuzzlesWorkspace> {
  return existsSync(sourceModulePath)
    ? import("../../src/workspace.ts")
    : (import("../../dist/workspace.mjs") as Promise<typeof PuzzlesWorkspace>);
}

/**
 * Registers the puzzle tools in Pi, and the workspace's puzzle as a prompt section.
 *
 * @param {ExtensionAPI} pi - The host extension API.
 */
export default async function puzzlesExtension(pi: ExtensionAPI): Promise<void> {
  const { puzzlesTools } = await loadTools();
  await (await loadOutside()).loadOutsideCollections();
  registerPiTools(pi, puzzlesTools);
  const { puzzleWorkspacePrompt } = await loadWorkspace();
  pi.on("before_agent_start", async (event, ctx) => {
    const prompt = await puzzleWorkspacePrompt(ctx.cwd);
    const { sections } = event.systemPromptOptions as { sections?: Record<string, string> };
    if (sections === undefined) {
      return prompt === undefined
        ? undefined
        : { systemPrompt: `${event.systemPrompt}\n\n<${section}>\n${prompt}\n</${section}>` };
    }
    if (prompt === undefined) {
      delete sections[section];
    } else {
      sections[section] = prompt;
    }
    return undefined;
  });
}
