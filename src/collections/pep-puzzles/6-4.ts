import { answer, claim, compressed, funding, hex, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";
import { sixImage } from "./six-image.ts";

const POST = "https://peppuzzles.com/2025/03/01/pep-puzzle-6/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles6Wallet4 = puzzle({
  id: "pep-puzzles/6-4",
  chain: "pepecoin",
  address: "PmAq1kU3FXDNxyRSgUabtTiZJP5TuycxU6",
  sourceUrl: POST,
  startedAt: "2025-03-01 23:26:33",
  preGenesis: true,
  solvedAt: "2025-09-22 11:34:14",
  solveTime: 17_669_261,
  prize: 25_000,
  pubkey: compressed("0325e00513fb825b6545a3760afcc399c3f4338c62debdc1074d0fe6737136f307"),
  transactions: [
    funding(
      "e40c11d0c1356143ba6ac4ecf10d88d8e4b4e0bebde199ef8dabb12d6d392e81",
      "2025-03-01 23:21:55",
      25000,
    ),
    claim(
      "654a071528980c4670b63ce8d42afa40593e8e3712b067d9810c99c93526ccc2",
      "2025-09-22 11:34:14",
      25000,
    ),
  ],
  status: Status.Solved,
  key: hex("66f39148c9e9ca756a05f90f44e791c4aa7bf7f1738e2ea9a304490e9be2c4c1").derived(),
  assets: sixImage,
  hints: [
    official("The image below is a puzzle with four different solutions.", POST, {
      answer: answer(
        "π * r^2, where the diameter is 77, converted to hex to give the private key.",
        SOLUTION,
      ),
    }),
  ],
});
