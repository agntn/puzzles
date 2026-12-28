import {
  answer,
  claim,
  compressed,
  funding,
  increase,
  official,
  sweep,
  technique,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/02/25/pep-puzzle/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles4 = puzzle({
  id: "pep-puzzles/4",
  chain: "pepecoin",
  address: "Pjvy5F6vfPBaKXJDrbG6nct1qjpdDLRAww",
  sourceUrl: POST,
  startedAt: "2025-02-25 12:30:00",
  preGenesis: true,
  solvedAt: "2025-02-26 04:28:43",
  solveTime: 57_523,
  prize: 250_000,
  pubkey: compressed("028c9453a39484c73e14cb4693132e25f4856d7809c5f9f1777c5a2912a41ef4c8"),
  transactions: [
    funding(
      "48dacf5a4cf8138f7171d69de73b25a9d4c609867785d2586e661e60bdd84e09",
      "2025-02-25 11:31:05",
      250000,
    ),
    claim(
      "a4245d33b03bf51ca1fe3984a976aeaa78534261af5156569a21279ad0744b01",
      "2025-02-26 04:28:43",
      250000,
    ),
    increase(
      "b1cb9da8a758d20579b6ebe0edef7919061cb64cbdc294b9aad6f736549616c7",
      "2025-02-26 04:41:54",
      0.99808,
    ),
    sweep(
      "caf77cadc4e5117b2db0ec5bbae3a8aae6e3af82ba0af413cf0e264cf441b432",
      "2025-03-02 19:13:35",
      0.99808,
    ),
  ],
  status: Status.Solved,
  techniques: [technique("steganography", SOLUTION)],
  hints: [
    official(
      "It’s incredible what you can find hiding in plain sight. Take this example, from the New York Times on 15 April 1998:",
      POST,
      {
        answer: answer(
          "My variation of the puzzle was to find a paragraph of text that was unintentionally steganographic (or almost was). Fittingly, I found an article from the New York Times. I changed a single word to make the puzzle work, and gave an incorrect date in the flavour text …",
          SOLUTION,
        ),
      },
    ),
    official(
      "Trithemius’s book, volume three of his trilogy, ”Steganographia,” circulated widely in manuscript form for a century before it was published by entrepreneurs in Frankfurt. Upon publication, it was banned by the Roman Catholic Church and attacked by Protestants. Yet it remained a cult classic, and, to this day, the book is pored over by believers in witchcraft and demons for spells to defy spirits. Historians cite it as a prime example of 16th century black magic.",
      POST,
    ),
  ],
});
