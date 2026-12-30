---
name: puzzles-watch
description: Check a puzzle prize against the chain with @agntn/puzzles. Use for live balances, eligibility, missing transactions or changes to a source page since a given date.
compatibility: Requires the puzzles CLI or the puzzles_* tools and network access to an explorer. Source comparisons also use the Wayback Machine.
license: MIT
metadata:
  author: oritwoen
---

# Is the prize still there?

An empty address makes a poor scoreboard. It can't tell you who solved the puzzle, or even if anyone did.

## Pick the question

- **How much is there?** Use `puzzles_balance` with `id`. It counts the chain's own coin. A token prize won't show up. Check one address first. Retries and fallbacks can turn one call into several requests.
- **What do we know about the prize?** Give `puzzles_eligibility` the ID or address as `query`. For an address shared by several chains, confirm `chain` from the source. The wrong chain can give a perfectly good balance for the wrong prize.
- **What changed?** Use `puzzles_watch` with `id` to compare the record with deposits and spends. Add `since` in `YYYY-MM-DD` form to compare Wayback captures of the source page. That won't follow a whole forum thread.

For example, check a solved puzzle without assuming today's balance:

```sh
puzzles balance bits/1
```

For the checklist or the comparison, use `puzzles eligibility bits/1` or `puzzles watch bits/1`. Keep the time of the live read with the result.

## Read past the exit code

The eligibility CLI exits 1 for missing information. A `missing` row means unknown, not zero. A `conflict` means the record and the chain disagree.

The watch CLI exits 1 on a finding and 2 when only lookups failed. Read the rows before drawing conclusions. With `PARTIAL`, older transactions went unchecked. With `FAIL`, a check couldn't run. Neither clears the record.

Even `OK` doesn't prove the page stayed the same. Check the dates in Wayback. Without a capture at or before `since` and another after it, there's nothing to compare.

Keep the recorded status separate. A claim without a published key can be `claimed`, a spend after a public key leak `swept`, and a prize the author took back `expired`. Report the discrepancy for review rather than editing the status from a balance.
