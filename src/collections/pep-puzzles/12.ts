import {
  assets,
  digest,
  answer,
  claim,
  compressed,
  derivation,
  funding,
  increase,
  official,
  technique,
} from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/05/pep-puzzle-12/";
const SOLUTION = "https://peppuzzles.com/2025/03/13/pep-puzzle-12-2nd-chance/";

export const pepPuzzles12 = puzzle({
  id: "pep-puzzles/12",
  chain: "pepecoin",
  address: "PbiYF7Dpb2VJjNb4yNKqqeYNcL81fNbLwi",
  sourceUrl: POST,
  startedAt: "2025-03-05 07:18:50",
  preGenesis: true,
  solvedAt: "2025-03-13 22:12:02",
  solveTime: 744_792,
  prize: 250_000,
  pubkey: compressed("03094599d7cb01a708a9fb7478fb87b1c769166525bf528a883bf269be2f007c1a"),
  transactions: [
    funding(
      "f1a998a5e6fe913b0421b3ee14c848ea3c6fc6511e47354cf3110f1d5e349391",
      "2025-03-05 07:16:24",
      250000,
    ),
    increase(
      "e2689ee727858c19f7da54b9d5e664a719c320992d3af660c9e63085895d6815",
      "2025-03-05 17:53:54",
      5000,
    ),
    claim(
      "b90f22c05bdb1cdcbc582b16037a6b58a3345cb4a3296a2cdd7eaf1a19664bab",
      "2025-03-13 22:12:02",
      255000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    puzzle: "pep-puzzle-12-grid.png",
    sourceUrl: "https://peppuzzles.com/wp-content/uploads/2025/03/pep-puzzle-12-grid.png",
    digests: [
      digest(
        "pep-puzzle-12-grid.png",
        "5e6215af9d5ebe23f8295f9edfa44943e8cd600c0837481693d3100a4675aac0",
        {
          bytes: 18219,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/pep-puzzle-12-grid.png",
        },
      ),
    ],
  }),
  key: derivation("m/44'/3434'/0'/0/0"),
  techniques: [technique("hidden-seed-words", SOLUTION)],
  hints: [
    official(
      "Some clues’ wordplay generates an extra letter. The remaining clues contain a misprint (except for one instance, all misprints are in the definition). In clue order, the misprints describe what must be done with the other clues and their entries.",
      POST,
      {
        answer: answer(
          "Once all of the clues that generate an extra letter are solved, the solver will notice that the extra letters are all the letters in the alphabet from A to X.",
          SOLUTION,
          { date: "2025-03-13" },
        ),
      },
    ),
    official(
      "This is an English-style ‘advanced cryptic’ like the Listener or those published by The Magpie. There are plenty of resources online about how to solve cryptic crosswords that may be of assistance to solvers.",
      POST,
    ),
    /* Across */
    official("1  Cryptic PEP datum not quite correct (6)", POST, {
      answer: answer("an anagram of PEPDATU is UPDATE, with an extra ‘P’.", SOLUTION, {
        date: "2025-03-13",
      }),
    }),
    official("5  Chapter encompasses the French male’s charm (6)", POST),
    official("10  Freak’s mother cycling back (7)", POST),
    official("11  Mares add 95 to Big Bird’s head (7)", POST, {
      answer: answer(
        "This gives us CULTURE, which isn’t defined by the word ‘Mares’ but would be defined by the word ‘Mores’, so the misprinted letter is ‘A’.",
        SOLUTION,
        {
          date: "2025-03-13",
        },
      ),
    }),
    official("12  Learn about chemistry project (6)", POST),
    official("15  Lenses snapped in half after a view (2)", POST, {
      answer: answer(
        "It is an entirely normal clue (SPECTacles after A to give ASPECT) with the misprint being the ‘2’ in the clue’s letter count",
        SOLUTION,
        {
          date: "2025-03-13",
        },
      ),
    }),
    official("16  Relative wrote about $100 Colorado tax at a bar? (7)", POST),
    official("17  Soul gossip (4)", POST),
    official("18  Busk regularly in idle year (4)", POST, {
      answer: answer(
        "‘regularly in’ indicates to the solver that they must take letters that appear at regular intervals in ‘iDlE yEaR’, which gives DEER.",
        SOLUTION,
        {
          date: "2025-03-13",
        },
      ),
    }),
    official("19  Unease from embargo against Chinese leader and Latin axis (7)", POST),
    official("20  Sod is careless and wanton on vacation (4)", POST),
    official("22  Heap of mascaras left by short Arab (4)", POST),
    official("25  Warrant principally executed on my pal, who’s in the red (7)", POST),
    official("27  Neat reverend replacing duck in children’s toilet (6)", POST),
    official("28  Granny getting into R&D with old man, initially by chance (6)", POST),
    official("31  Broad following exposes façade (7)", POST),
    official("32  Gee in pain, taking abrupt strain to the back (7)", POST),
    official("33  Human statistician named Karl (6)", POST),
    official("34  Ecosystem established by Pepecoin (compared to Dogecoin) (6)", POST),
    /* Down */
    official("2  Leonard has puff with that woman (7)", POST),
    official("3  Wheezing chapel master in bedlam must expel eccentric creep (6)", POST),
    official("4  Make nuclear supporting charge (4)", POST),
    official("5  Bone stuffed by pump-action (4)", POST),
    official("6  Take ox from silent drunk (6)", POST),
    official("7  Tweets from a stranger’s band jam (7)", POST),
    official("8  After playing (with curious rear) masquerader may be this (6)", POST),
    official("9  Look around Turkey with time for a  …? (6)", POST),
    official("13  Coy gnome rebuilt financial organisation (7)", POST, {
      answer: answer("An anagram of COYGNOME is ECONOMY with an extra ‘G’.", SOLUTION, {
        date: "2025-03-13",
      }),
    }),
    official("14  Keep track of what patriot in Oman’s smuggling northwards (7)", POST, {
      answer: answer("It’s a ‘namO ni toirtap’, or a MONITOR with an extra ‘I’.", SOLUTION, {
        date: "2025-03-13",
      }),
    }),
    official("15  Wore weave on earth (7)", POST),
    official("20  Small PC letters on bottom of page 1, perhaps written in fold (6)", POST, {
      answer: answer("A LAPTOP is a small PC.", SOLUTION, { date: "2025-03-13" }),
    }),
    official("21  Swelter, going berserk for bottle in the ring (7)", POST, {
      answer: answer("An anagram of SWELTER is WRESTLE.", SOLUTION, {
        date: "2025-03-13",
      }),
    }),
    official("23  Speech sums up media’s first failing (7)", POST),
    official("24  Reason for calculator? (6)", POST),
    official("25  Criminal ditches code of conduct (6)", POST),
    official(
      "26  The introduction of republicanism comes after British rule, preferably (6)",
      POST,
    ),
    official("29  Veggie who’s of golden dye fame (4)", POST),
    official("30  Downhaul flayed, partially? (4)", POST),
  ],
});
