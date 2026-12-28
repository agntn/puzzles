import {
  assets,
  digest,
  claim,
  compressed,
  funding,
  increase,
  official,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles19 = puzzle({
  id: "pep-puzzles/19",
  chain: "pepecoin",
  address: "PtZoT323d5QWetw6S6CuGiAtjdN1VZgWEj",
  sourceUrl: "https://peppuzzles.com/2025/03/16/pep-puzzle-19/",
  startedAt: "2025-03-16 08:57:13",
  preGenesis: true,
  solvedAt: "2025-03-18 01:32:56",
  solveTime: 146_143,
  prize: 50_000,
  pubkey: compressed("038fb99d1e8248472256abe3d430b5910bceb0abe362633c34c6fedbc0fe319135"),
  transactions: [
    funding(
      "d9afe0bd492338de48cd58e5e85f505ac506d2977f0e711167f1f2a445d3a1b4",
      "2025-03-16 08:55:37",
      50000,
    ),
    increase(
      "a4eb2aeeec22f8617c594c353384c4b3b6ec8237d8f1f54a88d6ca0e1e7935e2",
      "2025-03-16 11:09:48",
      1,
    ),
    claim(
      "ee66815945a1e7aaaa62923de967e0379ce0e88f28c4410434d4c73723be307e",
      "2025-03-18 01:32:56",
      50001,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    puzzle: "puz19-1.png",
    sourceUrl: "https://peppuzzles.com/wp-content/uploads/2025/03/puz19-1.png",
    digests: [
      digest("puz19-1.png", "e1c3aea63859a3f4caf2f2921e9e293e52d65b02694f64e5aa0eb38db08bcf52", {
        bytes: 709418,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/puz19-1.png",
      }),
    ],
  }),
  hints: [
    official(
      "Once the three relevant integer sequences are identified, solvers must take the first 22 integers that are common to all three sequences. A hexadecimal private key can then be derived …",
      SOLUTION,
    ),
  ],
});
