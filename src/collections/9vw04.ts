import { SingletonCollection } from "../core/collection.ts";
import {
  answer,
  artifact,
  assets,
  community,
  compressed,
  confirmation,
  decrease,
  digest,
  fact,
  funding,
  increase,
  official,
  party,
  PartyKind,
  profile,
  stage,
  technique,
} from "../core/parts.ts";
import { puzzle } from "../core/puzzle.ts";

/**
 * A post by the author on X, by its ID.
 *
 * @param {string} id - The status ID.
 * @returns {string} The post's URL.
 */
function post(id: string): string {
  return `https://x.com/GemfinderOfX/status/${id}`;
}

/** The puzzle: one paragraph, the token 9vw04, the address and a grid of coloured characters. */
const ANNOUNCEMENT = post("1870319691295764655");

/** The private key example: 9vw04 twice, everything else masked. */
const EXAMPLE = post("1874632897459871930");

/** The author's January 13 post with additional hints. */
const ADDITIONAL = post("1878634169410203733");

/** The picture, at the size X stores the upload. The file under `assets/` is these bytes. */
const PICTURE = "https://pbs.twimg.com/media/GfS12G-WUAE_Lt2.jpg?name=orig";

/** The Daniel Shanks meme from January 6, 2025. */
const SHANKS = "https://pbs.twimg.com/media/Ggn3IcdXIAgCAME.jpg";

/** The rainbow GIF the author confirmed as a new hint, November 16, 2026. */
const RAINBOW = "https://video.twimg.com/tweet_video/HXOA-CObYAADAp2.mp4";

/** The rainbow table with a hash on its plate, November 24, 2026. */
const TABLE = "https://pbs.twimg.com/media/HX3YslUaAAE5Viu.jpg?name=orig";

/** The November 21, 2026 reply about the zero Base58 doesn't have. */
const FACE_VALUE = post("2124012727668748461");

/** The BINGO GIF under a question about lowercase letters, November 27, 2026. */
const BINGO = "https://video.twimg.com/tweet_video/HYJvv9jaUAEd5Ac.mp4";

/** Three rainbow table chains, posted without a word on December 8, 2026. */
const CHAINS = "https://pbs.twimg.com/media/HZDSNe1aoAAZnst.jpg?name=orig";

/** The December 9, 2026 post pointing players at privatekeys.pw. */
const STARTING_PLACE = post("2130716105316642937");

/**
 * A player's post on X, by handle and ID. Kept where the author's whole answer is a word.
 *
 * @param {string} handle - The player's handle.
 * @param {string} id - The post ID.
 * @returns {string} The post's URL.
 */
function player(handle: string, id: string): string {
  return `https://x.com/${handle}/status/${id}`;
}

/** The mirror picture of December 11, 2026, the first place a map shows up. */
const MIRROR_POST = post("2131392651085906022");

/** The mirror picture at the size X stores the upload. */
const MIRROR = "https://pbs.twimg.com/media/HZQ6UfqbsAAqqvj.jpg?name=orig";

/** The GIF under a player's screenshot of a 92,404 sat output, December 12, 2026. */
const ROLL_SAFE = "https://video.twimg.com/tweet_video/HZTRwklagAAdrBY.mp4";

/** The December 14, 2026 post titled Indicium, an ASCII computer with [55] on the tower. */
const INDICIUM_POST = post("2132360735246409792");

/** The Indicium picture at the size X stores the upload. */
const INDICIUM = "https://pbs.twimg.com/media/HZeqyYobMAANAIt.jpg?name=orig";

/** The December 17, 2026 announcement of a map within 48 hours. */
const MAP_SOON = post("2133434747569504307");

/** The drive-thru order of 55s and 100s, December 17, 2026. */
const DRIVE_THRU =
  "https://video.twimg.com/amplify_video/2133435765917114368/vid/avc1/1886x1320/xBkp0Ni2hKpCWOOj.mp4?tag=29";

/** The December 18, 2026 word count of the puzzle post, by a chatbot. */
const WORDS_POST = post("2133771161414848744");

/** The word count picture at the size X stores the upload. */
const WORDS = "https://pbs.twimg.com/media/HZytkDObgAAh2_t.jpg?name=orig";

/** The list of seed phrases for accounts 1116 to 1144, December 19, 2026. */
const SEEDS_POST = post("2134199363799068845");

