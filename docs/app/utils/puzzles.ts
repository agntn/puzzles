import { collectionKeys, Status } from "@agntn/puzzles";

/**
 * Icon, title, chains and one sample id per collection. Everything else comes from the library at
 * render time. The chain list is written down because the OG templates render without loading a
 * record.
 */
const PRESENTATION: Readonly<
  Record<
    string,
    {
      readonly icon: string;
      readonly title: string;
      readonly sample: string;
      readonly chains: readonly string[];
      readonly blurb: string;
    }
  >
> = {
  weave: {
    icon: "i-token-ar",
    title: "Puzzle Weave",
    sample: "weave/3",
    chains: ["arweave", "ethereum"],
    blurb: "Tiamat's weave puzzles on the permaweb. Prizes in AR, ETH and one DAI bounty.",
  },
  bits: {
    icon: "i-lucide-binary",
    title: "Bitcoin puzzle transaction",
    sample: "bits/71",
    chains: ["bitcoin"],
    blurb: "256 addresses with keys of 1 to 256 bits. The one everybody scans.",
  },
  ballet: {
    icon: "i-lucide-wallet",
    title: "Ballet wallets",
    sample: "ballet/AA007448",
    chains: ["bitcoin"],
    blurb: "Three BIP38 encrypted keys printed on physical wallets.",
  },
  bitaps: {
    icon: "i-lucide-split",
    title: "Bitaps mnemonic challenge",
    sample: "bitaps",
    chains: ["bitcoin"],
    blurb: "A 3 of 5 secret sharing scheme with two shares published.",
  },
  bitimage: {
    icon: "i-lucide-camera",
    title: "Bitimage",
    sample: "bitimage/kitten",
    chains: ["bitcoin"],
    blurb: "Seeds hashed out of photographs.",
  },
  "book-quiz": {
    icon: "i-lucide-book-open",
    title: "7 million book quiz",
    sample: "book-quiz",
    chains: ["bitcoin"],
    blurb:
      "Seven questions about a campaign book, one hour to sweep it. The deadline won and the author took the prize back.",
  },
  "cipher-in-circles": {
    icon: "i-lucide-circle-dot",
    title: "Cipher in Circles",
    sample: "cipher-in-circles",
    chains: ["ethereum"],
    blurb:
      "An Ethereum wallet's seed hides in a 90 second clip. Which circle tells you how to read the others?",
  },
  "coin-artist": {
    icon: "i-lucide-flame",
    title: "TORCHED H34R7S Bitcoin Puzzle",
    sample: "coin-artist/torched-h34r7s",
    chains: ["bitcoin"],
    blurb: "TORCHED H34R7S. A Bitcoin key painted into flames and decoded in 2018.",
  },
  "coin-games": {
    icon: "i-lucide-banknote",
    title: "Coin_Games weekly banknote puzzles",
    sample: "coin-games/2",
    chains: ["bitcoin"],
    blurb:
      "Banknotes stuffed with skulls, lions and statues, a few thousand sats each. Every prize emptied by somebody who never said how.",
  },
  "crypto-puzzles": {
    icon: "i-lucide-square-play",
    title: "Crypto Puzzles on YouTube",
    sample: "crypto-puzzles/1",
    chains: ["ethereum"],
    blurb:
      "Two pairs of short videos with a raw Ether key in the footage. The first was gone within seven hours of its part 2. The second has sat on 0.05 ETH since 2018.",
  },
  dug: {
    icon: "i-lucide-graduation-cap",
    title: "Dug's Student Treasure Hunt",
    sample: "dug/2025-1",
    chains: ["bitcoin"],
    blurb: "Twelve lecture words, three Bitcoin prizes. A better reason to take notes.",
  },
  genesis: {
    icon: "i-lucide-blocks",
    title: "Genesis Block Wallet Puzzle",
    sample: "genesis",
    chains: ["bitcoin"],
    blurb:
      "Two keys hidden in Genesis block data, and the PBKDF2 rounds hidden in its timestamp. Solved.",
  },
  "great-riddle": {
    icon: "i-lucide-pen-tool",
    title: "The Great Riddle",
    sample: "great-riddle",
    chains: ["bitcoin"],
    blurb:
      "A seed of 24 words hidden one by one in the original ballpoint drawings of the Genesis Collection. Prints carry nothing, and the 25th word comes from the artist.",
  },
  grycoin: {
    icon: "i-lucide-thermometer-sun",
    title: "Grycoin chain",
    sample: "grycoin/2",
    chains: ["bitcoin"],
    blurb:
      "Quizchain under a new name, and over within a week. Block 1 was claimed before its post went up, block 2 with a solution its own author admits not knowing.",
  },
  gsmg: {
    icon: "i-lucide-rabbit",
    title: "GSMG.io puzzle",
    sample: "gsmg",
    chains: ["bitcoin"],
    blurb: "A multi phase image puzzle. The prize has been halved twice.",
  },
  "hash-collision": {
    icon: "i-lucide-hash",
    title: "Hash collision bounties",
    sample: "hash-collision/sha1",
    chains: ["bitcoin"],
    blurb: "Peter Todd's P2SH scripts that pay for a collision. SHA-1 fell in 2017.",
  },
  "hunting-time": {
    icon: "i-lucide-book-key",
    title: "Hunting Time seed phrase hunt",
    sample: "hunting-time",
    chains: ["bitcoin"],
    blurb:
      "A seed phrase hidden in a thriller. Most words were times in the plot, and the title was the biggest clue. Claimed in seven weeks.",
  },
  iamabananaamaa: {
    icon: "i-lucide-file-image",
    title: "IAMABananaAMAA's puzzles",
    sample: "iamabananaamaa/gif",
    chains: ["bitcoin"],
    blurb:
      "Two puzzles from the first night of r/bitcoinpuzzles. A ZIP after the last byte of a GIF, then a Caesar riddle whose key needed no shift at all.",
  },
  "80-bit": {
    icon: "i-lucide-timer",
    title: "kTimesG's 80-bit key challenge",
    sample: "80-bit",
    chains: ["bitcoin"],
    blurb:
      "80 unknown bits in a 511-bit key. The public key only ever showed up in the mempool. Taken 39 minutes in.",
  },
  "9vw04": {
    icon: "i-lucide-rainbow",
    title: "Gem Finder's 9vw04 puzzle",
    sample: "9vw04",
    chains: ["bitcoin"],
    blurb:
      "One tweet, five characters and a grid of letters and digits in five colours. Everything for the WIF is in the post, the author says. Rainbows, not so much.",
  },
  "3point5": {
    icon: "i-lucide-orbit",
    title: "3point5",
    sample: "3point5/neptune",
    chains: ["bitcoincash"],
    blurb:
      "Five planets carry Bitcoin Cash. An old rover does the talking on Mars. Neptune has just one word for you.",
  },
  "ledger-donjon": {
    icon: "i-lucide-scissors",
    title: "Ledger Donjon CTF",
    sample: "ledger-donjon/scissors-secret-sharing",
    chains: ["bitcoin"],
    blurb:
      "Scissors Secret Sharing. Twelve BIP39 words, ten out of order. CTF points, not a BTC prize.",
  },
  "liberte-guidant-le-peuple": {
    icon: "i-lucide-brush",
    title: "La Liberté guidant le peuple 2019",
    sample: "liberte-guidant-le-peuple",
    chains: ["bitcoin"],
    blurb:
      "Delacroix repainted with yellow vests on a wall in Paris. Half the seed hides in coloured strokes, half glows under black light, all of it in French. Claimed six days in.",
  },
  luckylurker: {
    icon: "i-lucide-vault",
    title: "LuckyLurker Bitcoin Vault puzzles",
    sample: "luckylurker/vault-1",
    chains: ["bitcoin"],
    blurb: "Paul Jones’s two Bitcoin Vaults. The first solved, the second funded with 1 BTC.",
  },
  "doges-gambit": {
    icon: "i-lucide-chess-knight",
    title: "Doge's Gambit",
    sample: "doges-gambit/doge",
    chains: ["ethereum", "dogecoin"],
    blurb:
      "A chess board with coins for pieces, sixteen frames and two keys in one clip. The 10,000 DOGE went from about $50 to a few thousand dollars while nobody could read it.",
  },
  mineshop: {
    icon: "i-lucide-youtube",
    title: "The 10 ETH challenge",
    sample: "mineshop",
    chains: ["ethereum"],
    blurb:
      "Six seed words in a video, six in the blog post it links to. The announcement credits the 10 ETH to an anonymous sponsor.",
  },
  mini: {
    icon: "i-lucide-puzzle",
    title: "RetiredCoder's mini-puzzles",
    sample: "mini/3",
    chains: ["bitcoin", "bitcoincash"],
    blurb:
      "Seven small riddles on Bitcointalk. Four replay a solved puzzle key for the Bitcoin Cash still on its address, three put 0.01 BTC on a fresh key.",
  },
  "move-over-brokers": {
    icon: "i-lucide-book-open",
    title: "Move Over Brokers treasure hunt",
    sample: "move-over-brokers/en-easy-1",
    chains: ["bitcoin"],
    blurb:
      "Twelve keys hidden in a blockchain book and its Italian translation. One answer is Sherlock Holmes's address, another is printed only on the back cover.",
  },
  "movie-enigma": {
    icon: "i-lucide-clapperboard",
    title: "Bitcoin Movie Enigma",
    sample: "movie-enigma",
    chains: ["bitcoin"],
    blurb:
      "34 film stills, one BIP39 word each, ten intruders. Solved in 2026 with a phrase whose checksum fails.",
  },
  "natasha-otomoski": {
    icon: "i-lucide-text-cursor-input",
    title: "Natasha Otomoski puzzle, 1 BTC",
    sample: "natasha-otomoski",
    chains: ["bitcoin"],
    blurb:
      "One question, 32 characters of plain text as the private key. Someone typed the right eight words seven months later and never said how.",
  },
  oobit: {
    icon: "i-lucide-image",
    title: "Oobit Challenge",
    sample: "oobit",
    chains: ["bitcoin"],
    blurb: "Mestre Caçatal gives away the wallet path. The twelve words are another matter.",
  },
  "pep-puzzles": {
    icon: "i-lucide-pi",
    title: "PEP Puzzles",
    sample: "pep-puzzles/6-2",
    chains: ["pepecoin"],
    blurb: "One picture in puzzle 6 pays four times. Each wallet takes a different answer.",
  },
  rushwallet: {
    icon: "i-lucide-brain",
    title: "RushWallet contest",
    sample: "rushwallet/1",
    chains: ["bitcoin"],
    blurb: "Thirty brainwallets from 2014. Almost all cracked since.",
  },
  "brave-new-world": {
    icon: "i-lucide-cctv",
    title: "Brave New World",
    sample: "brave-new-world",
    chains: ["bitcoin"],
    blurb:
      "All of 2020 in one collage, runes included. Find the seed phrase, says the picture. Six years on, the 0.2 BTC is still there.",
  },
  bitaddress: {
    icon: "i-lucide-hammer",
    title: "Brute force and the coins are yours",
    sample: "bitaddress",
    chains: ["bitcoin"],
    blurb:
      "A paper wallet whose owner forgot the BIP38 passphrase and gave the coins to whoever guesses it. Probably three old passwords glued together. Good luck, q didn't have any.",
  },
  "wealth-in-poetry": {
    icon: "i-lucide-feather",
    title: "Securing Wealth in Poetry",
    sample: "wealth-in-poetry",
    chains: ["bitcoin"],
    blurb:
      "An essay on hiding seed phrases in stories, with a real one hidden in the essay. You've read every word, it says. The 0.03 BTC is still there.",
  },
  "path-to-greatness": {
    icon: "i-lucide-gamepad-2",
    title: "Path to Greatness",
    sample: "path-to-greatness",
    chains: ["litecoin"],
    blurb:
      "A parkour game demo hid a Litecoin treasure hunt. Eight deposits went in. One transaction took the lot.",
  },
  phy: {
    icon: "i-lucide-flower",
    title: "kTimesG's Phy Challenge",
    sample: "phy",
    chains: ["bitcoin"],
    blurb:
      "A signed forum post, a signature the author's cat cut one character short, and grey emojis spiralling around a gold coin. The signature gives up the address. The key behind it, and 800,000 sats, nobody has found yet.",
  },
  "picture-puzzle": {
    icon: "i-lucide-scan-qr-code",
    title: "1 mBTC picture puzzle",
    sample: "picture-puzzle",
    chains: ["bitcoin"],
    blurb:
      "A directory, an eye, the letter O and a QR code: a page on directory.io and the 36th key down. Claimed five hours in.",
  },
  "powerful-moss": {
    icon: "i-lucide-sprout",
    title: "Powerful Moss",
    sample: "powerful-moss",
    chains: ["base"],
    blurb:
      "Twelve songs on Donkey Kong Country 2 soundfonts and a twelve-word seed somewhere in them. The prize sat in a contract on Base that opened only for the wallet the seed derives, until somebody opened it in October 2026.",
  },
  "proof-of-writing": {
    icon: "i-lucide-pen-line",
    title: "Building an awesome eCash community",
    sample: "proof-of-writing",
    chains: ["ecash"],
    blurb:
      "An essay on what makes a crypto community, with a Cashtab seed on its diagonal: word one of one paragraph, word two of the next. 30 million XEC by the time it fell.",
  },
  quizchain: {
    icon: "i-lucide-link",
    title: "Quizchain",
    sample: "quizchain/1",
    chains: ["bitcoin"],
    blurb:
      "A quiz answer plus a piece of the previous block's key, hashed into a wallet. The chain ran from April to July 2019, one block at a time.",
  },
  quizchain2: {
    icon: "i-lucide-repeat",
    title: "Quizchain2",
    sample: "quizchain2/1",
    chains: ["bitcoin"],
    blurb:
      "The quizchain's second run, from May 2019. Most blocks stand alone now, an answer and a TOMI field hashed with MD5, and by block 6 the thread is arguing about scripts versus humans.",
  },
  "real-big-block": {
    icon: "i-lucide-book-open-text",
    title: "Quizchain Real Big Block",
    sample: "real-big-block",
    chains: ["bitcoin"],
    blurb:
      "777 mBTC for the final version of a Wattpad chapter, line breaks and all. The author once rated the odds below humanity passing the reverse Turing test, and so far that holds.",
  },
  "satoshi-birthday-quiz": {
    icon: "i-lucide-cake",
    title: "Satoshi birthday 7 million quiz",
    sample: "satoshi-birthday-quiz",
    chains: ["bitcoin"],
    blurb:
      "Seven questions about Bitcoin history, hashed into a brainwallet. Swept five hours after it was funded.",
  },
  "satoshi-maze": {
    icon: "i-lucide-route",
    title: "Satoshi-Maze, Phemex 2.1 BTC puzzle",
    sample: "satoshi-maze",
    chains: ["bitcoin"],
    blurb:
      "Satoshi drawn as a maze by an exchange. Nobody beat the deadline, so the designer published the key: a prime from e times two Base58 words read little endian.",
  },
  "school-of-bitcoin": {
    icon: "i-lucide-id-card",
    title: "School of Bitcoin business card",
    sample: "school-of-bitcoin",
    chains: ["bitcoin"],
    blurb:
      "A million sats behind a business card, shown once the account hit 2000 followers. Morse, Wingdings and three QR codes on one side, and the coins haven't moved since October 2024.",
  },
  "seed-phrase": {
    icon: "i-lucide-calendar-days",
    title: "seed-phrase.com",
    sample: "seed-phrase",
    chains: ["bitcoin"],
    blurb:
      "A poem, a JAZZ crowd and a box that changes colour with the video speed. The clues stopped in August 2024. The 0.01 BTC moved on New Year's Day 2027.",
  },
  "smith-lyle-moore": {
    icon: "i-lucide-disc-3",
    title: "Smith, Lyle & Moore treasure hunts",
    sample: "smith-lyle-moore/born-to-be-wild",
    chains: ["bitcoin"],
    blurb:
      "An indie band spent its ad budget on bitcoin and hid it behind riddles on its own website. The moon trip ended in Morse and a password called supernova. The sea voyage ended with a failed checksum.",
  },
  "trivia-brainwallet": {
    icon: "i-lucide-lightbulb",
    title: "Brainwallet puzzle, 0.04 BTC",
    sample: "trivia-brainwallet",
    chains: ["bitcoin"],
    blurb:
      "Twelve riddles from patents to chess to a ham deal, typed into brainwallet.io as a passphrase and a salt. Swept six hours after the post.",
  },
  teikhos: {
    icon: "i-lucide-shield",
    title: "TeikhosBounty",
    sample: "teikhos/4",
    chains: ["ethereum"],
    blurb:
      "Five Ethereum contracts that want a public key nobody published. Four can pay, and one did in 2026, with a key a failed attempt left on chain four years earlier.",
  },
  "walking-banks": {
    icon: "i-lucide-dna",
    title: "Walking Banks seed hunt",
    sample: "walking-banks/2",
    chains: ["bitcoin"],
    blurb:
      "A thriller whose murder victims carry a seed phrase in their DNA, and a real one hidden in the book. Four words decode on page 122. The other twenty, and 800,000 sats, are still out there.",
  },
  warp: {
    icon: "i-lucide-key-round",
    title: "WarpWallet challenges",
    sample: "warp/challenge-1",
    chains: ["bitcoin"],
    blurb: "Keybase's scrypt brainwallet challenges from 2013 to 2016.",
  },
  wickex: {
    icon: "i-lucide-audio-waveform",
    title: "Wickex's YouTube puzzle",
    sample: "wickex/youtube",
    chains: ["bitcoin"],
    blurb:
      "Hex that spells a YouTube link, Morse in the audio, a passphrase in a spectrogram. Swept 46 minutes in, sent back, swept again.",
  },
  zden: {
    icon: "i-lucide-image",
    title: "Zden's puzzles",
    sample: "zden/decred-janus",
    chains: ["bitcoin", "ethereum", "litecoin", "decred"],
    blurb: "Pictures with keys in them, on four chains. Level HALV fell last.",
  },
};

