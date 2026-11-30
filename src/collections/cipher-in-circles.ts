import { SingletonCollection } from "../core/collection.ts";
import {
  answer,
  claim,
  fact,
  funding,
  official,
  seed,
  party,
  profile,
  technique,
  uncompressed,
  PartyKind,
} from "../core/parts.ts";
import { puzzle, Status } from "../core/puzzle.ts";
import { DogesGambitCollection } from "./doges-gambit.ts";

const VIDEO = "https://www.youtube.com/watch?v=ippogRwOL58";
const SOLUTION = "https://echo.ls/cipher-in-circles/";

export const cipherInCircles = puzzle({
  id: "cipher-in-circles",
  chain: "ethereum",
  address: "0x98EaBa52eF74a9c52CC2B34cD96d7FA19537eC6E",
  sourceUrl: VIDEO,
  startedAt: "2021-09-25 14:58:42",
  preGenesis: true,
  status: Status.Solved,
  prize: 0.02,
  pubkey: uncompressed(
    "04282735776a99c1120d27b78cfc3e0df128c400442be19bbf247e93582424c4afef4f4f36f6d0b52c986c0e5e9f1f1d512594c341864c8dec0b875cc74faecbb1",
  ),
  key: seed(
    "sponsor subject step review kind team ugly master viable observe parade disagree",
    "m/44'/60'/0'/0/0",
  ),
  solvedAt: "2026-09-13 04:51:23",
  solveTime: 156693161,
  solver: party("echo.ls", {
    key: "echo-ls",
    kind: PartyKind.Person,
    profiles: [profile("website", "https://echo.ls/")],
    facts: [
      fact("Published the Braille solution and showed how it recovers the prize wallet.", SOLUTION),
    ],
  }),
  techniques: [technique("hidden-seed-words", SOLUTION)],
  hints: [
    official("A cipher is involved in the solution", VIDEO, undefined, {
      date: "2021-09-25",
      answer: answer(
        "The middle ring picks the raised dot colour in each state. Read the six surrounding circles as Braille, then cycle through the letter strips in outer, middle, inner, middle order to get twelve BIP39 words.",
        SOLUTION,
      ),
    }),
  ],
  transactions: [
    funding(
      "0xe5a180447acfda5dbcc212fc37b062382d2d63dc8d17445b463f6633b23e2efe",
      "2021-09-25 14:37:12",
      0.02,
    ),
    claim(
      "0xe5a42b439b382429b225b67d64304248188f8ece2fbeb70699f8bb807d09cd5d",
      "2026-09-13 04:51:23",
      0.019999009579528507,
    ),
  ],
});

export class CipherInCirclesCollection extends SingletonCollection {
  static readonly key = "cipher-in-circles";
  static readonly author = DogesGambitCollection.author;
  static readonly puzzles = [cipherInCircles];

  constructor() {
    super(
      CipherInCirclesCollection.key,
      CipherInCirclesCollection.author,
      CipherInCirclesCollection.puzzles,
    );
  }
}

export const cipherInCirclesCollection = new CipherInCirclesCollection();
