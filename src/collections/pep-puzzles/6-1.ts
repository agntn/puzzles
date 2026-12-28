import { answer, claim, compressed, funding, hex, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";
import { sixImage } from "./six-image.ts";

const POST = "https://peppuzzles.com/2025/03/01/pep-puzzle-6/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles6Wallet1 = puzzle({
  id: "pep-puzzles/6-1",
  chain: "pepecoin",
  address: "Pe8JEmZCSSM3tNd4KNTMFWbFqj7dqMwy9x",
  sourceUrl: POST,
  startedAt: "2025-03-01 23:26:33",
  preGenesis: true,
  solvedAt: "2025-09-21 21:44:15",
  solveTime: 17_619_462,
  prize: 25_000,
  pubkey: compressed("035d44aeff8f4103af1b1ba85c8f15ea85393e0d5c09e0a9ab743e13775eba03ff"),
  transactions: [
    funding(
      "e40c11d0c1356143ba6ac4ecf10d88d8e4b4e0bebde199ef8dabb12d6d392e81",
      "2025-03-01 23:21:55",
      25000,
    ),
    claim(
      "ecb163797db5e54321d57adf1d4b34a621342be3912d72f042438e5c18bf41d5",
      "2025-09-21 21:44:15",
      25000,
    ),
  ],
  status: Status.Solved,
  key: hex("4574c8c75d6e88acd28f7e467dac97b5c60c3838d9dad993900bdf402152228e").derived(),
  assets: sixImage,
  hints: [
    official("The image below is a puzzle with four different solutions.", POST, {
      answer: answer("π to 76 decimal places, converted to hex to give the private key.", SOLUTION),
    }),
  ],
});