/** The seed phrase picture at the size X stores the upload. */
const SEEDS = "https://pbs.twimg.com/media/HZ4zAsmaEAAoeTE.jpg?name=orig";

/** Aall Roads Lead to 9vw04, through a sight, December 19, 2026. */
const SIGHT = "https://pbs.twimg.com/media/HZ7p4q8aAAAiIqJ.jpg?name=orig";

/** The December 19, 2026 post saying the map needs basic knowledge of the puzzle. */
const INTEGRITY = post("2134415444220223695");

/** The countdown post: Map, then 4:55:55. */
const COUNTDOWN = post("2134431419707650310");

/** The map itself, opened on December 19, 2026 at 23:55:55 UTC. */
const MAP = post("2134437605089644598");

/** The page the map opens on. The file under `assets/` is these bytes. */
const MAP_PAGE = "https://9vw04.9vw04.workers.dev/";

/** The December 20, 2026 tally of solved map parts. */
const PARTS = post("2134446406723318184");

/** The December 22, 2026 post that trades 9vw04 for 9vw54 in the key example. */
const CORRECTION = post("2135201964829122841");

/** The December 26, 2026 post with the final hint. */
const SUMMIT = post("2136627030250934361");

/** Summit, the final hint's page. The file under `assets/` is these bytes. */
const SUMMIT_PAGE = "https://six.9vw04.workers.dev/";

/** The December 27, 2026 answer in six points: the zero, the table, BSGS. */
const SIX_POINTS = post("2137307707371860480");

/** Newspaper columns with 55 scattered through them, December 20, 2026. */
const NEWSPAPER =
  "https://video.twimg.com/amplify_video/2134724534171574272/vid/avc1/1080x614/KMjxOtaedSNUdRJq.mp4?tag=29";

