import { funding, increase, official, p2pkh } from "../../core/parts.ts";
import { puzzle } from "../../core/puzzle.ts";

const ORBIT = "https://3point5.9vw04.workers.dev/";

/** Puzzle #5 on Orbit. */
export const neptune = puzzle({
  id: "3point5/neptune",
  chain: "bitcoincash",
  address: p2pkh(
    "bitcoincash:qz7a5jfgwh53crnyz9pgjqjg2e2erpuh45vywk87tt",
    "bdda492875e91c0e6411428902485655918797ad",
  ),
  sourceUrl: ORBIT,
  startedAt: "2027-01-01 19:00:09",
  prize: 3.55,
  hints: [official("Listen", ORBIT)],

  transactions: [
    funding(
      "9bfe87d16381f245735ca71525e7493080509a205653040ea56f9e1eaa541a4d",
      "2026-12-28 15:13:50",
      1.00085779,
    ),
    increase(
      "d0d3d44c63d4f1becff29e263f41e34be8202b6ac94732807c4f80ef59a02f38",
      "2026-12-29 04:03:08",
      0.01,
    ),
    increase(
      "840e2ce21327bc305f53b022b036f5bc8ce9bdb41d1f60f1106c7630cd5ddbab",
      "2026-12-29 04:03:49",
      1.9823235,
    ),
    increase(
      "8c585553c8d40c69eadd204aff82ec880960865536f278e4d29e8f8dd3dff569",
      "2027-01-01 19:51:48",
      0.34393353,
    ),
    increase(
      "b04618380aa2d309fcae18304edee45240541ac52398d07f8caed360b1aae3ff",
      "2027-01-01 22:54:39",
      0.21288518,
    ),
  ],
});
