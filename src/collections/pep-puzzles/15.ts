import { answer, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/08/pep-puzzle-15/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles15 = puzzle({
  id: "pep-puzzles/15",
  chain: "pepecoin",
  address: "PgiprGDNP5fCrTj3z6h27xRETqsYfsKC89",
  sourceUrl: POST,
  startedAt: "2025-03-08 10:14:41",
  preGenesis: true,
  solvedAt: "2025-03-08 17:16:16",
  solveTime: 25_295,
  prize: 158_000,
  pubkey: compressed("02bd070a322089171cba958ea0a4c2941482e90c5a897505321477e4f22ed56f5c"),
  transactions: [
    funding(
      "f194ce822ee23c09c7fc4047bcd882f966f8d5ebd88b54265873be9e1ad0b31b",
      "2025-03-08 10:12:42",
      158000,
    ),
    claim(
      "a78d389ad2cc0557b8049e806fe0359b255925fb9f60c6ad82961a9ac6aaa466",
      "2025-03-08 17:16:16",
      158000,
    ),
  ],
  status: Status.Solved,
  hints: [
    official("I found a Kcymaerxthaere plaque with a message addressed to me:", POST, {
      answer: answer(
        "The first layer of obscurity is done away with when the solver delves into the world of Kcymaerxthaere",
        SOLUTION,
      ),
    }),
    official(
      "👋 195987036606320, Could you 527982308 499985 my 440097428275 WIF private key 691751? It starts with “781”. I’ve 8808366981 the rest 545 10 399286 that translates to your 277515 318 “356339805”. 8LK-FKSQE-25QLKFE-6BGSCQ-6C29HP-1H0AR-15JC170-46-HBP4P-110R2Q-Q9I6-3424F-2SILB-FM6B3-16EHIO-A8N0FL-1L4F-196A-FKSNB-12GI1A-1P530H4-EFC-15JCD3I-4HCK-6BFAD4-6BF1FF-6BK9QO-DAB-106S2/2RQS-FON7E-25QPNCM-25QL8IJ-6BJ22F-FP2GP-15JC170-199-128448-KAPQN-1OM38-J0DB615-13JK08-4BGFH-6AG6-CLR4-25QLC8Q-1I636-24AJS9-A8EBNE-33KF8-2SG7I-A1GMI-1GHHI-IGQ0D-IFJ88-1OM6J-1GHB1-1086S",
      POST,
    ),
  ],
});
