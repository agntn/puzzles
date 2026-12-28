import { assets, digest, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/02/27/pep-puzzle-5/";
const SOLUTIONS = "https://peppuzzles.com/solutions/";

export const pepPuzzles5 = puzzle({
  id: "pep-puzzles/5",
  chain: "pepecoin",
  address: "PgKTpgqvk7g58CLWr5BpTky4Cp9AUZFgBq",
  sourceUrl: POST,
  startedAt: "2025-02-27 12:18:55",
  preGenesis: true,
  solvedAt: "2025-02-27 18:14:44",
  solveTime: 21_349,
  prize: 100_000,
  pubkey: compressed("02d1b6cdf467a1daa0a2094ec984a9d68f95c38c617b53e970dfa76c524f850f27"),
  transactions: [
    funding(
      "f56ffc397ad021ee0b24ca70c5ea94e7e65de44963f9b3ef7fb1526ba7a9b242",
      "2025-02-27 12:14:26",
      100000,
    ),
    claim(
      "fcae13c2a4ad488f03c61a4c526409f3ab793ac46147c06a2a99075b4cad3260",
      "2025-02-27 18:14:44",
      100000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    puzzle: "puzzle-5-final.png",
    sourceUrl: "https://peppuzzles.com/wp-content/uploads/2025/02/puzzle-5-final.png",
    digests: [
      digest(
        "puzzle-5-final.png",
        "a8d630e4611a8585e4c8fdc33e072b8fc957e4b52e48c2f345b4220d84ca5bfa",
        {
          bytes: 10815,
          url: "https://peppuzzles.com/wp-content/uploads/2025/02/puzzle-5-final.png",
        },
      ),
    ],
  }),
  hints: [
    official(
      "If you closely examine the dots, you will find 10 that are different to the others. Once a correct order is deduced, the rest of the puzzle should be easily solved.",
      SOLUTIONS,
    ),
  ],
});
