import { funding, official, p2pkh } from "../../core/parts.ts";
import { puzzle } from "../../core/puzzle.ts";

const ORBIT = "https://3point5.9vw04.workers.dev/";

/** Puzzle #2 on Orbit. */
export const earth = puzzle({
  id: "3point5/earth",
  chain: "bitcoincash",
  address: p2pkh(
    "bitcoincash:qq0a4wvjagjqthwwzw629fxdmpzz7mpyvqy0r5p6qf",
    "1fdab992ea2405ddce13b4a2a4cdd8442f6c2460",
  ),
  sourceUrl: ORBIT,
  startedAt: "2027-01-01 19:00:09",
  prize: 0.1,
  hints: [official("The stars so deep so misunderstood so beautifully untouched", ORBIT)],

  transactions: [
    funding(
      "ac20093216493e9de4dc07b01a5bc118c36f435b56aca3034b2b2ecb240ccb9e",
      "2026-12-31 01:50:51",
      0.1,
    ),
  ],
});
