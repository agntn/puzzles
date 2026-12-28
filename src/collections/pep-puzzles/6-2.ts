import {
  PartyKind,
  answer,
  claim,
  compressed,
  fact,
  funding,
  hex,
  official,
  party,
  profile,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";
import { sixImage } from "./six-image.ts";

const POST = "https://peppuzzles.com/2025/03/01/pep-puzzle-6/";
const SOLUTION = "https://echo.ls/pep-puzzle-6/";

export const pepPuzzles6Wallet2 = puzzle({
  id: "pep-puzzles/6-2",
  chain: "pepecoin",
  address: "Pkg69ijTk3RMB1LgC1XmHaFaNAbsgYc3Ut",
  sourceUrl: POST,
  startedAt: "2025-03-01 23:26:33",
  preGenesis: true,
  solvedAt: "2026-11-30 21:32:26",
  solveTime: 55_202_753,
  prize: 25_000,
  pubkey: compressed("0383378af882bf2318ea79820e1fc854a66076670a54dbe4130e10f190589f06c5"),
  transactions: [
    funding(
      "e40c11d0c1356143ba6ac4ecf10d88d8e4b4e0bebde199ef8dabb12d6d392e81",
      "2025-03-01 23:21:55",
      25000,
    ),
    claim(
      "5e9b12f04e10dea4d4cf778b586daecde532e6432bd2645d13adfd808ce71658",
      "2026-11-30 21:32:26",
      25000,
    ),
  ],
  status: Status.Solved,
  key: hex("5de994a0c322629c136947d306a9329936123fc7993ddf4ae1642983e7a00ca4").derived(),
  solver: party("echo.ls", {
    key: "echo-ls",
    kind: PartyKind.Person,
    profiles: [profile("website", "https://echo.ls/")],
    facts: [
      fact(
        "Solved the last wallet of PEP Puzzle 6 with Gemini 4 Neon and published the formulas for all four wallets.",
        SOLUTION,
        { date: "2026-11-30" },
      ),
    ],
  }),
  assets: sixImage,
  hints: [
    official("The image below is a puzzle with four different solutions.", POST, {
      answer: answer(
        "take the first digit of π, then multiply it by the next 77 digits of π, and convert that integer into a hexadecimal value.",
        SOLUTION,
        { date: "2026-11-30" },
      ),
    }),
  ],
});
