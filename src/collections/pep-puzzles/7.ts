import { answer, claim, compressed, derivation, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/02/pep-puzzle-7/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles7 = puzzle({
  id: "pep-puzzles/7",
  chain: "pepecoin",
  address: "Pv7SpR2Wg9RXTikdbSUn5zTvbj4YPkijGB",
  sourceUrl: POST,
  startedAt: "2025-03-02 12:00:00",
  preGenesis: true,
  solvedAt: "2025-03-04 22:23:46",
  solveTime: 210_226,
  prize: 50_000,
  pubkey: compressed("021ade6b991a8024e52bcef5f99936ae7cfcd2b56ad882e77575df7ead40b3e6f2"),
  transactions: [
    funding(
      "d53d68464c4fd6064ad8ea2de899864af5b948004edb0882fb7805986a2e36ca",
      "2025-03-02 09:24:45",
      50000,
    ),
    claim(
      "46e8a76a73d446df5956ed703638161c194a5ea26f177106b7bbc220029143cc",
      "2025-03-04 22:23:46",
      50000,
    ),
  ],
  status: Status.Solved,
  key: derivation("m/44'/3434'/0'/0/0"),
  hints: [
    official(
      "Only 23 of the 0b11111111111 words in the BIP 39 wordlist share a particular quality.",
      POST,
      {
        answer: answer(
          "There should be a few clues from the puzzle that nudge solvers towards consideration of prime numbers.",
          SOLUTION,
        ),
      },
    ),
    official("Once you’ve identified them, they’ll need to be correctly ordered.", POST),
    official(
      "(You’ll need to deduce the xth word, which does not share the same quality but is appropriately thematic, to complete the seed phrase.)",
      POST,
    ),
    official("s a be b g bbc k cg q bg bb bk m bc cc bbbb bbe ce e w c bbb bcc (bex + a)", POST),
  ],
});
