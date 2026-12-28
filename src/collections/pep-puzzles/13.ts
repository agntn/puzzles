import {
  answer,
  claim,
  compressed,
  derivation,
  funding,
  official,
  technique,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/06/%f0%9f%a7%a9-%e1%b5%bdep-puzzle-13-50000-pep/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles13 = puzzle({
  id: "pep-puzzles/13",
  chain: "pepecoin",
  address: "PobYPNHiq8feWB3gZiSnfr976J7hTvDySj",
  sourceUrl: POST,
  startedAt: "2025-03-06 12:53:47",
  preGenesis: true,
  solvedAt: "2025-03-06 23:56:17",
  solveTime: 39_750,
  prize: 50_000,
  pubkey: compressed("03a0b142eb4ceb9491b7b92624dc0a739d42703825bf4066da797f962316a8df91"),
  transactions: [
    funding(
      "affddef04869e3bd000ddd918cafe95dcfb75b9aaf4aa6b598c8bd60f379cf61",
      "2025-03-06 12:33:52",
      50000,
    ),
    claim(
      "3a9d51363cbbefd90bd868f94670904173fa22c3880454e930c83587d0e71973",
      "2025-03-06 23:56:17",
      50000,
    ),
  ],
  status: Status.Solved,
  key: derivation("m/44'/3434'/0'/0/0"),
  techniques: [technique("hidden-seed-words", POST)],
  hints: [
    official("Many words in the BIP 39 wordlist are a subset of others.", POST),
    official(
      "I picked some to use as my seed phrase. I wrote it down in order, then added more so it’s obscure.",
      POST,
    ),
    official(
      "All my words have something in common, yet none of them overlap. Each is only used once, but some appear more than that!",
      POST,
      {
        answer: answer(
          "The commonality between all the words in my seed phrase is that they are only three letters long.",
          SOLUTION,
        ),
      },
    ),
    official("business – industry – office – service – network – company (take 6 of 8)", POST),
    official("offer – price – bargain – demand (take 2 of 4)", POST),
    official("category – notice – describe – label (take 3 of 4)", POST),
    official("gown – garment – mask – skirt (take 4 of 4)", POST),
    official("artist – gallery – museum – artwork – canvas (take 5 of 6)", POST),
    official("coffee – mango – turkey – juice –  wine – candy – honey (take 4 of 8)", POST),
  ],
});
