import { mkdirSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ToolInputError } from "@agntn/tools";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { createJiti } from "jiti/static";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import puzzlesExtension from "../../extensions/pi/puzzles.ts";
import { facts } from "../../src/tool-operations.ts";

interface RegisteredTool {
  readonly name: string;
  readonly label: string;
  readonly description: string;
  readonly parameters: unknown;
  readonly execute: (
    toolCallId: string,
    params: Readonly<Record<string, unknown>>,
  ) => Promise<{
    readonly content: readonly { readonly type: string; readonly text: string }[];
    readonly details: Readonly<Record<string, unknown>>;
  }>;
}

type PromptHandler = (
  event: Readonly<Record<string, unknown>>,
  ctx: { readonly cwd: string },
) => Promise<{ readonly systemPrompt?: string } | undefined>;

async function registerTools(): Promise<Map<string, RegisteredTool>> {
  return (await registerExtension()).tools;
}

/* The tools and the `before_agent_start` handler the extension registered. */
async function registerExtension(): Promise<{
  tools: Map<string, RegisteredTool>;
  promptHandler: PromptHandler | undefined;
}> {
  const tools = new Map<string, RegisteredTool>();
  let promptHandler: PromptHandler | undefined;
  const pi = {
    registerTool(tool: RegisteredTool) {
      tools.set(tool.name, tool);
    },
    on(event: string, handler: PromptHandler) {
      if (event === "before_agent_start") promptHandler = handler;
    },
  } as unknown as ExtensionAPI;
  await puzzlesExtension(pi);
  return { tools, promptHandler };
}

/* A directory named after a puzzle, outside any checkout. */
function workspace(name: string): string {
  const dir = join(mkdtempSync(join(tmpdir(), "puzzles-pi-")), name);
  mkdirSync(dir);
  return dir;
}

const toolNames = Object.values(facts.tools)
  .map((tool) => tool.name)
  .sort();

