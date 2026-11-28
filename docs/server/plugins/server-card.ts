import { serverCardHook } from "@agntn/tools/toolkit";
import { defineNitroPlugin, useNitroApp } from "nitropack/runtime";
import { serverInfo } from "../../../src/server-info.ts";
import { publicPuzzlesTools } from "../../../src/tools.ts";

/** Without it the card lists the registry and none of the tools that open a puzzle. */
export default defineNitroPlugin(() => {
  useNitroApp().hooks.hook(
    "agent-discovery:mcp-server-card",
    serverCardHook(serverInfo, publicPuzzlesTools),
  );
});
