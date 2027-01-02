import { NamedCollection } from "../core/collection.ts";
import { official } from "../core/parts.ts";
import { earth } from "./3point5/earth.ts";
import { mars } from "./3point5/mars.ts";
import { mercury } from "./3point5/mercury.ts";
import { neptune } from "./3point5/neptune.ts";
import { saturn } from "./3point5/saturn.ts";
import { NineVw04Collection } from "./9vw04.ts";

/** The five Bitcoin Cash puzzles on Orbit, in the order Gem Finder numbered them. */
export class ThreePointFiveCollection extends NamedCollection {
  static readonly key = "3point5";
  static readonly author = NineVw04Collection.author;
  static readonly puzzles = [mercury, earth, mars, saturn, neptune];

  constructor() {
    super(ThreePointFiveCollection.key, ThreePointFiveCollection.author, {
      puzzles: ThreePointFiveCollection.puzzles,
      hints: [
        official(
          "They are 12 seed words",
          "https://x.com/GemfinderOfX/status/2139063726028497004",
          {
            date: "2027-01-01",
          },
        ),
      ],
    });
  }
}

/** Canonical collection instance. */
export const threePointFive = new ThreePointFiveCollection();
