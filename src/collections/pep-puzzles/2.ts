import {
  PartyKind,
  answer,
  claim,
  community,
  compressed,
  decrease,
  fact,
  funding,
  increase,
  official,
  party,
  profile,
  pubkeyReveal,
  sweep,
  technique,
  wif,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/02/24/pep-puzzle-2/";
const SOLUTION =
  "https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/";

export const pepPuzzles2 = puzzle({
  id: "pep-puzzles/2",
  chain: "pepecoin",
  address: "PusP4kkiLkZHH156zSxvuyGB5mMA8Ei4k2",
  sourceUrl: POST,
  startedAt: "2025-02-24 00:16:00",
  solvedAt: "2025-02-24 12:09:36",
  solveTime: 42_816,
  prize: 250_000,
  pubkey: compressed("024a74f70633f68d5e1bc3911150777549d633c48268b7892990626db700cd8e05"),
  transactions: [
    funding(
      "6f22c50d1715f2a40b690a627fcae32df1d215b9977bbae72e2fc05110e76b47",
      "2025-02-24 00:19:14",
      1,
    ),
    pubkeyReveal(
      "6a5b0a3f98c203644966f8e7e3fd658517a1ae2594025e63f2f4d141201904fc",
      "2025-02-24 00:28:00",
      0.5,
    ),
    increase(
      "7e7820b85ef4cfe5f0194e431a4d0f1022fedbaf06906cf65dd0a9b2031f3dd9",
      "2025-02-24 00:31:47",
      249999.5,
    ),
    increase(
      "9fc12f8305d97c27a23132e854e8ccd9606465352daefb4eff8e80ea6ebc5274",
      "2025-02-24 11:40:00",
      3,
    ),
    decrease(
      "be083088ce535d1ff1ca985900fe7b4975ab6a40451ec9b773c09af19dbd7487",
      "2025-02-24 12:03:41",
      3,
    ),
    claim(
      "484c43a42f753f2e392b0988abe596e05588d89d1503a336b965fef2bcd3cdb0",
      "2025-02-24 12:09:36",
      250000,
    ),
    increase(
      "60850091ba3678e3c304bde5f6d3f23c2a7b367f2b8e488201ef8fca7ffdc836",
      "2025-02-25 23:23:57",
      1,
    ),
    sweep(
      "5a45b9f2554945dfbf0108286098c26506e6502b730cd2a14f2081d4b40ebb68",
      "2025-02-26 00:30:18",
      1,
    ),
  ],
  status: Status.Solved,
  key: wif("QWUhBLLKFvX5Z1dBARUoANBkLQ93T1TcJDqZm8TgKqzHGy2nhKu3"),
  solver: party("AggressiveRip2915", {
    key: "aggressive-rip2915",
    about: "Published the solution to PEP Puzzle 2 on the day it opened.",
    kind: PartyKind.Person,
    profiles: [profile("reddit", "https://www.reddit.com/user/AggressiveRip2915/")],
    facts: [
      fact("Published the four cipher layers and the WIF for PEP Puzzle 2.", SOLUTION, {
        date: "2025-02-24",
      }),
    ],
  }),
  techniques: [technique("morse", SOLUTION), technique("caesar", SOLUTION)],
  hints: [
    official(
      "I’ve been fiddling with Morse Code since the Apr-May 1960 edition of ACA’s The Cryptogram. Perseverance is the key.",
      POST,
      {
        answer: answer("The type of encryption - Fractionated Morse", SOLUTION, {
          date: "2025-02-24",
        }),
      },
    ),
    community(
      "Hint: This one is a bit tricky, try to see if you can recognize any legible text from the output of the first step (it is not in English).",
      SOLUTION,
      {
        answer: answer(
          "This hints to the fact that this ciphertext is encoded using a Caesar Cipher where the letters were shifted by 15 places from its original value.",
          SOLUTION,
          { date: "2025-02-24" },
        ),
      },
    ),
    community(
      "Hint: The decryption key is in plaintext in the output from the previous step.",
      SOLUTION,
      {
        answer: answer(
          "The key to decrypt this next layer is PEPSONFIRE but what is the encryption?",
          SOLUTION,
          { date: "2025-02-24" },
        ),
      },
    ),
    community(
      "Hint: The decryption key is once again written in plaintext from the output from last step.",
      SOLUTION,
      {
        answer: answer(
          "The first sentence from the output contains the hint to the key and cipher used: THEKEYTOFAIRPLAYISPROOFOFWORK",
          SOLUTION,
          { date: "2025-02-24" },
        ),
      },
    ),
    community(
      "Hint: The output the last step is entirely in plaintext. One portion is the instructions, the other is the private key.",
      SOLUTION,
      {
        answer: answer(
          "The rest of the message spells out a series of hexadecimal numbers which need to be converted to ASCII format before revealing the final private key.",
          SOLUTION,
          { date: "2025-02-24" },
        ),
      },
    ),
  ],
});