export interface CollectionEntry {
  readonly key: string;
  readonly to: string;
  readonly icon: string;
  readonly title: string;
  readonly sample: string;
  readonly chains: readonly string[];
  readonly blurb: string;
}

/** The built-in collections in manifest order. Nothing loads here: the keys come from the manifest. */
export const COLLECTIONS: readonly CollectionEntry[] = collectionKeys().map((key) => {
  const presentation = PRESENTATION[key];
  if (presentation === undefined) {
    throw new Error(`No presentation for collection ${key}`);
  }
  return { key, to: `/collections/${key}`, ...presentation };
});

export function collectionEntry(key: string): CollectionEntry | undefined {
  return COLLECTIONS.find((entry) => entry.key === key);
}

/** Chain icons come from the monochrome token set, the same as everywhere else in agntn. */
export const CHAIN_ICONS: Readonly<Record<string, string>> = {
  arweave: "i-token-ar",
  base: "i-token-base",
  bitcoin: "i-token-btc",
  bitcoincash: "i-token-bch",
  decred: "i-token-dcr",
  dogecoin: "i-token-doge",
  ecash: "i-token-xec",
  ethereum: "i-token-eth",
  litecoin: "i-token-ltc",
  monero: "i-token-xmr",
};

/** The status values the list tool and the CLI accept. */
export const STATUSES: readonly string[] = Object.values(Status);
