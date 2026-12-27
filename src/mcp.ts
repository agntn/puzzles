import {
  callTool as callListedTool,
  createMcpServer as createToolServer,
  listTools,
} from "@agntn/tools/mcp";
import type { CallToolResult, Server, Tool } from "@modelcontextprotocol/server";
import { serverInfo } from "./server-info.ts";
import { publicPuzzlesTools, puzzlesTools } from "./tools.ts";

/** The `tools/list` entries of the public server at puzzles.agntn.dev, in `puzzles mcp` order. */
export const toolListings: readonly Tool[] = listTools(publicPuzzlesTools);

/**
 * Runs one tool of the public server the way `tools/call` does: an unknown name, a schema miss and an executor failure
 * all come back as an error result, never as a throw, so every transport answers with the same text.
 *
 * @param {string} name - The tool's name, such as `puzzles_show`.
 * @param {Readonly<Record<string, unknown>>} args - The arguments the client sent.
 * @returns {Promise<CallToolResult>} The tool's text, or the sanitized error.
 */
export async function callTool(
  name: string,
  args: Readonly<Record<string, unknown>>,
): Promise<CallToolResult> {
  return await callListedTool({ info: serverInfo, tools: publicPuzzlesTools, name, args });
}

/**
 * Loads the `PUZZLES_COLLECTIONS` modules once, on the first call.
 *
 * @param {string} list - Module paths joined by the path delimiter.
 * @returns {() => Promise<string | undefined>} The bad module's message, or nothing.
 */
function outsideGuard(list: string): () => Promise<string | undefined> {
  let reason: Promise<string | undefined> | undefined;
  const load = async (): Promise<string | undefined> => {
    const { loadOutsideCollections, OutsideCollectionError } = await import("./outside.ts");
    try {
      await loadOutsideCollections(list);
      return undefined;
    } catch (error) {
      if (error instanceof OutsideCollectionError) {
        return error.message;
      }
      throw error;
    }
  };
  return () => (reason ??= load());
}

/**
 * Creates an unconnected MCP server exposing the puzzle data tools. With `PUZZLES_COLLECTIONS` set,
 * it answers from the same registry as `puzzles mcp`, and a bad module turns every call away.
 *
 * @returns {Server} The unconnected MCP server.
 */
export function createMcpServer(): Server {
  const list = globalThis.process?.env["PUZZLES_COLLECTIONS"]?.trim();
  return list === undefined || list === ""
    ? createToolServer(serverInfo, puzzlesTools)
    : createToolServer(serverInfo, puzzlesTools, { refuse: outsideGuard(list) });
}