/** A WIF hidden in one post, which holds everything for the key, the author says, rainbows aside. */
export const gemfinderOfX9vw04 = puzzle({
  id: "9vw04",
  chain: "bitcoin",
  address: "bc1qr5mssp6snmduqp9enx4dzmcxvk7qw83lceyy2v",
  sourceUrl: ANNOUNCEMENT,
  startedAt: "2024-12-21 04:05:37",
  preGenesis: true,
  pubkey: compressed("039d7ce87733444acfde33960964344d8201d2d92ccdad0f5045e40fdcf963475b"),
  prize: 0.0202076,
  stages: [
    stage("Part 1", "Steps 1 and 2 of the path, spelled out in ones and zeros.", {
      artifacts: [artifact("map", MAP_PAGE, "map.html")],
      solution: answer("Password: 55", MAP_PAGE),
      used: [technique("binary", MAP_PAGE)],
    }),
    stage("Part 2", "Steps 3 and 4 in hex, under a heading worth clicking.", {
      artifacts: [artifact("map", MAP_PAGE, "map.html")],
      solution: answer("Password: i dont like rainbows", MAP_PAGE),
    }),
    stage(
      "Part 3",
      "A field of fives, where each rainbow 5 you catch gives up the next word of steps 5 and 6.",
      {
        artifacts: [artifact("map", MAP_PAGE, "map.html")],
        solution: answer("Password: i love bitcoin", player("Archeremon", "2134448733026738593"), {
          date: "2026-12-20",
        }),
      },
    ),
    stage("Part 4", "A mock block explorer with two messages in hex behind OP_RETURN.", {
      artifacts: [artifact("map", MAP_PAGE, "map.html")],
      solution: answer("Password: bc1qr5mssp6snmduqp9enx4dzmcxvk7qw83lceyy2v", MAP_PAGE),
    }),
    stage("Part 5", "A padlock in ASCII, step 8 and the public key to run it against.", {
      artifacts: [artifact("map", MAP_PAGE, "map.html")],
      solution: answer("Password: mirror", MAP_PAGE),
    }),
    stage("Summit", "Six coffins under an ASCII mountain range, waiting for the right order.", {
      artifacts: [artifact("Summit", SUMMIT_PAGE, "summit.html")],
      solution: answer("Coffins: Len, Len, Hal, Dan, Hal, Tim, John", SUMMIT_PAGE),
    }),
    stage("Page 6", "Sixteen boxes for a password, right behind the coffins.", {
      artifacts: [artifact("Summit", SUMMIT_PAGE, "summit.html")],
      solution: answer("Password: U5V9W3Y6Z2R7O0B4", SUMMIT_PAGE),
    }),
    stage(
      "In memory",
      "A wall of grid scraps, each a door with a word on it, and one of them opens on a memorial.",
      {
        artifacts: [
          artifact("Summit", SUMMIT_PAGE, "summit.html"),
          artifact("memorial text", SUMMIT_PAGE, "memorial.txt"),
        ],
        solution: answer("Door: memory", SUMMIT_PAGE),
      },
    ),
  ],
  hints: [
    official(
      "Today I wanted to do something special. I’ve been in Bitcoin for many years now. And I’ve loved it. I want to have you all the chance to win 0.02 bitcoin ≈ $2,000.00 best of luck to you all. Everything for the private key can be found within this message.",
      ANNOUNCEMENT,
      { date: "2024-12-21" },
    ),
    official("Address⬇️ showing proof of funds. 9vw04", ANNOUNCEMENT, { date: "2024-12-21" }),
    official("I don’t really like rainbows.", post("1870866790752141328"), { date: "2024-12-22" }),
    official(
      "All the clues are in the post… you just aren’t looking hard enough.",
      post("1874575103230652759"),
      { date: "2025-01-01" },
    ),
    official(
      "All 5 of these numbers and letters appear 2 times in the private key example",
      EXAMPLE,
      { date: "2025-01-02" },
    ),
    official("******9vw04********************9vw04", EXAMPLE, { date: "2025-01-02" }),
    official(
      "Remember everything and I mean everything. Every word is a clue sometimes you just need to look in the mirror",
      post("1875410257754882121"),
      { date: "2025-01-04" },
    ),
    official("I don’t like rainbows. Everything else is in the post", post("1875574373853360303"), {
      date: "2025-01-04",
    }),
    official(
      "It’s there you just need to find the small thing everybody has overlooked so far",
      post("1875737695177339343"),
      { date: "2025-01-05" },
    ),
    official("WIF", post("1875982446598181044"), { date: "2025-01-05" }),
    official("THE FACE YOU MAKE WHEN PPL OVERLOOK THE OBVIOUS", post("1876302447796486163"), {
      date: "2025-01-06",
    }),
    official("Nope just your Brian and everything in the post", post("1877378647050338548"), {
      date: "2025-01-09",
    }),
    official(
      "Some additional hints for you guys. Yes it is a WIF and it may not seem possible but I can assure you that it is 100% possible.",
      ADDITIONAL,
      { date: "2025-01-13" },
    ),
    official("I don’t like rainbows is a hit", ADDITIONAL, { date: "2025-01-13" }),
    official(
      "And another hit was a imagine of Daniel shanks the creator of “baby step giant step” and trust me that’s very important here",
      ADDITIONAL,
      { date: "2025-01-13" },
    ),
    official(
      "Also the last hint.  the spelling is incorrect on purpose 😉",
      post("1878635172754788512"),
      { date: "2025-01-13" },
    ),
    official(
      "The Bitcoin is still there. All the clues are too. Grind",
      post("2022387091565613567"),
      { date: "2026-02-13" },
    ),
    official(
      "Every Nth character has something to say there could be a fixed interval skip cipher hidden in the sequence",
      post("2027938957112279215"),
      { date: "2026-03-01" },
    ),
    official("A rainbow over a sea of clouds (GIF)", post("2122181658984284485"), {
      confirmation: confirmation(
        post("2122360200921550936"),
        "The author's Yes when asked if the GIF was a new hint",
      ),
      date: "2026-11-16",
    }),
    official(
      "Yes it is a 0 ( zero ) not a “o” and yes it appears as is in the WIF",
      post("2122436606015713739"),
      { date: "2026-11-16" },
    ),
    official(
      "Yes you are correct, it’s meant to be a puzzle remember? I’ve given a lot of clues and 1 person was really close. Everything I’ve said and wrote has a reason even if technically not “correct”",
      FACE_VALUE,
      { date: "2026-11-21" },
    ),
    official("The main idea of this is not taking things at face value.", FACE_VALUE, {
      date: "2026-11-21",
    }),
    official(
      "Good luck to all of you still working on this. I’ve seen a handful of you guys making some leeway.",
      post("2125092863038124541"),
      { date: "2026-11-24" },
    ),
    official(
      "I’d say a little bit of understanding with math would be helpful (ai can do it if you couldn’t) but the main thing is utility of the repeated hints “🌈”",
      post("2125356189613781186"),
      { date: "2026-11-24" },
    ),
    official(
      "A BINGO GIF, the reply to how 9vw04 can appear in the WIF when the grid has no lowercase letters",
      post("2126384850781475133"),
      { date: "2026-11-27" },
    ),
    official(
      "A few of you guys are making good headway on the puzzle!",
      post("2130391382930112544"),
      {
        date: "2026-12-08",
      },
    ),
    official("Rainbow table my friend 😊", post("2130427801325154716"), { date: "2026-12-08" }),
    official(
      "Three rainbow table chains, plaintexts and hashes linked by H and R1 to R3 (picture)",
      post("2130433759522791891"),
      { date: "2026-12-08" },
    ),
    official(
      "Wouldn’t be much of a puzzle if I said so, you got it a few people are so so close",
      post("2130463673206616566"),
      { date: "2026-12-09" },
    ),
    official("This is a good starting place if you are attempting my puzzle!", STARTING_PLACE, {
      date: "2026-12-09",
    }),
    official("https://privatekeys.pw/puzzles/9vw04", STARTING_PLACE, { date: "2026-12-09" }),
    official(
      "The grid is exactly how I designed it to be. There aren’t any mistakes. And like I’ve said before any “mistakes” are intentional mistakes 🤫",
      post("2131391353125028187"),
      { date: "2026-12-11" },
    ),
    official(
      "A man pointing at his reflection, the puzzle grid over both faces, and a caption: “Those grey numbers aren’t shift instructions —they’re a map. They tell you which characters to take, and in what order.” (picture)",
      MIRROR_POST,
      { date: "2026-12-11" },
    ),
    official("Key is in WIF format", post("2131496096644104326"), { date: "2026-12-11" }),
    official("I sent it like that  for a reason.", post("2131559163004350926"), {
      date: "2026-12-12",
    }),
    official(
      "I made it challenging yes, what’s that old saying? Iron sharpens iron something along those lines…",
      post("2131625975339438263"),
      { date: "2026-12-12" },
    ),
    official(Array.from({ length: 55 }, () => "9vw04").join(" "), post("2131878249080951135"), {
      date: "2026-12-12",
    }),
    official("Indicium", INDICIUM_POST, { date: "2026-12-14" }),
    official(
      "A computer in ASCII art, its screen reading 11 22 33 44 66 77 88 99, Ask an empty wallet what it's worth and 1 + e^(2πi/3) + e^(4πi/3), its tower marked [55] (picture)",
      INDICIUM_POST,
      { date: "2026-12-14" },
    ),
    official(
      "What we call chaos is just patterns we haven't recognized.",
      post("2132902986234179741"),
      { date: "2026-12-15" },
    ),
    official(
      "Map [ path ] in 48 hours. It won’t be the solution but it till help point you in the direction of finding it.",
      MAP_SOON,
      { date: "2026-12-17" },
    ),
    official("- wait maybe I did say that?", MAP_SOON, { date: "2026-12-17" }),
    official(
      "A drive-thru order screen of 55s and 100s, one line of 155, total $680.00 (video)",
      post("2133435811232448699"),
      { date: "2026-12-17" },
    ),
    official("[5] [5]", post("2133451812653183155"), { date: "2026-12-17" }),
    community(
      "Does colour matter for every character?",
      player("Kashifl03677670", "2133647087770423746"),
      {
        confirmation: confirmation(post("2133648275425370377"), "The author's Yes"),
        date: "2026-12-17",
      },
    ),
    official("Hey @grok how many words are in this post ?", post("2133769936602534093"), {
      date: "2026-12-18",
    }),
    official("Claude is better than grok anyway", WORDS_POST, { date: "2026-12-18" }),
    official(
      "A chatbot's count of 55 words in the puzzle post: 49 in the main message and 6 in “Address showing proof of funds. 9vw04” (picture)",
      WORDS_POST,
      { date: "2026-12-18" },
    ),
    official(
      "You’re a top contender for the winner. Once the map ( path ) is up I’m sure you’ll figure it out. Godspeed",
      post("2133783117966286992"),
      { date: "2026-12-18" },
    ),
    official("What can I say it’s an pretty important number", post("2134152339368157472"), {
      date: "2026-12-19",
    }),
    official("Just typed it up as an example", post("2134161834106310905"), {
      date: "2026-12-19",
    }),
    official("A list of seed phrases for accounts 1116 to 1144 (picture)", SEEDS_POST, {
      date: "2026-12-19",
    }),
    community(
      "Is this the map? So we need to find bip39 wordlist from the post?",
      player("solver1998", "2134216092134334854"),
      {
        confirmation: confirmation(post("2134312692450205998"), "The author's No not map."),
        date: "2026-12-19",
      },
    ),
    community("It's a map ? 👀", player("Kashifl03677670", "2134310134260314552"), {
      confirmation: confirmation(post("2134312717796397404"), "The author's No not yet"),
      date: "2026-12-19",
    }),
    official(
      "About 3 months it was before any half decent AI so it was all by hand I was expecting 6-12 months solve time.",
      post("2134378289288593558"),
      { date: "2026-12-19" },
    ),
    official(
      "Map is getting closer will be a fun interactive site not a mundane post.",
      post("2134396455779766739"),
      { date: "2026-12-19" },
    ),
    official(
      "Aall Roads Lead to 9vw04, handwritten on lined paper and seen through a sight (picture)",
      post("2134400436551762381"),
      { date: "2026-12-19" },
    ),
    official(
      "To keep the integrity of the puzzle the “map” will require basic knowledge of this puzzle.",
      INTEGRITY,
      { date: "2026-12-19" },
    ),
    official(
      "It’s not going to be a hard thing to understand once you see it. But I hope you will all enjoy it and explore it THOROUGHLY VERY VERY THOROUGHLY.",
      INTEGRITY,
      { date: "2026-12-19" },
    ),
    official("Map", COUNTDOWN, { date: "2026-12-19" }),
    official("4:55:55", COUNTDOWN, { date: "2026-12-19" }),
    official("4:55:55 PM MST / 23:55:55 UTC", post("2134432043266363788"), {
      date: "2026-12-19",
    }),
    official("Explore it all very thoroughly.", MAP, { date: "2026-12-19" }),
    official("All hints from original post remain correct.", MAP, { date: "2026-12-19" }),
    official("Aall roads lead to 9vw04", MAP, { date: "2026-12-19" }),
    official("https://9vw04.9vw04.workers.dev", MAP, { date: "2026-12-19" }),
    official(
      "There are 5 passwords to access different pages each giving a different portion of the path.",
      MAP_PAGE,
    ),
    official("1. Everything is in the original post.", MAP_PAGE),
    official("Read the post as data, not as a caption.", MAP_PAGE),
    official("2. Find the right entry point in the chart.", MAP_PAGE),
    official("5V9W3Y", MAP_PAGE, {
      confirmation: confirmation(
        player("ChrisI84cr", "2134606011432337573"),
        "A player's list of what the pages hide, with 5V9W3Y on the first",
      ),
    }),
    official("3. Walk forward.", MAP_PAGE),
    official("One direction, one pass. You're collecting material, not meaning.", MAP_PAGE),
    official("4. Run it through a simple table.", MAP_PAGE),
    official(
      "A plain mapping you could do on paper, not a crypto step. It leaves you with a mixed key.",
      MAP_PAGE,
    ),
    official("9vw54", MAP_PAGE, {
      confirmation: confirmation(CORRECTION, "The author on page two’s hint: “it reveals 9vw54”"),
    }),
    official(
      "5. 9vw04 confirms you're right. If it doesn't show up, your starting point or direction was wrong.",
      MAP_PAGE,
    ),
    official(
      "6. Resolve the zero. The 0 in 9vw04 is on purpose. WIF has no zeros. The original post tells you what to do with it.",
      MAP_PAGE,
    ),
    official(
      "You end up with a 55-character string. It isn't a WIF, and that's on purpose.",
      MAP_PAGE,
    ),
    official("keep looking", MAP_PAGE),
    official("8. Run BSGS with that string against the public key.", MAP_PAGE),
    official("The string isn't the key. It's what makes the key findable.", MAP_PAGE),
    official("Looks like 1/2/4/5 have been figured out!", PARTS, { date: "2026-12-20" }),
    official(
      "Each part also has an additional clue within it! If you can find one of them I’d be interested to hear about it.",
      PARTS,
      { date: "2026-12-20" },
    ),
    official("Anyone find a hint inside of the pages yet??", post("2134463332396699992"), {
      date: "2026-12-20",
    }),
    community(
      "Should the original post text be used for a simple table?",
      player("CoolGuy67cl", "2134474514029580406"),
      {
        confirmation: confirmation(post("2134475389154324487"), "The author's Yes"),
        date: "2026-12-20",
      },
    ),
    official("Page 4 talks about it", post("2134516649151836363"), { date: "2026-12-20" }),
    official(
      "Correct layout not sure if it’s the correct permutations. You’ll have to try and see yourself",
      post("2134519763112177901"),
      { date: "2026-12-20" },
    ),
    official("I think someone said it in this post double check.", post("2134718027451236387"), {
      date: "2026-12-20",
    }),
    official(
      "Newspaper columns of filler words with 55 scattered through them (video)",
      post("2134724561489084845"),
      { date: "2026-12-20" },
    ),
    official(
      "1 last hint will drop and then the puzzle will be fully back into your hands.",
      post("2134761429404356674"),
      { date: "2026-12-20" },
    ),
    official(
      "Everything has been in the original Post since the first day. I didn’t make it easy so you can just claim 2k outright. It was a challenge to challenge those who love that. If you struggle to see it authenticity that is your own issue to figure out.",
      post("2134845980608733481"),
      { date: "2026-12-21" },
    ),
    official(
      "It has like many others. Its solvable, just not an easy solve.",
      post("2134858841213014394"),
      { date: "2026-12-21" },
    ),
    official("Anyone find Easter Egg on page 4/5 yet?", post("2135148720564142585"), {
      date: "2026-12-21",
    }),
    official(
      "Yes a given example of “how” the WIF appears. Obviously “0 [zero]” cannot be in the WIF. As I said it appears 2 times in the key. I made it clear [55] is important and as in page two’s hint it reveals 9vw54.",
      CORRECTION,
      { date: "2026-12-22" },
    ),
    official("**********9vw04**********9vw04 ❌", CORRECTION, { date: "2026-12-22" }),
    official("**********9vw54**********9vw54 ✅", CORRECTION, { date: "2026-12-22" }),
    official("—Examples not correct placement—", CORRECTION, { date: "2026-12-22" }),
    official(
      "Each page has a hint 4/5 are the hardest ones 5 is extra hard",
      post("2135461777278456093"),
      { date: "2026-12-22" },
    ),
    official(
      "No I only see “9vw54” appear once in this string should have 2",
      post("2135517991186141399"),
      { date: "2026-12-22" },
    ),
    official(
      "If the 9vw04 puzzle is the universe. 55 is the big bang.",
      post("2136187565569102010"),
      {
        confirmation: confirmation(
          post("2136188702225576250"),
          "The author calls it more of a directional hint",
        ),
        date: "2026-12-24",
      },
    ),
    official("The final hint for the 9vw04 puzzle…", SUMMIT, { date: "2026-12-26" }),
    official("https://six.9vw04.workers.dev", SUMMIT, { date: "2026-12-26" }),
    official(
      "For the cypherpunks Bitcoin has lost, and for the one who started it all.",
      SUMMIT_PAGE,
    ),
    official("There is a lot more to find 😉", post("2136634606644601145"), {
      date: "2026-12-26",
    }),
    official("Memorial, still more to be found.", post("2136642513872294035"), {
      date: "2026-12-26",
    }),
    official(
      "Not a lot is hidden in the code on this one. Think patterns and angles.",
      post("2136653581478768887"),
      { date: "2026-12-26" },
    ),
    official("Len Len Hal", post("2136657429551349906"), { date: "2026-12-26" }),
    official(
      "It is guess work if you don’t find the correct string to make it from. Anything is guesswork without using the correct method.",
      post("2136659860045582771"),
      { date: "2026-12-26" },
    ),
    official("Not in the site or code itself. But in the words yes.", post("2136692827384062024"), {
      date: "2026-12-26",
    }),
    official(
      "I can’t wait to see who finds the first string on this new page",
      post("2136856393642827847"),
      { date: "2026-12-26" },
    ),
    official("Yes will be the last hint", post("2136858792881262971"), { date: "2026-12-26" }),
    official("Definitely not a quick table.", post("2137240704573493644"), {
      date: "2026-12-27",
    }),
    official(
      "Something along these lines yes. The text in the post aside from the grid is important in many ways.",
      post("2137241576267284504"),
      { date: "2026-12-27" },
    ),
    official(
      "2/ The zero. A WIF can't contain a 0. That's the format, not my opinion. That's exactly why Step 6 tells you to resolve it. The 0 is there on purpose. If an old reply of mine made that unclear, the site is the final word.",
      SIX_POINTS,
      { date: "2026-12-27" },
    ),
    official(
      "3/ You're acting like you have to do all of this by hand. You don't. The table in Step 4 is simple enough for paper. After that, a computer does the heavy math. Your job is to see what goes into it, and everything you need for that is in the original post.",
      SIX_POINTS,
      { date: "2026-12-27" },
    ),
    official(
      '4/ "Only the original post" and "use an algorithm" don\'t contradict each other. The post gives you the information. BSGS is what you do with it. A map doesn\'t stop being a map because you need a car.',
      SIX_POINTS,
      { date: "2026-12-27" },
    ),
  ],
  transactions: [
    funding(
      "6f2b30df09dacd79249bd16e014141bc9747eff9d39094334181942f3294a76b",
      "2021-01-05 09:52:50",
      0.02547616,
    ),
    decrease(
      "82702e8a59babe3ad12ac5c7246f9ea98ad384860c9bbb119a6aeaf184146cb0",
      "2021-10-20 18:11:46",
      0.02032356,
    ),
    increase(
      "9ca459e7e9172f68a17b6e9bbd418ed2f50479168ad2a3241821a2a8ba74e527",
      "2021-11-03 13:51:15",
      0.01928356,
    ),
    decrease(
      "67dbb2436ed6d064b96b5854c31f74856e86152a11a4ea8224bbd3ba78984a21",
      "2024-11-28 10:54:45",
      0.0042,
    ),
  ],
  assets: assets({
    puzzle: "puzzle.jpg",
    hints: [
      "shanks.jpg",
      "rainbow.mp4",
      "table.jpg",
      "bingo.mp4",
      "chains.jpg",
      "mirror.jpg",
      "roll-safe.mp4",
      "indicium.jpg",
      "drive-thru.mp4",
      "words.jpg",
      "seeds.jpg",
      "sight.jpg",
      "newspaper.mp4",
    ],
    sourceUrl: PICTURE,
    digests: [
      digest("puzzle.jpg", "bbcc87598a9a01227b0168ff59ee78544b0481d96805c518c84cc04098adadb4", {
        bytes: 337346,
        url: PICTURE,
        archive:
          "https://web.archive.org/web/20250303015335id_/https://pbs.twimg.com/media/GfS12G-WUAE_Lt2?format=jpg&name=orig",
      }),
      digest("shanks.jpg", "11a3662a732c212bc12b9f96f77291ceda9628a9cf8c65eec9a2e08999bc3bdc", {
        bytes: 45880,
        url: SHANKS,
      }),
      digest("rainbow.mp4", "668c25d21aaf741f2658fed756a85a87494f99ddacb037405df42d4e2f52b67a", {
        bytes: 90838,
        url: RAINBOW,
      }),
      digest("table.jpg", "318cbca20201ec9385a4e5eb436e528db1fd81875a4bfd7484dececbfd9543e7", {
        bytes: 75172,
        url: TABLE,
      }),
      digest("bingo.mp4", "389725f278c766b258f047e3ce32ce185b1ae2a5cdc3728963e4c4c08b3babca", {
        bytes: 72377,
        url: BINGO,
      }),
      digest("chains.jpg", "b22fdabd4f85470a29c4e727adb3c27aaecb1092b99fd48ddc166411f7f0d3a5", {
        bytes: 28772,
        url: CHAINS,
      }),
      digest("mirror.jpg", "96202d06164268e0952b3460fcf7749c6aec1df62a8721273516b29f3a36dc7a", {
        bytes: 220033,
        url: MIRROR,
      }),
      digest("roll-safe.mp4", "fdbd025a483c8ffc8ec1d0556b6602836f7f7294cf96b6c5d5d51d55b7fd56d0", {
        bytes: 40785,
        url: ROLL_SAFE,
      }),
      digest("indicium.jpg", "536414f5761c8e5e0926980cdf52df811bd39f42ff19ed292ee0bd704bb2044b", {
        bytes: 71043,
        url: INDICIUM,
      }),
      digest("drive-thru.mp4", "aef8d6fbe99d232b8148abe749d4f55b303a43ca9befa22b5d357b5d5b347c61", {
        bytes: 6758372,
        url: DRIVE_THRU,
      }),
      digest("words.jpg", "acd7b071fea430c5bf1ae63f7a4cc1e9949f0366bfe126ba7b0e5069f7dd7a82", {
        bytes: 98846,
        url: WORDS,
      }),
      digest("seeds.jpg", "3f79ded4b9022854f78afc4da5a3f122c0082125607be37ee4666a7e1d7bf35b", {
        bytes: 161647,
        url: SEEDS,
      }),
      digest("sight.jpg", "ae9f2c2903dc0c91638f032a51f7e051d0079864fd5a3cb6a982be63f55a7516", {
        bytes: 217908,
        url: SIGHT,
      }),
      digest("newspaper.mp4", "1cc0073a539888c4ee3c726d77af3deee4dc01070073b6e1ac8635c06204414a", {
        bytes: 1912986,
        url: NEWSPAPER,
      }),
      digest("map.html", "3da3aa4f48f154bba3767bf3d474f23c2ef5862a9886d21836ef6bfcee2f0a10", {
        bytes: 30464,
        url: MAP_PAGE,
      }),
      digest("summit.html", "cca497bbe507fb53bece6fc9cf3085eba21cbfec689627f9739c6303af7616a8", {
        bytes: 132589,
        url: SUMMIT_PAGE,
      }),
      digest("memorial.txt", "189b144a7cca3320a9dfbd847974aa17498820c0983e7f405ae0802f6b8d0dfd", {
        bytes: 10443,
      }),
    ],
  }),
});

