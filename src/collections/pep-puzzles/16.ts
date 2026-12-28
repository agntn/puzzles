import { assets, digest, answer, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/09/pep-puzzle-16/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles16 = puzzle({
  id: "pep-puzzles/16",
  chain: "pepecoin",
  address: "PiQ2tj4zy3cX3E9PzG9JaBPWAXidqaazmN",
  sourceUrl: POST,
  startedAt: "2025-03-09 11:44:39",
  preGenesis: true,
  solvedAt: "2025-03-19 13:40:20",
  solveTime: 870_941,
  prize: 100_000,
  pubkey: compressed("03fdcf4d051b1dce6d223733a2c8aac45732ba3e5ece54a3e167f639fdbfad2834"),
  transactions: [
    funding(
      "a33da5ccb63b44835a499485c43800d221b0ac0cc83c92ff51bfea13c8a42a5b",
      "2025-03-09 11:42:25",
      100000,
    ),
    claim(
      "6cb679346e472f5b4e50a2f4b4f43f44e0650eef560b02dab0934a7faffe3088",
      "2025-03-19 13:40:20",
      100000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    puzzle: "my-favourite-webcomics-2.png",
    sourceUrl: "https://peppuzzles.com/wp-content/uploads/2025/03/my-favourite-webcomics-2.png",
    digests: [
      digest(
        "my-favourite-webcomics-2.png",
        "f88b0aeaf9ee6e6d682f4a41ec9ba16ec30109a4c24ec0af948e951e9d5659ad",
        {
          bytes: 306281,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/my-favourite-webcomics-2.png",
        },
      ),
    ],
  }),
  hints: [
    official(
      "Francis B., a confessedly poor player, has been fretting about their lines. (They dare not mention the play’s name.) Last week I found them reading back over this … what could it be signifying? Nothing?",
      POST,
      {
        answer: answer(
          "Solvers would have noticed the xkcd hints. The number for each comic is relevant. Solvers may have also noticed that Francis B., a con‘s cipher can be applied to the lettering “My Favourite Webcomics” to derive a hint also given by the first letters of each sentence of the text.",
          SOLUTION,
        ),
      },
    ),
  ],
});
