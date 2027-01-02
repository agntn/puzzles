import {
  assets,
  claim,
  compressed,
  digest,
  funding,
  increase,
  p2pkh,
  party,
  seed,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const ORBIT = "https://3point5.9vw04.workers.dev/";

/** Puzzle #4 on Orbit. */
export const saturn = puzzle({
  id: "3point5/saturn",
  chain: "bitcoincash",
  address: p2pkh(
    "bitcoincash:qz2x477w57e7z2k7m9jznqfu0mw6cla7uqufyzfa9e",
    "946afbcea7b3e12aded96429813c7eddac7fbee0",
  ),
  sourceUrl: ORBIT,
  startedAt: "2027-01-01 19:00:09",
  status: Status.Solved,
  solvedAt: "2027-01-01 19:13:08",
  solveTime: 779,
  pubkey: compressed("03dc373ca2a1962a98bc549af36ab2514a35b6a4bc89e504be1f8c43c3941dad22"),
  key: seed(
    "donkey awake call garbage outside arrow edit drink chest mind music success",
    "m/44'/145'/0'/0/0",
  ).reproduced(),
  prize: 0.2049674,
  assets: assets({
    puzzle: "saturn/puzzle.png",
    solution: "saturn/reproduction.md",
    sourceUrl: ORBIT,
    digests: [
      digest(
        "saturn/puzzle.png",
        "ad05c33db35b22946b15f752f247faec28e42734d412fbb657ab5b5e58cf731d",
        { bytes: 382224, url: `${ORBIT}puzzle4.png` },
      ),
      digest(
        "saturn/reproduction.md",
        "bb852c4bac4bdf0d959f9b17b06c7bdf52308dcc57580252d276abf59fa61b99",
        { bytes: 1761 },
      ),
    ],
  }),

  /* The second deposit spends the first output back to Saturn. Only the difference is new. */
  transactions: [
    funding(
      "21c12f13d414f7172647102d4a1e50b0ed48a7dc0b4ce9c95d95d7557b4c9fd5",
      "2026-12-31 01:50:51",
      0.005,
    ),
    increase(
      "298e982d06042babfb351cbbfebd0b1692054759cf1a8f576a34202709fa27de",
      "2026-12-31 06:26:06",
      0.1999674,
    ),
    claim(
      "b6f27efef50847f3128b4fc25c8fb857a7da1ae282cfb495665679e46dc64197",
      "2027-01-01 19:13:08",
      0.20496356,
    ),
  ],
  solver: party(undefined, {
    addresses: ["bitcoincash:qqh9y4rzqsuqjsp9ngsttvsqj9uh84l9gv98uap9r7"],
  }),
});
