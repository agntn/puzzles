import {
  PartyKind,
  answer,
  claim,
  compressed,
  fact,
  funding,
  increase,
  official,
  party,
  profile,
  wif,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/02/25/pep-puzzle-3/";
const SOLUTION =
  "https://www.reddit.com/r/pepecoin/comments/1j0kq8t/writeup_%E1%B5%BDep_puzzle_3_by_deminimis0_spoilers/";

export const pepPuzzles3 = puzzle({
  id: "pep-puzzles/3",
  chain: "pepecoin",
  address: "PepecoinQS5HZQgyPfNGiEkSXExuGnRd46",
  sourceUrl: POST,
  startedAt: "2025-02-25 11:35:23",
  preGenesis: true,
  solvedAt: "2025-02-27 11:09:26",
  solveTime: 171_243,
  prize: 250_000,
  pubkey: compressed("025a2b30196bed047538cd7e08a4646ab764e67b3698349dd9fb0d20d9968f5b6b"),
  transactions: [
    funding(
      "7ff8de8e9742edc0b3b9221a84ac8bf2e75ca98ba0e1ecd6d85efcc026c28f3c",
      "2024-06-10 20:41:44",
      10000,
    ),
    increase(
      "2490def8970cbebe291615a575099c97a797ceabfd7ea4002bc793d5619c4cec",
      "2025-02-25 01:14:28",
      90000,
    ),
    increase(
      "48dacf5a4cf8138f7171d69de73b25a9d4c609867785d2586e661e60bdd84e09",
      "2025-02-25 11:31:05",
      150000,
    ),
    claim(
      "dc011188512c37c64c4f66e4819c458844793c78417efaf17a9cfe993417779e",
      "2025-02-27 11:09:26",
      250000,
    ),
  ],
  status: Status.Solved,
  key: wif("QU5zwAdoub3g2fLWupvFYuQTrCKUCSMgM4yJxtXhzzgWg7khXMNf"),
  solver: party("ensinus", {
    key: "ensinus",
    about: "Explained why the same Roman numeral appears twice in PEP Puzzle 3.",
    kind: PartyKind.Person,
    profiles: [profile("reddit", "https://www.reddit.com/user/ensinus/")],
    facts: [
      fact("Explained all 26 clues and published the WIF for PEP Puzzle 3.", SOLUTION, {
        date: "2025-02-28",
      }),
    ],
  }),
  hints: [
    official(
      "Underlined words and links reflect edits to give hints and are not part of the puzzle.",
      POST,
    ),
    official("QUESTION OR QUEEN (2)", POST, {
      answer: answer("QU", SOLUTION, { date: "2025-02-28" }),
    }),
    official("V (1)", POST, {
      answer: answer("5", SOLUTION, { date: "2025-02-28" }),
    }),
    official("zimbabwe (2)", POST, {
      answer: answer("zw", SOLUTION, { date: "2025-02-28" }),
    }),
    official("ANNO domini (2)", POST, {
      answer: answer("Ad", SOLUTION, { date: "2025-02-28" }),
    }),
    official("man from east london, colloquially; ȣ (2)", POST, {
      answer: answer("ou", SOLUTION, { date: "2025-02-28" }),
    }),
    official(
      "presumably, helena harris’s third anthropomorphic fruit if they were triplets (2)",
      POST,
      {
        answer: answer("b3", SOLUTION, { date: "2025-02-28" }),
      },
    ),
    official("locale of u+2654’s u+2658’s u+2659 (2)", POST, {
      answer: answer("g2", SOLUTION, { date: "2025-02-28" }),
    }),
    official("fleroVIUM (2)", POST, {
      answer: answer("fL", SOLUTION, { date: "2025-02-28" }),
    }),
    official("CHINESE variety (2)", POST, {
      answer: answer("Wu", SOLUTION, { date: "2025-02-28" }),
    }),
    official("present value FACTOR (3)", POST, {
      answer: answer("pvF", SOLUTION, { date: "2025-02-28" }),
    }),
    official("PLANet to WORF (3)", POST, {
      answer: answer("YuQ", SOLUTION, { date: "2025-02-28" }),
    }),
    official("TURkey (2)", POST, {
      answer: answer("Tr", SOLUTION, { date: "2025-02-28" }),
    }),
    official("LOUIS, OF SHAMELESS (2)", POST, {
      answer: answer("CK", SOLUTION, { date: "2025-02-28" }),
    }),
    official("PRINT LIKE THIS ENTIRE CLUE, AND THE ONE ABOVE? (2)", POST, {
      answer: answer("UC", SOLUTION, { date: "2025-02-28" }),
    }),
    official("UZI? OR PERUVIAN airport (3)", POST, {
      answer: answer("SMg", SOLUTION, { date: "2025-02-28" }),
    }),
    official("WELSH MOTORWAY (2)", POST, {
      answer: answer("M4", SOLUTION, { date: "2025-02-28" }),
    }),
    official("the og jeep WRANGLER (2)", POST, {
      answer: answer("yJ", SOLUTION, { date: "2025-02-28" }),
    }),
    official("ten (1)", POST, {
      answer: answer("x", SOLUTION, { date: "2025-02-28" }),
    }),
    official("teXAS (2)", POST, {
      answer: answer("tX", SOLUTION, { date: "2025-02-28" }),
    }),
    official("hertz (2)", POST, {
      answer: answer("hz", SOLUTION, { date: "2025-02-28" }),
    }),
    official("zeptogram (2)", POST, {
      answer: answer("zg", SOLUTION, { date: "2025-02-28" }),
    }),
    official("GRACE, THE FACE Of god, initially (2)", POST, {
      answer: answer("Wg", SOLUTION, { date: "2025-02-28" }),
    }),
    official("VII (1)", POST, {
      answer: answer("7", SOLUTION, { date: "2025-02-28" }),
    }),
    official("cambodia (2)", POST, {
      answer: answer("kh", SOLUTION, { date: "2025-02-28" }),
    }),
    official("TEN (1)", POST, {
      answer: answer("X", SOLUTION, { date: "2025-02-28" }),
    }),
    official("MIZO NATIONAL front (3)", POST, {
      answer: answer("MNf", SOLUTION, { date: "2025-02-28" }),
    }),
  ],
});
