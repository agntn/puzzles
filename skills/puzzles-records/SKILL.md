---
name: puzzles-records
description: Edit the dataset in the agntn/puzzles repository. Use to add a public puzzle or collection, correct a record, cite a hint or document a published answer in the source files.
compatibility: Requires an agntn/puzzles checkout with Node.js, pnpm and the workspace dependencies installed.
license: MIT
metadata:
  author: oritwoen
---

# Add a puzzle once

A global install can be a release behind. From the repository root, run the local CLI without collection overrides. Try a known address first, then substitute the one in the source:

```sh
node src/cli.ts list --address 1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH
```

Expect `bits/1`. If the address already has a record, check that record before adding another. Use `node src/cli.ts collections` to find the collection and read its neighbors.

Only add what a citable source states. Don't run a solver, decoder or key search to fill gaps. The repository's `CONTRIBUTING.md` has the rules.

## New puzzle

1. For a puzzle in a series, create `src/collections/<key>/<name>.ts`. Use kebab-case for the ID segments and camelCase for the export. A singleton lives in `src/collections/<key>.ts` with just the collection key as its ID.
2. Pass the chain and address to `puzzle()`. Build the other parts with the [constructors](references/parts.md). Leave out unknown fields.
3. For a series, import the record in `src/collections/<key>.ts` and add it to the collection's `puzzles` list.

The example below goes in `src/collections/example/level-1.ts`. A singleton sits one directory higher, so its imports start with `../core/`.

```ts
import { puzzle } from "../../core/puzzle.ts";
import { funding, official } from "../../core/parts.ts";

export const exampleLevel1 = puzzle({
  id: "example/level-1",
  chain: "bitcoin",
  address: "1111111111111111111114oLvT2",
  sourceUrl: "https://example.org/level-1",
  startedAt: "2026-01-01 00:00:00",
  transactions: [funding("0".repeat(64), "2026-01-01 00:00:00", 0.5)],
  hints: [official("The first clue, as written.", "https://example.org/level-1")],
});
```

Does it run as written? Yes. Is there half a bitcoin up for grabs? No. The funding transaction is fictional.

## Fixing a record

Edit that one record. Status is explicit and defaults to `unsolved`. It is never derived: a claim transaction plus a published key still means `solved`. A hint keeps its text as published. An answer published later goes into its `answer` part with its own source, never into the hint text and never automatically into the key.

## New collection

Give the class a `static readonly key` and build its author with `party()`. Pass shared hints once in `super(key, author, { puzzles, hints })`. Export the instance from the collection module and register it with a `{ key, load }` entry in `src/collections/index.ts`. No root export. Add a page under `docs/content/2.collections/`.

## Fragile sources

Every X/Twitter URL a record cites needs an `assets/sources/<collection>/<handle>-<date>.{md,png}` pair and a row in `test/unit/source-archives.test.ts`. A forum or Reddit thread whose post or comments hold the answer, the address or the author's explanation gets the same treatment. See `assets/sources/README.md`.

## Proof

Look up the changed ID with `node src/cli.ts show`. If the source published a key, run `node src/cli.ts verify` with that ID and check the verdict. Run `pnpm test` and `pnpm fixtures --check`. If the data changed a landing sample or count, refresh it with `pnpm fixtures` and check again.

Finish with `pnpm lint`, `pnpm typecheck` and `pnpm test:packed`. The commit scope is `collections`, with the identifier in the subject.

## Related

- [puzzles](../puzzles/SKILL.md) to look records up before and after.
- [puzzles-library](../puzzles-library/SKILL.md) and its [api.md](../puzzles-library/references/api.md) for the read contract and serialized shapes.
