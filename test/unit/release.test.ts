import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";

/* The `run:` steps of one workflow, in order. */
const steps = (workflow: string): string[] =>
  [
    ...readFileSync(
      new URL(`../../.github/workflows/${workflow}`, import.meta.url),
      "utf8",
    ).matchAll(/^\s*(?:- )?run: (.+)$/gmu),
  ].map((match) => match[1] ?? "");

/** `pnpm test` spawns `dist/cli.mjs`, so the build goes first. */
describe("every workflow that runs pnpm test", () => {
  it.each(["test.yml", "release.yml"])("builds first in %s", (workflow) => {
    const run = steps(workflow);
    expect(run).toContain("pnpm test");
    expect(run.indexOf("pnpm build")).toBeGreaterThanOrEqual(0);
    expect(run.indexOf("pnpm build")).toBeLessThan(run.indexOf("pnpm test"));
  });
});
