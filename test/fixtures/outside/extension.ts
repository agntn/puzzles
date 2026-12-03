import { community, increase, official, puzzle } from "../../../src/index.ts";
import type { CollectionExtension } from "../../../src/index.ts";

/** Adds to bits through its old name, so the alias resolves too. */
const extension: CollectionExtension = {
  extends: "b1000",
  hints: [official("Every fixture hint is made up", "https://example.com/collection")],
  records: {
    "bits/1": {
      hints: [community("Made up for bits/1", "https://example.com/one")],
      transactions: [
        increase(
          "00000000000000000000000000000000000000000000000000000000000000aa",
          "2014-06-01 12:00:00",
          0.002,
        ),
        increase(
          "00000000000000000000000000000000000000000000000000000000000000bb",
          "2015-01-15 18:07:14",
          0.0001,
        ),
      ],
    },
  },
  puzzles: [
    puzzle({
      id: "bits/1000",
      chain: "bitcoin",
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      sourceUrl: "https://example.com/1000",
      startedAt: "2026-01-01 00:00:00",
    }),
  ],
};

export default extension;