describe("Pi extension", () => {
  it("registers every puzzle tool", async () => {
    expect([...(await registerTools()).keys()].sort()).toEqual(toolNames);
  });

  it("refuses a stray argument on every tool that takes some, whatever the host checks", async () => {
    const tools = await registerTools();
    const calls: Readonly<Record<string, Readonly<Record<string, unknown>>>> = {
      puzzles_author: { key: "dug", name: "Dug" },
      puzzles_solver: { key: "lia", name: "Lia" },
      puzzles_show: { id: "bits/71", name: "71" },
      puzzles_hints: { id: "gsmg", name: "gsmg" },
      puzzles_stages: { id: "gsmg", name: "gsmg" },
      puzzles_assets: { id: "gsmg", path: "assets/gsmg/phase2.txt" },
      puzzles_list: { collection: "bits", with_pubkey: true },
      puzzles_verify: { id: "bits/1", name: "1" },
      puzzles_balance: { id: "bits/71", api_key: "secret" },
    };

    for (const [name, params] of Object.entries(calls)) {
      await expect(tools.get(name)?.execute("call-stray", params), name).rejects.toThrow(
        ToolInputError,
      );
    }
    await expect(
      tools.get("puzzles_stats")?.execute("call-open", { _: "" }),
    ).resolves.toBeDefined();
  });

  it("executes the show tool against the library", async () => {
    const tool = (await registerTools()).get("puzzles_show");
    const result = await tool?.execute("call-1", { id: "gsmg" });

    expect(result?.content[0]?.text).toContain("1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe");
  });

  it("hands the joined hint list and the hint files to the harness as details", async () => {
    const tool = (await registerTools()).get("puzzles_hints");
    const result = await tool?.execute("call-3", { id: "warp/warp-challenge-2" });
    const image = await tool?.execute("call-4", { id: "gsmg" });

    expect(result?.content[0]?.text).toContain("warp/warp-challenge-2: 1 hint");
    expect(result?.details).toMatchObject({ id: "warp/warp-challenge-2", hintAssets: [] });
    expect(result?.details["hints"]).toHaveLength(1);
    expect(image?.details).toMatchObject({
      hints: [],
      hintAssets: [{ kind: "hint", path: "assets/gsmg/follow-the-white-rabbit.png" }],
    });
  });

  it("advertises and executes list pagination", async () => {
    const tool = (await registerTools()).get("puzzles_list");
    const result = await tool?.execute("call-2", { collection: "bits", offset: 1, limit: 1 });

    expect(tool?.parameters).toMatchObject({ properties: { offset: facts.parameters.offset } });
    expect(tool?.description).toBe(facts.tools.list.description);
    expect(result?.content[0]?.text.split("\n")).toEqual([
      "1 of 256 matching puzzles (offset 1):",
      "bits/2\tsolved\t0.002 BTC\t1CUNEBjYrCn2y1SdiUMohaKUi4wpP326Lb",
      "Next page: offset=2. Keep the same filters.",
    ]);
    expect(result?.details).toEqual({
      matched: 256,
      returned: 1,
      offset: 1,
      nextOffset: 2,
      ids: ["bits/2"],
    });
  });

  it("shows an author through the shared executor with the entry as details", async () => {
    const tool = (await registerTools()).get("puzzles_author");
    const result = await tool?.execute("call-4", { key: "dug" });

    expect(result?.content[0]?.text.split("\n")[0]).toBe("dug\tDug\tperson");
    expect(result?.details).toMatchObject({
      author: { key: "dug", collections: ["dug"], puzzles: 3 },
    });
  });

  it("shows a solver through the shared executor with the entry as details", async () => {
    const tool = (await registerTools()).get("puzzles_solver");
    const result = await tool?.execute("call-5", { key: "dug/2025-1" });

    expect(result?.content[0]?.text.split("\n")[0]).toBe("floflo777\tfloflo777\tperson");
    expect(result?.details).toMatchObject({
      solver: {
        key: "floflo777",
        collections: ["dug", "move-over-brokers", "teikhos"],
        authored: [],
      },
    });
  });

  it("puts the puzzle of the workspace into its own prompt section", async () => {
    const { promptHandler } = await registerExtension();
    const sections: Record<string, string> = { tools: "kept" };
    const event = { systemPrompt: "base", systemPromptOptions: { sections } };

    expect(await promptHandler?.(event, { cwd: workspace("bits-1") })).toBeUndefined();
    expect(sections["tools"]).toBe("kept");
    expect(sections["puzzle_workspace"]?.split("\n")[2]).toMatch(/^bits\/1\tsolved\t/u);

    expect(await promptHandler?.(event, { cwd: workspace("notes") })).toBeUndefined();
    expect(Object.keys(sections)).toEqual(["tools"]);
  });

  it("appends the record to the prompt of a Pi without prompt sections", async () => {
    const { promptHandler } = await registerExtension();
    const event = { systemPrompt: "base", systemPromptOptions: {} };
    const result = await promptHandler?.(event, { cwd: workspace("bits-1") });

    expect(result?.systemPrompt).toMatch(
      /^base\n\n<puzzle_workspace>\nThis workspace is the puzzle bits\/1\./u,
    );
    expect(result?.systemPrompt?.endsWith("\n</puzzle_workspace>")).toBe(true);
    expect(await promptHandler?.(event, { cwd: workspace("notes") })).toBeUndefined();
  });

  it("lists collections through the shared executor", async () => {
    const tool = (await registerTools()).get("puzzles_collections");
    const result = await tool?.execute("call-3", {});

    expect(result?.content[0]?.text).toContain("gsmg: 1 puzzle, 0 solved, 1 unsolved, by GSMG.io");
  });
});

/**
 * Registers the tools the way the Pi host does: through jiti, with the module cache off, so every
 * module is evaluated once per importer. Two imports of a shared module that overlap re-enter it
 * there, and the second importer reads a half-initialized namespace.
 *
 * @returns {Promise<Map<string, RegisteredTool>>} The tools the extension registered.
 */
async function registerThroughHostLoader(): Promise<Map<string, RegisteredTool>> {
  return (await hostExtension()).tools;
}

/* The tools and the prompt handler, both registered through the host loader. */
async function hostExtension(): Promise<{
  tools: Map<string, RegisteredTool>;
  promptHandler: PromptHandler | undefined;
}> {
  const jiti = createJiti(import.meta.url, { moduleCache: false, tryNative: false });
  const extension = (await jiti.import(
    fileURLToPath(new URL("../../extensions/pi/puzzles.ts", import.meta.url)),
    { default: true },
  )) as typeof puzzlesExtension;
  const tools = new Map<string, RegisteredTool>();
  let promptHandler: PromptHandler | undefined;
  await extension({
    registerTool(tool: RegisteredTool) {
      tools.set(tool.name, tool);
    },
    on(event: string, handler: PromptHandler) {
      if (event === "before_agent_start") promptHandler = handler;
    },
  } as unknown as ExtensionAPI);
  return { tools, promptHandler };
}

