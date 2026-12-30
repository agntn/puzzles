---
name: puzzles-library
description: Integrate @agntn/puzzles in JavaScript or TypeScript. Use when choosing a collection import, querying the registry, reading puzzle objects or registering a custom collection in application code.
compatibility: Requires @agntn/puzzles and a runtime that can load its ESM entry points. CommonJS can use dynamic import().
license: MIT
metadata:
  author: oritwoen
---

# One puzzle, two imports

Got an ID from a user? The root lookup loads the collection on demand. A miss returns `undefined`. Use `requirePuzzle` instead if a miss should throw.

```ts
import { get } from "@agntn/puzzles";

const puzzle = await get("bits/1");
console.log(puzzle?.id(), puzzle?.chain());
```

Writing code just for `bits`? Import the collection directly. No `await` on its lookups.

```ts
import { bits } from "@agntn/puzzles/collections/bits";

const puzzle = bits.require(1);
console.log(puzzle.id(), puzzle.chain());
```

Both print `bits/1 bitcoin`. The root also exports `bits`, but that's a key builder. Right name, wrong import.

## Read the record

Call `puzzle.address().value` for the address and `puzzle.status()` for the recorded status. A missing prize gives `undefined` from `puzzle.prize()` and no `prize` field in `puzzle.toJSON()`. Don't turn it into zero.

Use `collectionKeys()` to list keys without loading records. For counts, await `collectionSummaries()`. For a filtered set, await `selectPuzzles({ chain: "bitcoin", status: "solved" })`.

## Beyond the registry

- The call `await puzzle.balance()` reaches an explorer. Amounts like `confirmed` are `bigint` in base units.
- Check `verified` on the result of `await verify(puzzle)`. A failed check can return a result without throwing.
- Use `registerCollection()` with an instance or a lazy `{ key, load }` entry. Reusing a key replaces that collection, even a built-in. Registration affects this process, not a separate CLI or MCP server.

See [the API reference](references/api.md) for serialized fields, registry calls and errors.

## Related

- [puzzles](../puzzles/SKILL.md) for the agent tools and the CLI.
- [puzzles-records](../puzzles-records/SKILL.md) for building records with the part constructors.
