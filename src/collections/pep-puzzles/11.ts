import {
  assets,
  digest,
  PartyKind,
  answer,
  claim,
  compressed,
  fact,
  funding,
  increase,
  official,
  party,
  profile,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/04/pep-puzzle-11/";
const SOLUTION =
  "https://www.reddit.com/r/pepecoin/comments/1vuinfp/%E1%B5%BDep_puzzles_9_and_11_by_deminimis0_solved/";

export const pepPuzzles11 = puzzle({
  id: "pep-puzzles/11",
  chain: "pepecoin",
  address: "Pu5spyDwNEQxmWLkUHv779AWNkpMdQ29SZ",
  sourceUrl: POST,
  startedAt: "2025-03-04 12:41:01",
  preGenesis: true,
  solvedAt: "2026-08-18 20:14:20",
  solveTime: 45_991_999,
  prize: 50_000,
  pubkey: compressed("03262517f597dce849e7d62f2e8048b543c599ef88e4c3789a9cfd7f1b9ab8bd5f"),
  transactions: [
    funding(
      "d356495659cbe97ef2220e06d7a05dbf1a58f51af658a405f6189ed65575b514",
      "2025-03-04 12:39:47",
      50000,
    ),
    increase(
      "1650fa8a0e48f27c5ca52b80b69c6d5edb3198023be2f001a5d69a5399f49f63",
      "2025-03-04 20:06:26",
      9.98512,
    ),
    claim(
      "240bb0fc3650f31e2b5ac4d3865248f9f91a57e4c46e3981d15d3f3b6f871e42",
      "2026-08-18 20:14:20",
      50009.98512,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    puzzle: "peppuzzle11-final.png",
    sourceUrl: "https://peppuzzles.com/wp-content/uploads/2025/03/peppuzzle11-final.png",
    digests: [
      digest(
        "peppuzzle11-final.png",
        "eb5c6a01f989d2dd79f582be05387f7d13e027c29f58ed10309ebab1bab7d5ae",
        {
          bytes: 286023,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/peppuzzle11-final.png",
        },
      ),
    ],
  }),
  solver: party("kevler0x", {
    key: "kevler0x",
    kind: PartyKind.Person,
    profiles: [profile("reddit", "https://www.reddit.com/user/kevler0x/")],
    facts: [
      fact(
        "Solved PEP Puzzle 11 by following compass directions from the large f on the grid.",
        SOLUTION,
        { date: "2026-08-21" },
      ),
    ],
  }),
  hints: [
    official(
      "The g’s are a feature, not a bug. This puzzle will let you know if you’ve gone wrong before you end up going too far …",
      POST,
      {
        answer: answer('the "g" are markers that you have landed on the wrong field', SOLUTION, {
          date: "2026-08-21",
        }),
      },
    ),
    official(
      "abs > awkwardly > acorn > abet > bs > babylon > cask > babble > backward____ > digs > caldron > cablegram > _arls > fps > callow > dinghy > gaols > damaged > hs > dowry > eardrop > _conomic > _bbw > feral > fn > igloos > flatworm > jus > gagman > galore > kicks > gaw > howl > ls > iwi > handicraft > mascara > inapt > halved > ice > _ails > jawbox > journo > oars > jeopardize > kiln > pacifist > kuwaiti > lanky > quacks > manx > kebab > rps > lawful > mwah > national > larger > mage > _arrow > _ear > sack > ode > outlaw > ?",
      POST,
      {
        answer: answer(
          'You start from the big "f". Each word contains a letter like "n", "e", "s", "w" so north east south west and the amount  of letters gives you the number fields you must go in each direction. Each field you visit gives you one character for the private key (64 total of course).',
          SOLUTION,
          { date: "2026-08-21" },
        ),
      },
    ),
  ],
});
