import { answer, claim, compressed, funding, hex, official, technique } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";
import { sixImage } from "./six-image.ts";

const POST = "https://peppuzzles.com/2025/03/01/pep-puzzle-6/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles6Wallet3 = puzzle({
  id: "pep-puzzles/6-3",
  chain: "pepecoin",
  address: "Pm9VuXrDf5Unhe6fPaf2ZTP9vdi9Qoumbr",
  sourceUrl: POST,
  startedAt: "2025-03-01 23:26:33",
  preGenesis: true,
  solvedAt: "2026-08-12 16:32:36",
  solveTime: 45_680_763,
  prize: 25_000,
  pubkey: compressed("025e27194192bbfb23014188ae487c5f52d8a4e5e9bd97afeded0a9b95881c09b3"),
  transactions: [
    funding(
      "e40c11d0c1356143ba6ac4ecf10d88d8e4b4e0bebde199ef8dabb12d6d392e81",
      "2025-03-01 23:21:55",
      25000,
    ),
    claim(
      "15d0f88a939c3bd2e86459a595bdaeab03bf1db24d402584f7c34cafc104cbf7",
      "2026-08-12 16:32:36",
      25000,
    ),
  ],
  status: Status.Solved,
  key: hex("dcef40d707bfd1a6a8018233990710b07477887a12eb78136b02e788c396b368").derived(),
  techniques: [technique("binary", SOLUTION)],
  assets: sixImage,
  hints: [
    official("The image below is a puzzle with four different solutions.", POST, {
      answer: answer(
        "π to 255 decimal places, represented as a binary string of odds and evens to give the private key.",
        SOLUTION,
      ),
    }),
  ],
});
