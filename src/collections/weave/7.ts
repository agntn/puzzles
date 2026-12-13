import { puzzle, Status } from "../../core/puzzle.ts";
import { assets, claim, digest, funding, official, uncompressed } from "../../core/parts.ts";

const PAGE = "https://arweave.net/I9b6im2OKIZh44eMEquRvsISkfl189esaoDSLOO0G9Y";
const PUBLISHED = "2019-06-14 10:15:43";

/** Puzzle `weave/7`. */
export const weave7 = puzzle({
  id: "weave/7",
  chain: "ethereum",
  address: "0x13f968d3bb996f39838ade86109b8150ba890d7e",
  sourceUrl: PAGE,
  startedAt: "2019-06-10 16:40:22",
  status: Status.Claimed,
  pubkey: uncompressed(
    "04efcc633c8b274015b22b6aaa9c936bebbf39f7d94e23525973491d534c27d97956194b2c0313bf9bf8f8f390117e50f9aeb2df45c1cf06c337b97cc3e07a364e",
  ),
  prize: 3,
  solvedAt: "2023-09-18 09:00:11",
  solveTime: 134842789,
  transactions: [
    funding(
      "0xbf6dbe70baaa90dd90810ca9fc6e0012bf05419ae92aa7e1d17ecf892515071c",
      "2019-06-10 16:40:22",
      1,
    ),
    funding(
      "0x7f892d644529d231dccfbaf5127634996fbbaf7cc7f4b4866d1c4a9e39bd2c6f",
      "2019-06-12 10:15:06",
      1,
    ),
    funding(
      "0x7a06401c304248848bacdd596391745176888925ed09774aa28058de1148c723",
      "2019-06-12 15:49:55",
      1,
    ),
    claim(
      "0xb62ae885191bd5ef9d822e2ab0c49ce6127e0efcea09fd42f1a4f552b14dc068",
      "2023-09-18 09:00:11",
      2.994808896749136,
    ),
  ],
  hints: [
    official("The empty answer box reads ^[a-zA-Z0-9]{57}$", PAGE, { date: PUBLISHED }),
    official("Hover over the tree: V*", PAGE, { date: PUBLISHED }),
    official("Hover over the bottle: {9}", PAGE, { date: PUBLISHED }),
    official("Hover over the two lines of blue text: {7}", PAGE, { date: PUBLISHED }),
    official("Hover over the squirrel: {7}", PAGE, { date: PUBLISHED }),
    official("Hover over the cat: {8}", PAGE, { date: PUBLISHED }),
  ],
  assets: assets({
    puzzle: "7/puzzle.png",
    digests: [
      digest("7/puzzle.png", "0fc3f494cce71d6c1c5fe4a11125fb4b8a6d4d34b1eae7d202a8b8ad114dbb3f", {
        bytes: 233576,
      }),
    ],
  }),
});
