import {
  PartyKind,
  answer,
  claim,
  compressed,
  fact,
  funding,
  official,
  party,
  profile,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/02/pep-puzzle-9/";
const SOLUTION =
  "https://www.reddit.com/r/pepecoin/comments/1vuinfp/%E1%B5%BDep_puzzles_9_and_11_by_deminimis0_solved/";

export const pepPuzzles9 = puzzle({
  id: "pep-puzzles/9",
  chain: "pepecoin",
  address: "PbWgPSCQTdwnDkFkSiyRCscFkno2ncRNY7",
  sourceUrl: POST,
  startedAt: "2025-03-02 14:00:00",
  preGenesis: true,
  solvedAt: "2026-08-18 20:15:07",
  solveTime: 46_160_107,
  prize: 50_000,
  pubkey: compressed("02c4f3fc85afda32ded351c5b071ed44d18725df0513f2f73a632a9c27f07bcdb7"),
  transactions: [
    funding(
      "035edacb601698e1df5899b9302dc8356ca0ec542d8196a8b623187c7bf54d6b",
      "2025-03-02 12:18:38",
      50000,
    ),
    claim(
      "09c544d03ec638eda5d0462af48d7264917440cbe9a1c6817520e29e1a0db78b",
      "2026-08-18 20:15:07",
      50000,
    ),
  ],
  status: Status.Solved,
  solver: party("kevler0x", {
    key: "kevler0x",
    about: "Solved PEP Puzzles 9 and 11 and wrote up both in one post.",
    kind: PartyKind.Person,
    profiles: [profile("reddit", "https://www.reddit.com/user/kevler0x/")],
    facts: [
      fact(
        "Traced a mismatch in PEP Puzzle 9 to a change in the published magnitudes of stars.",
        SOLUTION,
        { date: "2026-08-21" },
      ),
    ],
  }),
  hints: [
    official("The most illustrious ‘A-listers’, sort of*", POST, {
      answer: answer(
        "So 32 constellations identified and since this puzzle is for the brightest (star) it's probably a good idea to take the alpha star (A-lister) of each constellation.",
        SOLUTION,
        { date: "2026-08-21" },
      ),
    }),
    official("*This puzzle uses EN 13710", POST, {
      answer: answer(
        "So sorting by number doesn't make much sense anymore but sorting by name, well you got it.",
        SOLUTION,
        { date: "2026-08-21" },
      ),
    }),
    official("Impressive golf score (6)", POST),
    official("Short term memory (5)", POST),
    official("UK tank (6)", POST),
    official("Camilla on the throne (10)", POST),
    official("Elvis Presley (7)", POST),
    official("Kraken? (5)", POST),
    official("Septentrional monarch (6,8)", POST),
    official("Mirrabooka (4)", POST),
    official("Move gracefully (6)", POST),
    official("Komodo? (5)", POST),
    official("Fifth card in Texas (8)", POST),
    official("Arnold and Danny (6)", POST),
    official("Lifting device (4)", POST),
    official("Natrix-trix? (5)", POST),
    official("Courageous person (3)", POST),
    official("Devour (5)", POST),
    official("Perjurer, by the sound of it (4)", POST),
    official("Reptile handler (9)", POST),
    official("One after the game (5)", POST),
    official("Strut (4)", POST),
    official("Pterippus (7)", POST),
    official("Courageous person (7)", POST),
    official("Paragon (7)", POST),
    official("Severe (6)", POST),
    official("Author of The Gospel According to Judas (11)", POST),
    official("Stinger (8)", POST),
    official("Nonsense (6)", POST),
    official("Austral trilateral (10,8)", POST),
    official("Kodiak? (4,5)", POST),
    official("Sun? (4,5)", POST),
    official("Broadcast transactions (4)", POST),
    official("Clothes-horse (5)", POST),
  ],
});
