---
name: puzzles
description: Look up public crypto puzzles and bounties in @agntn/puzzles. Use to find a puzzle by address, filter a collection, identify an author or solver, or check a recorded key against its address.
compatibility: Requires the puzzles CLI or the puzzles_* tools.
license: MIT
metadata:
  author: oritwoen
---

# Which puzzle pays here?

Have an address? Skip the tour of every collection. Pass `address` to `puzzles_list` or run:

```sh
puzzles list --address 1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH
puzzles show bits/1
```

The first row gives the ID `bits/1`. Copy it into `puzzles_show` as `id`. Some IDs have no slash. An empty list means no match in this dataset with these filters. Check for an invalid address or a match excluded by another filter before reporting a miss.

## Start with a collection

Use `puzzles_collections` for collection keys and counts, `puzzles_stats` for totals. To page through a collection in the CLI:

```sh
puzzles list bits --limit 2
puzzles list bits --limit 2 --offset 2
```

The CLI lists every match by default. The tool returns a page. Follow its next `offset` with the same filters. Narrow by `chain`, `status` or `technique`. With `withPubkey: false` the record has no public key. That's a statement about the record, not about who has seen the key.

For attribution, get the keys from `puzzles_authors` or `puzzles_solvers`. The `puzzles_author` tool also accepts a collection key, and `puzzles_solver` accepts a puzzle ID.

## Check the key, locally

```sh
puzzles verify bits/1 --json --verdicts
```

Expect `verified: true`. Keep `--verdicts` for logs. Plain `--json` can include private keys. If there's a recipe, check its verdict too. In text output `SKIP` means the check couldn't run, `FAIL` means it ran and failed. Exit zero alone doesn't prove a match.

Give `puzzles_verify` one `id`. For a batch, use filters instead of the ID where the tool supports them, or see `puzzles verify --help`.

## Related

- [Sources](../puzzles-sources/SKILL.md) for hints, stages and archived files.
- [Live checks](../puzzles-watch/SKILL.md) for prize balances and changes since publication.
- [Library](../puzzles-library/SKILL.md) for JavaScript and TypeScript.
- [Records](../puzzles-records/SKILL.md) for changes to the dataset.
