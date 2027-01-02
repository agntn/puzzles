import {
  answer,
  assets,
  claim,
  community,
  compressed,
  digest,
  funding,
  p2pkh,
  party,
  seed,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const ORBIT = "https://3point5.9vw04.workers.dev/";

/** Puzzle #3 on Orbit. */
export const mars = puzzle({
  id: "3point5/mars",
  chain: "bitcoincash",
  address: p2pkh(
    "bitcoincash:qzeep93j5pdsk93hsyw4pysayyk87hpwf5drnl7p2h",
    "b3909632a05b0b1637811d50921d212c7f5c2e4d",
  ),
  sourceUrl: ORBIT,
  startedAt: "2027-01-01 19:00:09",
  status: Status.Solved,
  solvedAt: "2027-01-01 19:13:08",
  solveTime: 779,
  pubkey: compressed("0214c9f624cfe277ed9c9b9174b47b96afe0d186f6060037d2844d124214a41409"),
  /* The posted phrase has eleven words. The reply under it adds the twelfth, civil. */
  key: seed(
    "joy provide name trick panda priority clinic civil chicken between bronze pupil",
    "m/44'/145'/0'/0/0",
  ),
  prize: 0.1,
  assets: assets({
    puzzle: "mars/puzzle.txt",
    sourceUrl: ORBIT,
    digests: [
      digest(
        "mars/puzzle.txt",
        "0e23c99eaa4f338a8ce4f4249e6e48d737332db292690067a94e04f1e7d722c7",
        { bytes: 3389, url: ORBIT },
      ),
    ],
  }),
  hints: [
    community(
      "@GemfinderOfX Mars phrase: joy provide name trick panda priority clinic chicken between bronze pupil",
      "https://x.com/ctrl_OVERR1DE/status/2139172099260326235",
      {
        date: "2027-01-02",
        answer: answer(
          "@GemfinderOfX *civil in btw clinic and chicken",
          "https://x.com/ctrl_OVERR1DE/status/2139181503410053285",
          { date: "2027-01-02" },
        ),
      },
    ),
  ],

  transactions: [
    funding(
      "e37b94edf2c6aa6b87ca56cbf471e094fec1b559b96a2b24457814cc098e3bbd",
      "2026-12-31 02:33:33",
      0.1,
    ),
    claim(
      "878df959cbb720fe78560b9ac53556864b3ac8a1ae5e2acca905af6a2ec52569",
      "2027-01-01 19:13:08",
      0.09999616,
    ),
  ],
  solver: party(undefined, {
    addresses: ["bitcoincash:qqh9y4rzqsuqjsp9ngsttvsqj9uh84l9gv98uap9r7"],
  }),
});
