import { SingletonCollection } from "../core/collection.ts";
import {
  assets,
  confirmation,
  derivation,
  digest,
  fact,
  funding,
  increase,
  official,
  party,
  profile,
} from "../core/parts.ts";
import { puzzle } from "../core/puzzle.ts";

const PAGE = "https://bitcoinpuzzles.io/pt/puzzles/139";
const IMAGE =
  "https://falling-dream-4791.fly.storage.tigris.dev/puzzles/ca168e8f-9153-4ed6-8f0a-8291dcfbc44d.png";

const challenge = puzzle({
  id: "oobit",
  chain: "bitcoin",
  address: "1KKtnqLdK17ndRRwF8zaKZH6FSkSmTN6fk",
  sourceUrl: PAGE,
  startedAt: "2026-06-02 09:56:55",
  prize: 0.01545,
  key: derivation("m/44'/0'/0'/0/0"),
  hints: [
    official("Desafio Oobit [1]+3", `${PAGE}/tab/detalhes`, {
      confirmation: confirmation(
        `https://web.archive.org/web/20260811080029/${PAGE}`,
        "The August capture preserves the same opening line in the page description.",
      ),
    }),
  ],
  transactions: [
    funding(
      "708dfe4c0f90acd7c39228d69b9c80439db0761f93c91f8df47deb6f82a4f585",
      "2026-07-12 08:26:51",
      0.0003,
    ),
    increase(
      "c373be90773b3c4272d9ff0f244e4970f1e8f4b2d5168633b9837e1cc32aae29",
      "2026-07-13 07:53:33",
      0.01515,
    ),
  ],
  assets: assets({
    puzzle: "puzzle.png",
    sourceUrl: IMAGE,
    digests: [
      digest("puzzle.png", "ee28042c3f398ba4b09380f40c3d5b4f6460a8eb0466b15a1f79c1e2b6e2bb10", {
        bytes: 8157593,
        url: IMAGE,
      }),
    ],
  }),
});

export class OobitCollection extends SingletonCollection {
  static readonly key = "oobit";
  static readonly author = party("Mestre Caçatal", {
    key: "mestre-cacatal",
    about: "The BitcoinPuzzles.io account behind the Oobit Challenge.",
    profiles: [profile("website", "https://bitcoinpuzzles.io/pt/users/mestre-cacatal")],
    facts: [
      fact("Posted the twelve-word Oobit challenge.", PAGE, { date: "2026-06-02" }),
      fact("Published the wallet path alongside the prize in satoshis.", `${PAGE}/tab/detalhes`),
    ],
  });
  static readonly puzzles = [challenge];

  constructor() {
    super(OobitCollection.key, OobitCollection.author, { puzzles: OobitCollection.puzzles });
  }
}

export const oobit = new OobitCollection();
