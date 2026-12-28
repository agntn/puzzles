import { defineTool, Type } from "@agntn/tools";
import { closed, filterArgs, filterQuery } from "./filters.ts";
import { lines, printError, streams } from "./output.ts";

export default defineTool({
  name: "puzzles_list",
  title: "List puzzles",
  description:
    "List puzzles, optionally filtered by collection, address, chain, status and technique",
  effect: "read",
  input: closed({
    collection: Type.Optional(Type.String({ description: "Collection key, for example bits" })),
    ...filterArgs,
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: "Print at most this many puzzles (default: every match)",
      }),
    ),
    offset: Type.Optional(
      Type.Integer({ minimum: 0, description: "Skip this many matching puzzles (default 0)" }),
    ),
  }),
  cli: { command: "list", positional: ["collection"], plain: ["collection"] },
  async execute(args, { host }) {
    const { selectPuzzles } = await import("../core/dataset.ts");
    const { formatPuzzle } = await import("../core/format.ts");
    const offset = args.offset ?? 0;
    const matched = await selectPuzzles(await filterQuery(args));
    const puzzles = matched.slice(
      offset,
      args.limit === undefined ? undefined : offset + args.limit,
    );
    if (puzzles.length === 0 && process.stdout.isTTY && process.stderr.isTTY && streams(host)) {
      printError(
        matched.length === 0
          ? "No puzzles match these filters."
          : `--offset ${offset} skipped every match. Try --offset ${matched.length - 1} for the last one.`,
      );
    }
    return lines(puzzles.map(formatPuzzle), puzzles);
  },
});
