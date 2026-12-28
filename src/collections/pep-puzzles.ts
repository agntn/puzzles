import { NamedCollection } from "../core/collection.ts";
import { fact, official, party, PartyKind, profile } from "../core/parts.ts";
import { pepPuzzles1 } from "./pep-puzzles/1.ts";
import { pepPuzzles2 } from "./pep-puzzles/2.ts";
import { pepPuzzles3 } from "./pep-puzzles/3.ts";
import { pepPuzzles4 } from "./pep-puzzles/4.ts";
import { pepPuzzles5 } from "./pep-puzzles/5.ts";
import { pepPuzzles6Wallet1 } from "./pep-puzzles/6-1.ts";
import { pepPuzzles6Wallet2 } from "./pep-puzzles/6-2.ts";
import { pepPuzzles6Wallet3 } from "./pep-puzzles/6-3.ts";
import { pepPuzzles6Wallet4 } from "./pep-puzzles/6-4.ts";
import { pepPuzzles7 } from "./pep-puzzles/7.ts";
import { pepPuzzles8 } from "./pep-puzzles/8.ts";
import { pepPuzzles9 } from "./pep-puzzles/9.ts";
import { pepPuzzles10 } from "./pep-puzzles/10.ts";
import { pepPuzzles11 } from "./pep-puzzles/11.ts";
import { pepPuzzles12 } from "./pep-puzzles/12.ts";
import { pepPuzzles13 } from "./pep-puzzles/13.ts";
import { pepPuzzles14 } from "./pep-puzzles/14.ts";
import { pepPuzzles15 } from "./pep-puzzles/15.ts";
import { pepPuzzles16 } from "./pep-puzzles/16.ts";
import { pepPuzzles17 } from "./pep-puzzles/17.ts";
import { pepPuzzles18 } from "./pep-puzzles/18.ts";
import { pepPuzzles19 } from "./pep-puzzles/19.ts";
import { pepPuzzles20 } from "./pep-puzzles/20.ts";
import { pepPuzzles21 } from "./pep-puzzles/21.ts";

const RULES = "https://peppuzzles.com/about/";

export class PepPuzzlesCollection extends NamedCollection {
  static readonly key = "pep-puzzles";
  static readonly author = party("deminimis0", {
    key: "deminimis0",
    kind: PartyKind.Person,
    about:
      "Made PEP Puzzles for the Pepecoin community. One picture paid out four separate prizes.",
    addresses: ["Pn1SffSUJvxDHRrQRajHmkbEWE7SfxWuhz"],
    profiles: [
      profile("website", "https://peppuzzles.com/"),
      profile("reddit", "https://www.reddit.com/user/deminimis0/"),
      profile("twitter", "https://x.com/deminimis0"),
    ],
    facts: [
      fact("Funded the puzzles personally except where the puzzle page credits a donor.", RULES),
      fact(
        "Put four different solutions in the same picture, each worth 25,000 PEP.",
        "https://peppuzzles.com/2025/03/01/pep-puzzle-6/",
        { date: "2025-03-01" },
      ),
      fact(
        "Announced that the last puzzle had been solved.",
        "https://peppuzzles.com/2026/12/05/the-final-note-for-pep-puzzles/",
        { date: "2026-12-05" },
      ),
    ],
  });

  static readonly puzzles = [
    pepPuzzles1,
    pepPuzzles2,
    pepPuzzles3,
    pepPuzzles4,
    pepPuzzles5,
    pepPuzzles6Wallet1,
    pepPuzzles6Wallet2,
    pepPuzzles6Wallet3,
    pepPuzzles6Wallet4,
    pepPuzzles7,
    pepPuzzles8,
    pepPuzzles9,
    pepPuzzles10,
    pepPuzzles11,
    pepPuzzles12,
    pepPuzzles13,
    pepPuzzles14,
    pepPuzzles15,
    pepPuzzles16,
    pepPuzzles17,
    pepPuzzles18,
    pepPuzzles19,
    pepPuzzles20,
    pepPuzzles21,
  ];

  static readonly hints = [
    official(
      "Where the answer is a 52-character WIF private key, prizes can be claimed using Pepecoin Core‘s “Import Private Key” function.",
      RULES,
    ),
    official(
      "Where the answer is a 64-character hex private key, it can be converted to a WIF private key.",
      RULES,
    ),
    official(
      "Where the answer is a seed phrase, prizes can be claimed using mobile versions of Coinomi wallet, which (unlike Komodo Wallet) correctly uses Pepecoin’s derivation path.",
      RULES,
    ),
    official(
      "Using “m/44’/3434’/0’/0/0” as the derivation path will generate a hex private key from a seed phrase.",
      RULES,
    ),
  ];

  constructor() {
    super(PepPuzzlesCollection.key, PepPuzzlesCollection.author, {
      puzzles: PepPuzzlesCollection.puzzles,
      hints: PepPuzzlesCollection.hints,
    });
  }
}

export const pepPuzzles = new PepPuzzlesCollection();