/** Gem Finder's 9vw04 puzzle, one post on X for 0.02 BTC. */
export class NineVw04Collection extends SingletonCollection {
  /** Stable collection key used in puzzle identifiers. */
  static readonly key = "9vw04";

  /** Who posted the puzzle. */
  static readonly author = party("GemfinderOfX", {
    key: "gemfinderofx",
    kind: PartyKind.Person,
    aliases: ["Gem Finder", "IrrationalLibs"],
    about:
      "Published 9vw04 for Bitcoin in December 2024 and 3point5 for Bitcoin Cash on New Year's Day 2027.",
    profiles: [profile("twitter", "https://x.com/GemfinderOfX")],
    facts: [
      fact(
        "Wrote of having been in Bitcoin for many years and offered 0.02 BTC to whoever finds the private key, all of it within the post.",
        ANNOUNCEMENT,
        { date: "2024-12-21" },
      ),
      fact(
        "Confirmed the key is a WIF and named Daniel Shanks, the creator of baby step giant step, as a very important hint.",
        ADDITIONAL,
        { date: "2025-01-13" },
      ),
      fact(
        "Posted a clue about every Nth character and a possible fixed interval skip cipher.",
        post("2027938957112279215"),
        { date: "2026-03-01" },
      ),
      fact(
        "Said building the puzzle took about three months, by hand, and that a solve was expected within 6 to 12 months.",
        post("2134378289288593558"),
        { date: "2026-12-19" },
      ),
      fact(
        "Posted the promised map, a site at 9vw04.9vw04.workers.dev, and said all hints from the original post remain correct.",
        MAP,
        { date: "2026-12-19" },
      ),
      fact("Posted Summit, a page at six.9vw04.workers.dev, as the final hint.", SUMMIT, {
        date: "2026-12-26",
      }),
      fact(
        "Wrote that the keys of the prize wallet are burned and can only be found in the puzzle.",
        post("2137301529187188781"),
        { date: "2026-12-27" },
      ),
      fact(
        "Said the puzzle was tested twice before it went live, both times getting the keys.",
        post("2137313898093334884"),
        { date: "2026-12-27" },
      ),
      fact("Launched five Bitcoin Cash puzzles on Orbit.", post("2139074216544911758"), {
        date: "2027-01-01",
      }),
      fact(
        "Listed both puzzle sites under their names, 9vw04 and 3point5.",
        post("2139099820954661141"),
        {
          date: "2027-01-01",
        },
      ),
      fact("Announced a top-up for Neptune after three claims.", post("2139083861342699617"), {
        date: "2027-01-01",
      }),
      fact(
        "Said the same person took Mars and Saturn but didn't know who took Mercury.",
        post("2139163405265334427"),
        { date: "2027-01-02" },
      ),
      fact("Replied “Nice!” to OVERR1DE's first Mars post.", post("2139173522295701870"), {
        date: "2027-01-02",
      }),
    ],
  });

  /** Every puzzle in this collection. */
  static readonly puzzles = [gemfinderOfX9vw04];

  /** Builds the canonical collection. */
  constructor() {
    super(NineVw04Collection.key, NineVw04Collection.author, {
      puzzles: NineVw04Collection.puzzles,
    });
  }
}

/** Canonical collection instance. */
export const nineVw04 = new NineVw04Collection();
