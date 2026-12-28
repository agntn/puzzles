import { answer, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/12/pep-puzzle-4/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles18 = puzzle({
  id: "pep-puzzles/18",
  chain: "pepecoin",
  address: "PuQFxC8xto8Evr27FYLVXkvBUJg5k6LhDR",
  sourceUrl: POST,
  startedAt: "2025-03-12 09:35:50",
  preGenesis: true,
  solvedAt: "2025-03-13 04:53:40",
  solveTime: 69_470,
  prize: 50_000,
  pubkey: compressed("03f43952df8531de8f677fc49fc487259ab619e2439c8d4e0002f33907198f52d0"),
  transactions: [
    funding(
      "1f22d0896b50f04a500636c1ce25f00aeb6a1f5343e371f8c8a34bfdcf47cddc",
      "2025-03-12 09:35:44",
      50000,
    ),
    claim(
      "05af0177b42ed17f23f311b9cac428ded634140e4945631640e0d007d42903a8",
      "2025-03-13 04:53:40",
      50000,
    ),
  ],
  status: Status.Solved,
  hints: [
    official(
      "These words will all take ages. But first you’ll have to waste lots of time, unfortunately. However, once you have them all sorted, you’ll find the 24th word (final) won’t take ages at all.",
      POST,
      {
        answer: answer(
          "Each of the words or phrases listed must have an anagram of TIME deleted from it, and another word (given by the puzzle) added to it …",
          SOLUTION,
        ),
      },
    ),
    official(
      "CAB BIT ME EM’S TIT EMULATING ERMITE EVIL MILT GEM GUILT GRIM BETA IT’S EMU ITEM IN TV MARITIMER ME WIT MEETING METIC MIGRATE MIME IT MISMEETS MITTEN NAM ITEM SAME SUIT TAMMIED TEMPI VIAMETER YE? VOMIT",
      POST,
    ),
  ],
});
