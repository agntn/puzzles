import {
  PartyKind,
  answer,
  claim,
  compressed,
  fact,
  funding,
  hex,
  increase,
  official,
  party,
  profile,
  pubkeyReveal,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/02/23/pep-puzzle-1/";
const SOLUTIONS = "https://peppuzzles.com/solutions/";
const SOLUTION =
  "https://www.reddit.com/r/pepecoin/comments/1iw94ma/pepecoin_puzzle_solve_it_to_unlock_%E1%B5%BD1000000/mgqejaz/";

export const pepPuzzles1 = puzzle({
  id: "pep-puzzles/1",
  chain: "pepecoin",
  address: "PkoCnZd1YoHFuU1vF9UJBk6hQx1aCowNiF",
  sourceUrl: POST,
  startedAt: "2025-02-23 00:01:00",
  solvedAt: "2025-03-05 20:10:19",
  solveTime: 936_559,
  prize: 1_000_000,
  pubkey: compressed("02b97d413c7d9fa68373bb257913ec62b54d487ca62fe80e9682defc7925c84683"),
  transactions: [
    funding(
      "50dfcfbb1cf4d374fa106c6fb4cb714daead5c42c2ab6aa2433ff3ad0241a19f",
      "2025-02-23 11:37:22",
      5,
    ),
    pubkeyReveal(
      "98e3645348d7bdfc488de8be6ec0c1296d141e23b87b4b912ce453f653ec628d",
      "2025-02-23 11:42:33",
      5,
    ),
    increase(
      "695e30dab17973893fcfb55fd717662cce26f311fae4e9b2f5c38f2181c46f00",
      "2025-02-23 11:56:49",
      1000000,
    ),
    increase(
      "c5abe431e16dddeb87f602280f8548256276f66af476e5e696d4a4203b6867c0",
      "2025-02-25 23:22:08",
      1,
    ),
    claim(
      "590595408b27e35a714238e168b497b49e36c512f39b63f1659f33eb14bfd543",
      "2025-03-05 20:10:19",
      1000000,
    ),
  ],
  status: Status.Solved,
  key: hex("085aed5a365a0808ff0cf7007d0036ffa2ff360c0c0036afa208a236a27d000c").derived(),
  solver: party("Due_Bug2274", {
    key: "due-bug2274",
    about:
      "Spotted the greenback connection between a dollar bill and two animals in PEP Puzzle 1.",
    kind: PartyKind.Person,
    profiles: [profile("reddit", "https://www.reddit.com/user/Due_Bug2274/")],
    facts: [
      fact(
        "Recognized the dollar bill as a greenback and used the same word to read the grid colors.",
        SOLUTION,
        { date: "2025-03-08" },
      ),
    ],
  }),
  hints: [
    official(
      "The private key for the Pepecoin prize wallet containing Ᵽ1,000,000 is encoded in the two grids below.",
      POST,
      {
        answer: answer(
          "So taking the green values of the hex colours for the joined animals (GREENbacks), and reversing that string (greenBACKs) ….",
          SOLUTIONS,
        ),
      },
    ),
    official("I’m a frog. I’m joined by:", POST, {
      answer: answer("hylarana erythraea", SOLUTION, { date: "2025-03-08" }),
    }),
    official("Don’t get stung.*", POST, {
      answer: answer("Greenback sting aree", SOLUTION, { date: "2025-03-08" }),
    }),
    official(
      "*Download Pepecoin Core. You’ll need it to keep your Pepecoin safe, and to claim your prize wif the private key!",
      POST,
    ),
  ],
});
