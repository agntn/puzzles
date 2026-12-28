import {
  assets,
  digest,
  answer,
  claim,
  compressed,
  derivation,
  funding,
  official,
  technique,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/22/pep-puzzle-20/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles20 = puzzle({
  id: "pep-puzzles/20",
  chain: "pepecoin",
  address: "PZ7fpwp5b3kUgTvC7ZwPs6KqtWELiwttAp",
  sourceUrl: POST,
  startedAt: "2025-03-22 03:35:06",
  preGenesis: true,
  solvedAt: "2025-03-31 20:31:50",
  solveTime: 838_604,
  prize: 100_000,
  pubkey: compressed("03d5aa8729c9ca3b416dd6c3db0cddeddde5709a961b736a7610b386d96bcfac9e"),
  transactions: [
    funding(
      "8f50ba802126e274b8e50186629dd1e30e3360075cca2024e26ea19e98daa5a5",
      "2025-03-22 03:26:00",
      100000,
    ),
    claim(
      "3a33aab0f38c38586b7b638d4ea63306c89a3a8841e08177c437b820852d2ac6",
      "2025-03-31 20:31:50",
      100000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    hints: ["deal-1.png", "deal-2.png", "deal-3.png", "deal-4.png"],
    digests: [
      digest("deal-1.png", "fdc8a171df5437dfe96d5b34e5bcead61f6e3b8c16e3113433e088d1c45d8b4d", {
        bytes: 929381,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/deal-1.png",
      }),
      digest("deal-2.png", "8b6c76cd83d85ac5c856423dd0591524554762261831524163efbebb5091138e", {
        bytes: 866088,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/deal-2.png",
      }),
      digest("deal-3.png", "8acc0d60aa0680de682f89a19a185f5d4487fe33088ef27a0ed8c241f6e90a0b", {
        bytes: 1141868,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/deal-3.png",
      }),
      digest("deal-4.png", "6421b6eaf4b4f08dec8b68e29d95c6ca25354ad0830f4457302a399d7d99da54", {
        bytes: 843911,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/deal-4.png",
      }),
    ],
  }),
  key: derivation("m/44'/3434'/0'/0/0"),
  techniques: [technique("hidden-seed-words", POST)],
  hints: [
    official(
      "Felicia Sette (my fren from Sicily) and I love playing with new ways to generate seed phrases.",
      POST,
      {
        answer: answer(
          "If Felicia’s name was translated into English, it provides two seed words related to a card I played during this game of Scopa …",
          SOLUTION,
        ),
      },
    ),
    official(
      "“This could give us the first eight”, Felicia said, after dealing those cards.",
      POST,
    ),
    official("“Here’s two more”, I replied, as a drunk knave came down, capturing two.", POST),
    official("A bird landed on the table. “Another two.” I could tell she was untaxed.", POST),
    official(
      "“My turn again”, I said, as I played her card, supplying two more words and guaranteeing me two points.",
      POST,
    ),
    official("I called out something else as I swept the table.", POST),
    official("“Yes! That works for fifteen”, Felicia exclaimed, “Che fortuna!”", POST),
  ],
});
