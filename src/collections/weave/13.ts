import { puzzle, Status } from "../../core/puzzle.ts";
import {
  answer,
  assets,
  claim,
  digest,
  fact,
  funding,
  hex,
  official,
  party,
  PartyKind,
  profile,
  uncompressed,
  type Answer,
  type HintOptions,
} from "../../core/parts.ts";

/** The puzzle itself: one JPEG of eight hexagons, uploaded a day and a half before the announcement. */
const PAGE = "https://arweave.net/icRlgZbXVq01wPrFdllafMvKXoQ6Kfo1mQMdmeyX514";

/** Block time of the image transaction, the earliest the hexagons were public. */
const PUBLISHED = "2020-05-20 16:57:23";

/** Tiamat's launch tweet with the link and the picture. */
const ANNOUNCEMENT = "https://x.com/ArweaveP/status/1263709853660446726";

/** LeFevre's reply under the launch tweet: the rule and all eight labels, forty minutes after the claim. */
const SOLVED = "https://x.com/_LeFevre_/status/1264014671046234119";

/** ZorenX's write-up, which prints the private key. */
const WRITEUP = "https://medium.com/@zorenskye/arweave-puzzle-series-puzzle-13-solved-d770655f705b";

/**
 * One piece of LeFevre's reply, as the answer to the hint it settles.
 *
 * @param {string} text - The words as the reply prints them.
 * @returns {Answer} The answer, timed by the reply.
 */
function solved(text: string): Answer {
  return answer(text, SOLVED, { date: "2020-05-23 02:05:56" });
}

/**
 * Dates a hint on the image and attaches its answer, when it has one.
 *
 * @param {string} [text] - The label from LeFevre's reply.
 * @returns {HintOptions} The image's publication time, plus the answer.
 */
function dated(text?: string): HintOptions {
  return text === undefined ? { date: PUBLISHED } : { date: PUBLISHED, answer: solved(text) };
}

/** Puzzle `weave/13`. */
export const weave13 = puzzle({
  id: "weave/13",
  chain: "ethereum",
  address: "0x0a5c81f5bfb8ec2f47deff466a1a4e55b8fc9319",
  sourceUrl: PAGE,
  startedAt: "2020-05-18 23:53:09",
  status: Status.Solved,
  pubkey: uncompressed(
    "048478c17fdc44729e96f3538ef45243210de070feb757f891c18c665396ee29562865e0f0cd72b85438e460c815a80afa650e568074616b85c5c1603e43cb4ea7",
  ),
  key: hex("c79eac48c3334fc967d5aecb37222d9a4307027d0ec2bcd6f914417cf78d3c82"),
  prize: 1,
  solvedAt: "2020-05-23 01:26:15",
  solveTime: 351186,
  transactions: [
    funding(
      "0x7638cc1662742f6e3fa07e48d010744ae7c08c0a144d8efe8e8d961cee5a89ac",
      "2020-05-18 23:53:09",
      1,
    ),
    claim(
      "0x489ee0b07653ca91c52b3201b795f55824529c1acbfadeb088b9493db78e136e",
      "2020-05-23 01:26:15",
      1,
    ),
  ],
  solver: party("lefevre", {
    key: "lefevre",
    kind: PartyKind.Person,
    aliases: ["_LeFevre_"],
    about:
      "Twitter user who solved Arweave Puzzle 13, an image puzzle worth 1 ETH, four days after it was funded, and posted the method under the launch tweet.",
    profiles: [profile("twitter", "https://twitter.com/_LeFevre_")],
    facts: [
      fact(
        "Replied to @ArweaveP forty minutes after the claim: SHA-256 each hexagon's answer, check the first 8 hex, take the last 8 hex and concatenate them in order, followed by all eight labels.",
        SOLVED,
        { date: "2020-05-23" },
      ),
      fact(
        "ZorenX's write-up of Puzzle 13 names lefevre as the solver: eight pictures identified, their labels hashed with SHA-256 into the key.",
        WRITEUP,
      ),
    ],
  }),
  hints: [
    official(
      "Because many of you asked for it, P13 is designed with a lot of feedback as you progress Good luck!",
      ANNOUNCEMENT,
      undefined,
      { date: "2020-05-22 05:54:42" },
    ),
    official(
      "If you think it's just combinations you could script it, but I can assure you the path is very straight once figure which way to go.",
      "https://x.com/ArweaveP/status/1263838484244180992",
      undefined,
      { date: "2020-05-22 14:25:50" },
    ),
    official("tail is your friend", PAGE, undefined, {
      date: PUBLISHED,
      answer: solved(
        "The solution was to sha256(answer) each hexagon, the hashes first 8 hex would match if correct, then you take the last 8 hex for the privatekey, concatenate in order.",
      ),
    }),
    official("0x0a5C81F5...", PAGE, undefined, dated()),
    official(
      "Hexagon 1, labelled cf2e502d: a sepia still of a rider on a motorbike.",
      PAGE,
      undefined,
      dated("Terminator 2"),
    ),
    official(
      "Hexagon 2, labelled 3e5da2c2: a newspaper front page about tanks and troops sent into Gaza.",
      PAGE,
      undefined,
      dated("Bitcoin Genesis Block"),
    ),
    official(
      "Hexagon 3, labelled 4ad1f6b1: orange bacteria under a microscope, shaped like rods.",
      PAGE,
      undefined,
      dated("Tuberculosis"),
    ),
    official(
      "Hexagon 4, labelled 2adfe76a: a drawn eye with a row of silhouettes in the pupil.",
      PAGE,
      undefined,
      dated("Big Brother"),
    ),
    official("Hexagon 5, labelled 41304211: a price chart.", PAGE, undefined, dated("Arweave")),
    official(
      "Hexagon 6, labelled 914ca46e: something dark gliding through blue water.",
      PAGE,
      undefined,
      dated("Terror From the Deep"),
    ),
    official(
      "Hexagon 7, labelled a1e51089: a stone obelisk with portrait plaques in purple foliage.",
      PAGE,
      undefined,
      dated("Dyatlov"),
    ),
    official(
      "Hexagon 8, labelled 48b4f92b: a pencil sketch of a child's hand at an old computer.",
      PAGE,
      undefined,
      dated("Vitalik Buterin"),
    ),
  ],
  assets: assets({
    puzzle: "13/puzzle.jpg",
    digests: [
      digest(
        "13/puzzle.jpg",
        "9268b3345b8f368d692324a76d71d8bde1e280905991bc2ea4fc2f82418a8ce3",
        360124,
        {
          url: PAGE,
          archive:
            "https://web.archive.org/web/20200527120306id_/https://ly5fdipqkuag.arweave.net/icRlgZbXVq01wPrFdllafMvKXoQ6Kfo1mQMdmeyX514",
        },
      ),
    ],
  }),
});
