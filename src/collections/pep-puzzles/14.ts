import { answer, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/06/pep-puzzle-14/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles14 = puzzle({
  id: "pep-puzzles/14",
  chain: "pepecoin",
  address: "PjmP7BuhmdMUYo9MdGNiXnR1Di7RdUFSh7",
  sourceUrl: POST,
  startedAt: "2025-03-06 23:30:21",
  preGenesis: true,
  solvedAt: "2025-03-07 00:32:02",
  solveTime: 3_701,
  prize: 50_000,
  pubkey: compressed("03c39169534fdefcb6e353e29526d6128a20da6fe0167858dc67536baed989d446"),
  transactions: [
    funding(
      "e92aaa7327074690c15be7bceecf27001a7019c99da38bb3021405bccc507081",
      "2025-03-06 23:28:13",
      50000,
    ),
    claim(
      "0065248529bb55f089e9ebf1e7a2b8939e3394909de7f36024c8945e1f35a8f5",
      "2025-03-07 00:32:02",
      50000,
    ),
  ],
  status: Status.Solved,
  hints: [
    official(
      "I’ve been generating private keys since May 1997. Except for five moves my private key generator couldn’t have possibly contemplated, one of my keys predicted a particularly upsetting game that month. ♙",
      POST,
      {
        answer: answer(
          "The shade of the blue is Deep Blue. The hex private key is derived from the squares landed on in Kasparov’s final game against Deep Blue on 11 May 1997, but only those that are within hex range (0 to F).",
          SOLUTION,
        ),
      },
    ),
  ],
});
