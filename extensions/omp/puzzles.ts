import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { Text, type ExtensionAPI } from "@oh-my-pi/pi-coding-agent";
import { registerOmpTools, type OmpRenderers } from "@agntn/tools/omp";

import type * as PuzzlesOutside from "../../src/outside.ts";
import type * as PuzzlesTools from "../../src/tools.ts";
import type * as PuzzlesWorkspace from "../../src/workspace.ts";

const sourceModulePath = fileURLToPath(new URL("../../src/tools.ts", import.meta.url));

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
 * Registers crypto puzzle and bounty data tools in OMP, with `loadMode: "essential"` so they stay in
 * its top-level list instead of behind discovery. The loader is this wrapper's own, because OMP
 * cannot re-export another module's extension. The workspace's puzzle goes last in the prompt.
 *
 * @param {ExtensionAPI} pi - The host extension API.
 */
export default async function puzzlesExtension(pi: ExtensionAPI): Promise<void> {
  pi.setLabel("Puzzles");
  const { puzzlesTools, callSummaries } = await loadTools();
  await (await loadOutside()).loadOutsideCollections();
  const renderers = Object.fromEntries(
    Object.entries(callSummaries).map(([name, describeCall]): [string, OmpRenderers] => [
      name,
      { describeCall },
    ]),
  );
  registerOmpTools(pi, puzzlesTools, { Text, renderers, loadMode: "essential" });
  const { puzzleWorkspacePrompt } = await loadWorkspace();
  pi.on("before_agent_start", async (event, ctx) => {
    const prompt = await puzzleWorkspacePrompt(ctx.cwd);
    return prompt === undefined ? undefined : { systemPrompt: [...event.systemPrompt, prompt] };
  });
}
