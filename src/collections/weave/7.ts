import { puzzle, Status } from "../../core/puzzle.ts";
import {
  type Answer,
  answer,
  assets,
  claim,
  digest,
  funding,
  keyfile,
  official,
  uncompressed,
} from "../../core/parts.ts";

const PAGE = "https://arweave.net/I9b6im2OKIZh44eMEquRvsISkfl189esaoDSLOO0G9Y";
const PUBLISHED = "2019-06-14 10:15:43";

/** The page's `var msg`: a version 3 Ethereum keystore, locked with the same answer once more. */
const KEYFILE =
  "U2FsdGVkX18Nzf6PYfItOB9Blc21wLbkBJvDRU1SR5dBSG49pc+bhlKqFgjKb7oBEEBvhwz5i46v/QgME6PUsIGmwNDpJBAoD0X+8NHa8X67SQnTqYjmZZ/GuonVyKev4fbeZq1xHpETrilB89cNmTsTHThwtBQuwYf4Ll0Ybn89EABKm93RWfhcFk/Uc6PKWjVoblFi2GEWxac/gAMt7TegO0HJCtGLg5MsD0fkmCBiZT9Kma6wsLU5+fIS7GX6WN9Ro8BSHvPVArM71DRyLwGlD/Wj7OdyBYByroKKNqRTKi4SNnv5bg7D1X5eckTZiBu58N2vj9GUp/gm5KWEMS0IsXsaU8j0hECzNK5F4SNkGh0iHyspBIZrK1rNh9lXn2scyLANII52DXHNODL8xSQF81LXYxvJN2AKZPKtsHyt6uN4sxCHST2he5ThCBvEozr2RkeQRhozDLNnBKLY2HRG1/eu9rHnwSk8M+LrfVoMUX7qksoRvivOKBiXqa9OdRoa5eRSYKQ61Q0s/cFnHY7ZnuAxzA+/QCoLHsFQxBcYYhWXm0DPwPZhLhgOJUtK2QO4OwgmNGcwiReZuuSh1NRNHSE6/m5ZfAE5DqO+h3Y78WnuZHlEFiUV1Y7evg0IWdctzuWg96zdRWTJqS9x9qTvDb2DNynOfk2fPq2KX8I=";

/** Tiamat's note, sent from the wallet that uploaded the page. */
const NOTE = "https://arweave.net/ngnxRTMragQq0jxJg6KTWyE35Vo_byMbBv0S20e_YhU";

/** HomelessPhD's notes, at the commit that first names the right reading of every picture. */
const NOTES =
  "https://github.com/HomelessPhD/AR_Puzzles/blob/1e7d2569eb68f03d5e4167a0305acef6238fd11c/PZL7/README.md";
const NOTES_DATE = "2023-09-18 19:43:17";

const ANSWER = "Vivaldi227PermanentArnheimBulgakov1157Ulysses143176176209";

/**
 * One reading from the notes, with the commit that printed it.
 *
 * @param {string} text - The reading.
 * @returns {Answer} The answer part.
 */
function reading(text: string): Answer {
  return answer(text, NOTES, { date: NOTES_DATE });
}

/** Puzzle `weave/7`. */
export const weave7 = puzzle({
  id: "weave/7",
  chain: "ethereum",
  address: "0x13f968d3bb996f39838ade86109b8150ba890d7e",
  sourceUrl: PAGE,
  startedAt: "2019-06-10 16:40:22",
  status: Status.Solved,
  key: keyfile(KEYFILE, { passphrase: ANSWER }),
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
    official("The empty answer box reads ^[a-zA-Z0-9]{57}$", PAGE, {
      date: PUBLISHED,
      answer: reading(
        "Vivaldi / 227 / Permanent / Arnheim / Bulgakov / 1157 / Ulysses / 143176176209",
      ),
    }),
    official("Hover over the tree: V*", PAGE, { date: PUBLISHED, answer: reading("Vivaldi") }),
    official("Hover over the bottle: {9}", PAGE, {
      date: PUBLISHED,
      answer: reading("Permanent"),
    }),
    official("Hover over the two lines of blue text: {7}", PAGE, {
      date: PUBLISHED,
      answer: reading("Arnheim"),
    }),
    official("Hover over the squirrel: {7}", PAGE, { date: PUBLISHED, answer: reading("Ulysses") }),
    official("Hover over the cat: {8}", PAGE, { date: PUBLISHED, answer: reading("Bulgakov") }),
    official(
      "These have been circulating among some group of solvers, of course they are not the straight answers, but they will lead you there: Seasons, Life of Pi, Behemoth.",
      NOTE,
      { date: "2020-01-15 07:51:36" },
    ),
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
