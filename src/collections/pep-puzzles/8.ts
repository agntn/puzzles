import { assets, digest, answer, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/02/pep-puzzle-8/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles8 = puzzle({
  id: "pep-puzzles/8",
  chain: "pepecoin",
  address: "PsVcMiP2bHPNDDzrtDKVo4c4MgpYQA6B66",
  sourceUrl: POST,
  startedAt: "2025-03-02 13:00:00",
  preGenesis: true,
  solvedAt: "2025-03-02 17:52:48",
  solveTime: 17_568,
  prize: 50_000,
  pubkey: compressed("024518c291ad89199e48a2251c797fc33bc8891d88890edce7e2762c24b3440718"),
  transactions: [
    funding(
      "d53d68464c4fd6064ad8ea2de899864af5b948004edb0882fb7805986a2e36ca",
      "2025-03-02 09:24:45",
      50000,
    ),
    claim(
      "12a40a441745f9993ccaaa87b4eb7951ca466cea1e1316cb10ab611d461a2cdb",
      "2025-03-02 17:52:48",
      50000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    hints: [
      "1f414-fotor-2025030217248.png",
      "1f941-fotor-202503021723.png",
      "26fa-fotor-20250302164444.png",
      "1f3bb-fotor-2025030218043.png",
      "1f40b-fotor-2025030216481.png",
      "1f401-fotor-20250302181042.png",
      "1f34b-fotor-20250302164357.png",
      "1f98a-fotor-20250302171127.png",
      "ribbon_1f380-fotor-2025030218335.png",
    ],
    digests: [
      digest(
        "1f414-fotor-2025030217248.png",
        "f731ca7b87ac081618d5271021987d00f2197fbfc167e33710ceccfff98eb05b",
        {
          bytes: 22115,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f414-fotor-2025030217248.png",
        },
      ),
      digest(
        "1f941-fotor-202503021723.png",
        "e3e103cdb5f1e9e846a382a7a9e397fb5b898b04b3a5c9aa841b3a10c0f6263c",
        {
          bytes: 26490,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f941-fotor-202503021723.png",
        },
      ),
      digest(
        "26fa-fotor-20250302164444.png",
        "e69994f1029449dc7fd8ff815cc432123285a8bbc34d1b0ff112367ca7f6a840",
        {
          bytes: 17483,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/26fa-fotor-20250302164444.png",
        },
      ),
      digest(
        "1f3bb-fotor-2025030218043.png",
        "9c78de09290a4644870a18d6681f99d410039005926c5d6a5de0b95c82319be4",
        {
          bytes: 29662,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f3bb-fotor-2025030218043.png",
        },
      ),
      digest(
        "1f40b-fotor-2025030216481.png",
        "e549e7552c13dad5d806878e600528ec0c0242d747c6d18f82760f5e135e3953",
        {
          bytes: 24921,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f40b-fotor-2025030216481.png",
        },
      ),
      digest(
        "1f401-fotor-20250302181042.png",
        "a90e49fd417a641e15881623e004a23dd057ec19dffbbd18edeb1c12faa25942",
        {
          bytes: 13739,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f401-fotor-20250302181042.png",
        },
      ),
      digest(
        "1f34b-fotor-20250302164357.png",
        "4f28eef8b84b68e51a8a6abd4be96cab5389d29fe72f2eaf7d87c126460d0b22",
        {
          bytes: 25489,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f34b-fotor-20250302164357.png",
        },
      ),
      digest(
        "1f98a-fotor-20250302171127.png",
        "93eae8c1eca4f8ff7fe32555e1e719bef794778c5780f882717241adfd1fc7ba",
        {
          bytes: 26022,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/1f98a-fotor-20250302171127.png",
        },
      ),
      digest(
        "ribbon_1f380-fotor-2025030218335.png",
        "5fa4dc00c4b68e8f1798140064fb75198cc1c2704ff71d4dc56188b7a243693e",
        {
          bytes: 24356,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/ribbon_1f380-fotor-2025030218335.png",
        },
      ),
    ],
  }),
  hints: [
    official("Suggested steps if you wish to excel:", POST),
    official("Hide columns J onwards and rows 10 onwards.", POST),
    official("Select D:F and apply outside borders.", POST),
    official("Select 4:6 and apply outside borders.", POST),
    official("Using the table below, place X in Y.", POST, {
      answer: answer(
        "The emojis are standard emojis, except something about each is different.",
        SOLUTION,
      ),
    }),
    official("The emojis must remain single.", POST, {
      answer: answer(
        "‘The [numbers>emojis] must remain single‘ should be enough of a hint for what must be done once the solver constructs the puzzle.",
        SOLUTION,
      ),
    }),
    official("Read D4:F6 left to right, top to bottom.", POST),
  ],
});
