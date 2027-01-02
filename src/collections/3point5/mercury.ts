import { assets, claim, compressed, digest, funding, p2pkh, party } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const ORBIT = "https://3point5.9vw04.workers.dev/";

/** Puzzle #1 on Orbit. */
export const mercury = puzzle({
  id: "3point5/mercury",
  chain: "bitcoincash",
  address: p2pkh(
    "bitcoincash:qqkr4g9xyvdexas6wmsx6xt9j330zwe0tc8c4y79fy",
    "2c3aa0a6231b93761a76e06d19659462f13b2f5e",
  ),
  sourceUrl: ORBIT,
  startedAt: "2027-01-01 19:00:09",
  status: Status.Claimed,
  solvedAt: "2027-01-01 19:51:48",
  solveTime: 3099,
  pubkey: compressed("037f28158a1b4254f5e3739b2fb3b029214c8733672a95d78714b04ea3e6d21a42"),
  prize: 0.10203409,
  assets: assets({
    puzzle: "mercury/puzzle.jpg",
    hints: ["mercury/puzzle.txt"],
    sourceUrl: ORBIT,
    digests: [
      digest(
        "mercury/puzzle.jpg",
        "1934b119de2c1be3add0155905fa6a782974bae472342c1919ddf461fbf8e65a",
        { bytes: 32134, url: `${ORBIT}puzzle1.jpg` },
      ),
      digest(
        "mercury/puzzle.txt",
        "17883b49ddbed7f31a228152099a97726bdf1d690e7250c2878e4f09c347660c",
        { bytes: 373, url: ORBIT },
      ),
    ],
  }),

  transactions: [
    funding(
      "76324d41a9ac9adbef5f02d67199a6e43731b8dd12d6cd01e81069b63e7f5ebc",
      "2026-12-26 23:05:04",
      0.10203409,
    ),
    claim(
      "186d2c6bd4523a5ac0afbfcecd0b01e6e67241d5d758e890d22c712cdf479ded",
      "2027-01-01 19:51:48",
      0.10201559,
    ),
  ],
  solver: party(undefined, {
    addresses: ["bitcoincash:qzjhxygsyvjtt5llwh9xxahh94rn2kmdm5l722qjvw"],
  }),
});
