import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

import type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent";
import { registerOmpTools, type OmpRenderers } from "@agntn/tools/omp";

import type * as PuzzlesOutside from "../../src/outside.ts";
import type * as PuzzlesTools from "../../src/tools.ts";
import type * as PuzzlesWorkspace from "../../src/workspace.ts";

const sourceModulePath = fileURLToPath(new URL("../../src/tools.ts", import.meta.url));

/** The tag around the workspace's puzzle, the one Pi gives its prompt section. */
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

/** The slice of Bun's plugin API that serves a module under a bare name. */
interface BunRuntime {
  readonly plugin: (
    plugin: Readonly<{ name: string; setup: (build: ModuleBuilder) => void }>,
  ) => unknown;
}

/** What `setup` gets from Bun. */
interface ModuleBuilder {
  readonly module: (
    specifier: string,
    load: () => Promise<Readonly<{ exports: object; loader: "object" }>>,
  ) => unknown;
}

/**
 * Loads the library from the tools' layout, so a collection module joins their registry.
 *
 * @returns {Promise<object>} Its module namespace.
 */
async function loadLibrary(): Promise<object> {
  return existsSync(sourceModulePath)
    ? import("../../src/index.ts")
    : import("../../dist/index.mjs");
}

/**
 * Answers `import "@agntn/puzzles"` in collection modules, which compiled OMP can't resolve.
 *
 * @param {BunRuntime | undefined} bun - The host runtime, absent outside Bun.
 */
function serveLibrary(bun: BunRuntime | undefined): void {
  bun?.plugin({
    name: "@agntn/puzzles",
    setup(build) {
      build.module("@agntn/puzzles", async () => ({
        exports: await loadLibrary(),
        loader: "object",
      }));
    },
  });
}

/**
 * Whether an import failed on a module, or a package it imports, that can't be found.
 *
 * @param {unknown} error - What the import threw.
 * @returns {boolean} `true` for Node's not-found codes.
 */
function isNotFound(error: unknown): boolean {
  const code = typeof error === "object" && error !== null && "code" in error ? error.code : null;
  return code === "ERR_MODULE_NOT_FOUND" || code === "MODULE_NOT_FOUND";
}

/**
 * Imports natively to keep the tools' `@agntn/puzzles`, else through OMP's own loader.
 *
 * @param {string} path - The module's absolute path.
 * @returns {Promise<unknown>} Its namespace.
 */
async function importCollection(path: string): Promise<unknown> {
  try {
    return await import(pathToFileURL(path).href);
  } catch (error) {
    if (!isNotFound(error)) {
      throw error;
    }
    const { loadLegacyPiModule } =
      await import("@oh-my-pi/pi-coding-agent/extensibility/plugins/legacy-pi-compat");
    return loadLegacyPiModule(path);
  }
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
 * Registers crypto puzzle and bounty data tools in OMP behind its default discovery: a CSS session
 * has no use for puzzle schemas. The loader is this wrapper's own, because OMP cannot re-export
 * another module's extension. The workspace's puzzle goes last in the prompt.
 *
 * @param {ExtensionAPI} pi - The host extension API.
 */
export default async function puzzlesExtension(pi: ExtensionAPI): Promise<void> {
  pi.setLabel("Puzzles");
  const { puzzlesTools, callSummaries } = await loadTools();
  if (process.env["PUZZLES_COLLECTIONS"]?.trim()) {
    serveLibrary((globalThis as { readonly Bun?: BunRuntime }).Bun);
    await (await loadOutside()).loadOutsideCollections(undefined, importCollection);
  }
  const renderers = Object.fromEntries(
    Object.entries(callSummaries).map(([name, describeCall]): [string, OmpRenderers] => [
      name,
      { describeCall },
    ]),
  );
  registerOmpTools(pi, puzzlesTools, { renderers });
  const { puzzleWorkspacePrompt } = await loadWorkspace();
  pi.on("before_agent_start", async (event, ctx) => {
    const prompt = await puzzleWorkspacePrompt(ctx.cwd);
    return prompt === undefined
      ? undefined
      : { systemPrompt: [...event.systemPrompt, `<${section}>\n${prompt}\n</${section}>`] };
  });
}
