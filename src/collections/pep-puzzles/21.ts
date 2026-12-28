import {
  assets,
  digest,
  claim,
  compressed,
  derivation,
  funding,
  official,
  technique,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles21 = puzzle({
  id: "pep-puzzles/21",
  chain: "pepecoin",
  address: "PnprtcKGLp86H4WKNBdEUabeBxyD3m8bBt",
  sourceUrl: "https://peppuzzles.com/2025/03/23/pep-puzzle-21/",
  startedAt: "2025-03-23 23:02:23",
  preGenesis: true,
  solvedAt: "2025-03-26 01:14:58",
  solveTime: 180_755,
  prize: 50_000,
  pubkey: compressed("021038dc5b37dd64e4805cfe8d6cba43176f66669a31eab4278e39e1bf57c5dbb0"),
  transactions: [
    funding(
      "0c94bf8fd109159a8e1ee72d418fe01fbfcf329a406270446c1077bb4d7c9ce1",
      "2025-03-23 22:59:38",
      50000,
    ),
    claim(
      "fca90bf9c20c473f64b919b0262b9173b7eea25d24287c5051cc91f91efa9b2b",
      "2025-03-26 01:14:58",
      50000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    hints: [
      "pic-l-1.png",
      "pic-y-1.png",
      "pic-f-1.png",
      "pic-d-1.png",
      "pic-x-1.png",
      "pic-w-1.png",
      "pic-o-1.png",
      "pic-t-1.png",
    ],
    digests: [
      digest("pic-l-1.png", "d797a11dc54de3a0b43c493ed21bd9e856b29b63583bfb551fed55b822951565", {
        bytes: 198901,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-l-1.png",
      }),
      digest("pic-y-1.png", "dc532f41d843244beae84447ad10900a8f6439f3929ba2c7e043a1af7041f95d", {
        bytes: 192785,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-y-1.png",
      }),
      digest("pic-f-1.png", "6965dff8aece1d81b9c78c9e374fb4e8afb0c49b6f343668e0bb02222429fda9", {
        bytes: 158288,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-f-1.png",
      }),
      digest("pic-d-1.png", "dcb697accada33019d1974a94ae93dac11303d794a0a5d2d591d755624ae24bc", {
        bytes: 193854,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-d-1.png",
      }),
      digest("pic-x-1.png", "24a14d16a6a0b7f119dedd45dc4c6fcb23ed19c5debf764ea5c8ede95f5a16df", {
        bytes: 226213,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-x-1.png",
      }),
      digest("pic-w-1.png", "36c643877a2ca7751819df197ffe33ee9d0c038ef2d873dec0da90097c77f3a4", {
        bytes: 150474,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-w-1.png",
      }),
      digest("pic-o-1.png", "1d3cb73f5dea5115279e502f872646bcafceb184427dc99de3f041c5efa9ee31", {
        bytes: 172033,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-o-1.png",
      }),
      digest("pic-t-1.png", "334201b486b752a6729b47b16d0941ba5d7f4e66953370798217ffb6fef261ab", {
        bytes: 204856,
        url: "https://peppuzzles.com/wp-content/uploads/2025/03/pic-t-1.png",
      }),
    ],
  }),
  key: derivation("m/44'/3434'/0'/0/0"),
  techniques: [technique("hidden-seed-words", SOLUTION)],
  hints: [
    official(
      "Solvers will notice some of the words in the captions are bold. They may be useful, along with various things depicted in the puzzle. The seed phrase for the prize wallet can be constructed by creating a chain of words.",
      SOLUTION,
    ),
  ],
});
