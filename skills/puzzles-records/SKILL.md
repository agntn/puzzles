---
name: puzzles-records
description: Add or correct puzzle records in the agntn/puzzles repository. Use when a public crypto puzzle or bounty is missing from the dataset, a record's status, address, key, transaction or hint is wrong or out of date, or a new collection needs registering. For reading the data use puzzles; for consuming the package in code use puzzles-library.
metadata:
  author: oritwoen
---

# puzzles-records

A record is one `PuzzleSpec` literal handed to `puzzle()`, with a required `chain` and the address as a plain string the factory reads on that chain. The collection modules are the only copy of the data. There is no JSON to regenerate.

The repository's `CONTRIBUTING.md` owns the rules. This skill is the path through them.

## Before writing anything

Check what is already there. `puzzles_list` with the `address` filter, or `puzzles list --address <addr>`, tells you whether the puzzle is recorded. `puzzles_collections` tells you whether its collection exists. Read the records next to it before you write your own.

A field goes in only when a citable source states it. Do not run a solver, a decoder or a key search to fill an address, seed or key the source never printed. Checking a published key against the address already on the record is verification, not solving.

## New puzzle

1. Create `src/collections/<key>/<name>.ts`. The identifier segment is kebab-case and the file name repeats it. The export is concise camelCase without a `Puzzle` suffix.
2. Build the record with the chain's factory and the constructors from `src/core/parts.ts`. Leave out every field the puzzle does not have. See [parts.md](references/parts.md).
3. Import it in `src/collections/<key>.ts` and append it to `static readonly puzzles`.

```ts
import { puzzle } from "../../core/puzzle.ts";
import { funding, official } from "../../core/parts.ts";

export const exampleLevel1 = puzzle({
  id: "example/level-1",
  chain: "bitcoin",
  address: "1BoatSLRHtKNngkdXEeobR76b53LETtpyT",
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

A class with a `static readonly key`, its author built with `party()`, and a `{ key, load }` entry in `src/collections/index.ts`. Pass any hint that holds for every puzzle in `super(key, author, { puzzles, hints })`. Nothing else registers it. The build and `test/unit/library.test.ts` read the directory and the manifest. The docs site gets a page under `docs/content/2.collections/`.

## Fragile sources

Every X/Twitter URL a record cites needs an `assets/sources/<collection>/<handle>-<date>.{md,png}` pair and a row in `test/unit/source-archives.test.ts`. A forum or Reddit thread whose post or comments hold the answer, the address or the author's explanation gets the same treatment. See `assets/sources/README.md`.

## Proof

```bash
pnpm test                   # the dataset invariants
node src/cli.ts verify <id> # the key you recorded derives the address
pnpm fixtures --check       # landing samples and counts still match
```

Then `pnpm lint`, `pnpm typecheck` and `pnpm test:packed` as `CONTRIBUTING.md` lists them. The commit scope is `collections`, with the identifier in the subject: `feat(collections): add example`, `fix(collections): bits/135 solved`.

## Related

- [puzzles](../puzzles/SKILL.md) to look records up before and after.
- [puzzles-library](../puzzles-library/SKILL.md) and its [api.md](../puzzles-library/references/api.md) for the read contract and serialized shapes.