describe("Pi host loader", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("answers every tool with the dataset the in-process run sees", async () => {
    const hosted = await registerThroughHostLoader();
    const direct = await registerTools();
    expect([...hosted.keys()].sort()).toEqual(toolNames);

    for (const [name, params] of [
      ["puzzles_collections", {}],
      ["puzzles_stats", {}],
      ["puzzles_show", { id: "gsmg" }],
      ["puzzles_hints", { id: "gsmg" }],
      ["puzzles_stages", { id: "gsmg" }],
      ["puzzles_list", { collection: "bits", limit: 1 }],
    ] as const) {
      const result = await hosted.get(name)?.execute("call-1", params);
      expect(result?.content[0]?.text, name).toEqual(
        (await direct.get(name)?.execute("call-1", params))?.content[0]?.text,
      );
    }
  });

  it("builds the workspace section a tool call made under it would see", async () => {
    const { tools, promptHandler } = await hostExtension();
    const sections: Record<string, string> = {};
    const shown = tools.get("puzzles_show")?.execute("call-1", { id: "quizchain/1" });
    await promptHandler?.({ systemPromptOptions: { sections } }, { cwd: workspace("quizchain-1") });

    expect((await shown)?.content[0]?.text.split("\n")[0]).toMatch(/^quizchain\/1\t/u);
    expect(sections["puzzle_workspace"]).toContain("hints: 6\n");
  });

  it.each<readonly [string, readonly Readonly<Record<string, string>>[]]>([
    ["puzzles_verify", [{ id: "doges-gambit/eth" }, { id: "doges-gambit/doge" }]],
    ["puzzles_show", [{ id: "bits/1" }, { id: "gsmg" }]],
    [
      "puzzles_assets",
      [
        { id: "doges-gambit/doge", file: "assets/doges-gambit/puzzle.jpg" },
        { id: "doges-gambit/doge", file: "assets/doges-gambit/doge-key.png" },
        { id: "doges-gambit/eth", file: "assets/doges-gambit/eth-key.png" },
      ],
    ],
  ])("answers first %s calls that start together", async (name, calls) => {
    vi.stubGlobal("fetch", async (url: string) => {
      return new Response(readFileSync(url.slice(url.indexOf("/assets/") + 1)));
    });
    const hosted = await registerThroughHostLoader();
    const direct = await registerTools();
    const results = await Promise.all(
      calls.map(async (params) => hosted.get(name)?.execute("call-1", params)),
    );

    for (const [index, params] of calls.entries()) {
      expect(results[index]?.content[0]?.text, JSON.stringify(params)).toEqual(
        (await direct.get(name)?.execute("call-1", params))?.content[0]?.text,
      );
    }
  });

  it.each([
    ["puzzles_balance", "id"],
    ["puzzles_watch", "id"],
    ["puzzles_eligibility", "query"],
  ] as const)(
    "answers first %s calls that start together with the network down",
    async (name, field) => {
      vi.stubGlobal("fetch", async () => {
        throw new TypeError("offline");
      });
      const hosted = await registerThroughHostLoader();
      const direct = await registerTools();
      const ids = ["bits/71", "bits/72", "bits/73"];
      const results = await Promise.all(
        ids.map(async (id) => outcome(hosted, name, { [field]: id })),
      );

      for (const [index, id] of ids.entries()) {
        expect(results[index], id).toEqual(await outcome(direct, name, { [field]: id }));
      }
    },
  );
});

/* The answer text, or the message a failed call rejects with. */
async function outcome(
  tools: ReadonlyMap<string, RegisteredTool>,
  name: string,
  params: Readonly<Record<string, string>>,
): Promise<string | undefined> {
  try {
    return (await tools.get(name)?.execute("call-1", params))?.content[0]?.text;
  } catch (error) {
    return error instanceof Error ? `rejected: ${error.message}` : "rejected";
  }
}
