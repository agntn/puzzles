import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import { describe, expect, expectTypeOf, it, vi } from "vite-plus/test";
import { eightyBit, EightyBitCollection } from "../../src/collections/80-bit.ts";
import { ThreePointFiveCollection } from "../../src/collections/3point5.ts";
import { NineVw04Collection } from "../../src/collections/9vw04.ts";
import { bits, BitsCollection } from "../../src/collections/bits.ts";
import { BalletCollection } from "../../src/collections/ballet.ts";
import { BitaddressCollection } from "../../src/collections/bitaddress.ts";
import { BitapsCollection } from "../../src/collections/bitaps.ts";
import { BitimageCollection } from "../../src/collections/bitimage.ts";
import { BookQuizCollection } from "../../src/collections/book-quiz.ts";
import { BraveNewWorldCollection } from "../../src/collections/brave-new-world.ts";
import { CipherInCirclesCollection } from "../../src/collections/cipher-in-circles.ts";
import { CoinArtistCollection } from "../../src/collections/coin-artist.ts";
import { CoinGamesCollection } from "../../src/collections/coin-games.ts";
import { CryptoPuzzlesCollection } from "../../src/collections/crypto-puzzles.ts";
import { DogesGambitCollection } from "../../src/collections/doges-gambit.ts";
import { DugCollection } from "../../src/collections/dug.ts";
import { GenesisCollection } from "../../src/collections/genesis.ts";
import { GreatRiddleCollection } from "../../src/collections/great-riddle.ts";
import { GrycoinCollection } from "../../src/collections/grycoin.ts";
import { GsmgCollection } from "../../src/collections/gsmg.ts";
import { HashCollisionCollection } from "../../src/collections/hash-collision.ts";
import { HuntingTimeCollection } from "../../src/collections/hunting-time.ts";
import { iAmABananaAmaa, IAmABananaAmaaCollection } from "../../src/collections/iamabananaamaa.ts";
import { LedgerDonjonCollection } from "../../src/collections/ledger-donjon.ts";
import { LiberteGuidantLePeupleCollection } from "../../src/collections/liberte-guidant-le-peuple.ts";
import { LuckyLurkerCollection } from "../../src/collections/luckylurker.ts";
import { MineshopCollection } from "../../src/collections/mineshop.ts";
import { mini, MiniCollection } from "../../src/collections/mini.ts";
import { MoveOverBrokersCollection } from "../../src/collections/move-over-brokers.ts";
import { MovieEnigmaCollection } from "../../src/collections/movie-enigma.ts";
import { NatashaOtomoskiCollection } from "../../src/collections/natasha-otomoski.ts";
import { OobitCollection } from "../../src/collections/oobit.ts";
import { PathToGreatnessCollection } from "../../src/collections/path-to-greatness.ts";
import { PepPuzzlesCollection } from "../../src/collections/pep-puzzles.ts";
import { PhyCollection } from "../../src/collections/phy.ts";
import { PicturePuzzleCollection } from "../../src/collections/picture-puzzle.ts";
import { PowerfulMossCollection } from "../../src/collections/powerful-moss.ts";
import { ProofOfWritingCollection } from "../../src/collections/proof-of-writing.ts";
import { quizchain, QuizchainCollection } from "../../src/collections/quizchain.ts";
import { Quizchain2Collection } from "../../src/collections/quizchain2.ts";
import { RealBigBlockCollection } from "../../src/collections/real-big-block.ts";
import { rushwallet, RushwalletCollection } from "../../src/collections/rushwallet.ts";
import { SatoshiBirthdayQuizCollection } from "../../src/collections/satoshi-birthday-quiz.ts";
import { SatoshiMazeCollection } from "../../src/collections/satoshi-maze.ts";
import { SchoolOfBitcoinCollection } from "../../src/collections/school-of-bitcoin.ts";
import { SeedPhraseCollection } from "../../src/collections/seed-phrase.ts";
import { SmithLyleMooreCollection } from "../../src/collections/smith-lyle-moore.ts";
import { teikhos, TeikhosCollection } from "../../src/collections/teikhos.ts";
import { TriviaBrainwalletCollection } from "../../src/collections/trivia-brainwallet.ts";
import { WalkingBanksCollection } from "../../src/collections/walking-banks.ts";
import { WarpCollection } from "../../src/collections/warp.ts";
import { WealthInPoetryCollection } from "../../src/collections/wealth-in-poetry.ts";
import { weave, WeaveCollection } from "../../src/collections/weave.ts";
import { wickex, WickexCollection } from "../../src/collections/wickex.ts";
import { ZdenCollection } from "../../src/collections/zden.ts";
import {
  all,
  type AnyCollection,
  authors,
  builtins,
  Collection,
  collectionKeys,
  collections,
  collectionSummaries,
  community,
  confirmation,
  dataset,
  datasetCollections,
  dataVersion,
  get,
  getAuthor,
  getCollection,
  getSolver,
  hasCollection,
  NamedCollection,
  NumericCollection,
  official,
  p2pkh,
  party,
  puzzle,
  PuzzleNotFoundError,
  type PuzzleQuery,
  requireAuthor,
  requireCollection,
  requirePuzzle,
  requireSolver,
  selectPuzzles,
  SingletonCollection,
  solvers,
  stats,
  Status,
} from "../../src/index.ts";
import { prizeTotals } from "../../src/core/puzzle.ts";

const concreteClasses = [
  EightyBitCollection,
  NineVw04Collection,
  ThreePointFiveCollection,
  BalletCollection,
  BitaddressCollection,
  BitapsCollection,
  BitimageCollection,
  BitsCollection,
  BookQuizCollection,
  BraveNewWorldCollection,
  CipherInCirclesCollection,
  CoinArtistCollection,
  CoinGamesCollection,
  CryptoPuzzlesCollection,
  DogesGambitCollection,
  DugCollection,
  GenesisCollection,
  GreatRiddleCollection,
  GrycoinCollection,
  GsmgCollection,
  HashCollisionCollection,
  HuntingTimeCollection,
  IAmABananaAmaaCollection,
  LedgerDonjonCollection,
  LiberteGuidantLePeupleCollection,
  LuckyLurkerCollection,
  MineshopCollection,
  MiniCollection,
  MoveOverBrokersCollection,
  MovieEnigmaCollection,
  NatashaOtomoskiCollection,
  OobitCollection,
  PathToGreatnessCollection,
  PepPuzzlesCollection,
  PhyCollection,
  PicturePuzzleCollection,
  PowerfulMossCollection,
  ProofOfWritingCollection,
  QuizchainCollection,
  Quizchain2Collection,
  RealBigBlockCollection,
  RushwalletCollection,
  SatoshiBirthdayQuizCollection,
  SatoshiMazeCollection,
  SchoolOfBitcoinCollection,
  SeedPhraseCollection,
  SmithLyleMooreCollection,
  TeikhosCollection,
  TriviaBrainwalletCollection,
  WalkingBanksCollection,
  WarpCollection,
  WealthInPoetryCollection,
  WeaveCollection,
  WickexCollection,
  ZdenCollection,
] as const;

describe("lazy collection registry", () => {
  it("answers keys and aliases from the manifest without loading a collection", () => {
    expect(collectionKeys()).toEqual(concreteClasses.map((CollectionClass) => CollectionClass.key));
    expect(hasCollection("peter_todd")).toBe(true);
    expect(hasCollection("warpwallet")).toBe(true);
    expect(hasCollection("b1000")).toBe(true);
    expect(hasCollection("nope")).toBe(false);
  });

  it("loads one concrete subclass instance per collection, in manifest order", async () => {
    const registered = await collections();

    expect(registered).toHaveLength(concreteClasses.length);
    for (const [index, CollectionClass] of concreteClasses.entries()) {
      expect(registered[index]).toBeInstanceOf(Collection);
      expect(registered[index]).toBeInstanceOf(CollectionClass);
      expect(registered[index]?.key).toBe(CollectionClass.key);
      expect(CollectionClass.puzzles.length).toBeGreaterThan(0);
    }
    expect(await collections()).toBe(registered);
  });

  it("lists every collection module in the manifest and loads the matching instance", async () => {
    /* A collection written but never added to the manifest is the failure mode of a lazy registry. */
    const modules = readdirSync(new URL("../../src/collections/", import.meta.url))
      .filter((entry) => entry.endsWith(".ts") && entry !== "index.ts")
      .map((entry) => entry.slice(0, -3))
      .sort();

    expect(builtins.map((entry) => entry.key).sort()).toEqual(modules);
    for (const entry of builtins) {
      expect((await entry.load()).key).toBe(entry.key);
    }
  });

  it("keeps TORCHED H34R7S's advertised prize separate from its claim", async () => {
    const puzzle = await requirePuzzle("coin-artist/torched-h34r7s");
    expect(puzzle.address().value).toBe("1FLAMEN6rq2BqMnkUmsJBqCGWdwgVKcegd");
    expect(puzzle.pubkey()?.format).toBe("uncompressed");
    expect(puzzle.status()).toBe(Status.Solved);
    expect(puzzle.startedAt()).toBe("2015-04-03");
    expect(puzzle.prize()).toBe(4.87);
    expect(puzzle.solvedAt()).toBe("2018-02-01 15:09:42");
    expect(puzzle.transactions()).toEqual([
      {
        tx_type: "claim",
        txid: "cb0156faa1716186b96f7e668a59204061a3419a746810ce151052d2860ac7cf",
        date: "2018-02-01 15:09:42",
        amount: 5.001337,
      },
    ]);
    expect(puzzle.solver()).toBeUndefined();
    expect(puzzle.assetPath()).toBe("assets/coin-artist/torched-h34r7s/puzzle.jpg");
    expect(puzzle.assetLinks().map((asset) => asset.path)).toEqual([
      "assets/coin-artist/torched-h34r7s/puzzle.jpg",
      "assets/coin-artist/torched-h34r7s/solution.md",
    ]);
  });

  it("credits Level 4's published solution without adopting its example WIF", async () => {
    const puzzle = await requirePuzzle("zden/level-4");
    const credit = {
      key: "mmorsl",
      name: "mmorsl",
      profiles: [{ name: "steemit", url: "https://steemit.com/@mmorsl" }],
      facts: [
        {
          source:
            "https://steemit.com/bitcoin/@mmorsl/solution-of-the-bitcoin-crypto-puzzle-level-4-by-zden",
        },
      ],
    };
    expect(puzzle.solver()).toMatchObject(credit);
    expect(puzzle.toJSON().solver).toMatchObject(credit);
    expect(puzzle.assets()).toMatchObject({
      puzzle: "level-4/puzzle.png",
      solution: "level-4/solution.md",
      source_url: "https://crypto.haluska.sk/crypto4.png",
    });
    expect(puzzle.assetLinks().map((asset) => asset.path)).toEqual([
      "assets/zden/level-4/puzzle.png",
      "assets/zden/level-4/solution.md",
    ]);
    expect(puzzle.key()).toBeUndefined();
    expect(puzzle.hasPrivateKey()).toBe(false);
  });

  it("records the seed-phrase payout without treating the public key as a solution", async () => {
    const puzzle = await requirePuzzle("seed-phrase");
    expect(puzzle.status()).toBe(Status.Claimed);
    expect(puzzle.prize()).toBe(0.01);
    expect(puzzle.claimTransaction()).toEqual({
      tx_type: "claim",
      txid: "e2e1c84e84faa0e1a0edb678b9657b7c1fa998c5b03c8126bdecab84a2c9619c",
      date: "2027-01-01 00:55:28",
      amount: 0.00999644,
    });
    expect(puzzle.pubkey()?.format).toBe("compressed");
    expect(puzzle.hasPrivateKey()).toBe(false);
  });

  it("distinguishes the Path to Greatness prize from the payout after fees", async () => {
    const puzzle = await requirePuzzle("path-to-greatness");
    expect(puzzle.status()).toBe(Status.Claimed);
    expect(puzzle.prize()).toBe(3.02608794);
    expect(puzzle.transactions().at(-1)).toEqual({
      tx_type: "claim",
      txid: "5cd40c1cd776ab84aadd922d5339c73a22af7efd649c7174824f0d838e48297a",
      date: "2026-12-28 06:32:44",
      amount: 3.02459893,
    });
    expect(puzzle.pubkey()?.format).toBe("uncompressed");
    expect(puzzle.hasPrivateKey()).toBe(false);
  });

  it("keeps the Genesis announcement and the two cosigner seeds its published solve gives", async () => {
    const puzzle = await requirePuzzle("genesis");
    expect(await requireCollection("genesis")).toBeInstanceOf(SingletonCollection);
    expect(puzzle.address()).toEqual({
      kind: "p2wsh",
      value: "bc1qfkhx02v89u2qyyyljeczw6hu9sr437y44t7ae5yf09thrdukfqesnjg2wj",
      witness_script:
        "5221027b497b1d82986ebe11bca71108ca43446c00edb069cc839638a0b7652913090621033614b02e8e3aeeed9e14ac67839f85d54b694eafd91ca07f1afeb06510832ec152ae",
    });
    expect(puzzle.startedAt()).toBe("2026-08-22 19:45:38");
    expect(puzzle.preGenesis()).toBe(true);
    expect(puzzle.toJSON().pre_genesis).toBe(true);
    expect(puzzle.status()).toBe(Status.Solved);
    expect(puzzle.prize()).toBe(0.0094654);
    expect(puzzle.solvedAt()).toBe("2026-10-17 03:40:20");
    expect(puzzle.keyData()?.cosigners?.map((cosigner) => cosigner.seed?.rounds)).toEqual([
      181_505, 200_913,
    ]);
    expect(puzzle.hasDerivedKey()).toBe(false);
    expect(puzzle.pubkey()).toBeUndefined();
    expect(puzzle.transactions()).toEqual([
      {
        tx_type: "funding",
        txid: "e2aaa928a965ee02b9c9a76227383113a62f350701a18d7792372712ce501ac7",
        date: "2026-08-22 02:45:22",
        amount: 0.0002,
      },
      {
        tx_type: "increase",
        txid: "b691de3657880d9a1eabd2783b1a9fa8c5313ced338495bf10e85727012d7a77",
        date: "2026-08-22 19:45:38",
        amount: 0.00005,
      },
      {
        tx_type: "claim",
        txid: "1c70c4745fad5bf891b9ee2a9f8b0b5cd3f328eb847eb09c9bebb92f5f7e900b",
        date: "2026-10-17 03:40:20",
        amount: 0.0094654,
      },
      {
        tx_type: "sweep",
        txid: "4b2d29ec21e2c9a37dae5ca7ddc49d6f34b0efbf4b0aa1afed6405dec8067b78",
        date: "2026-10-17 10:29:04",
        amount: 0.0000068,
      },
      {
        tx_type: "sweep",
        txid: "d25aa1b7ada019b01ee3228f667d2881f47d7b53492d7b46b836743c1d7062f5",
        date: "2026-10-17 18:03:12",
        amount: 0.000004,
      },
    ]);
    expect(puzzle.hints()).toHaveLength(45);
    expect(puzzle.hints()[0]?.source).toBe(puzzle.sourceUrl());
    expect(puzzle.hints().at(-1)?.date).toBe("2026-10-17");
    expect(puzzle.hints().at(-1)?.confirmation?.description).toContain(
      "31ad65376dafa211080f4315cc2d84e947f7cab8242396586787ef1f7853aad1",
    );
    expect(puzzle.hints().some((hint) => hint.text === "It's a 128-bit digest.")).toBe(true);
    expect(
      puzzle.hints().some((hint) => hint.text.startsWith("BIP39: 12 words; Passphrase: Y;")),
    ).toBe(true);
    expect(puzzle.hints().some((hint) => hint.text.startsWith("1) Y; cut -b N-M:"))).toBe(true);
    expect(puzzle.hints().some((hint) => hint.text.startsWith("How many keys,"))).toBe(false);
    expect(puzzle.hints().some((hint) => hint.text.startsWith("Shape only,"))).toBe(false);
    expect(puzzle.hints().some((hint) => hint.text === "1) host; 2) b7f4182b")).toBe(true);
    expect(puzzle.hints().some((hint) => hint.text.startsWith("We tested 1.8M"))).toBe(false);
  });

  it("keeps the published Genesis recipe as the announcement's answer, with an address solver", async () => {
    const puzzle = await requirePuzzle("genesis");
    const [announcement] = puzzle.hints();
    expect(announcement?.answer?.source).toBe(
      "https://github.com/floflo777/open-crypto-puzzles/pull/44",
    );
    expect(announcement?.answer?.text).toContain("PBKDF2-HMAC-SHA512 runs 181505 rounds");
    expect(puzzle.hints().at(-1)?.text).toBe("1) e4caa034; 2) 9fb54bad; 3) 3bc42789.");
    expect(puzzle.solver()?.key).toBe("schum");
    expect(puzzle.solver()?.addresses).toEqual(["bc1qdu8mh9qjtjhy89mvhmcgf66ul6ld92rdr6qzad"]);
    expect(GenesisCollection.author.name).toBe("CaesarCoder");
  });

  it("keeps Movie Enigma's original rules separate from its solution", async () => {
    const puzzle = await requirePuzzle("movie-enigma");
    const hints = [
      {
        kind: "official",
        text: "Guess all the 34 movie titles, from the provided movie frames",
        source: "https://bitcoinmovieenigma.com/rules",
      },
      {
        kind: "official",
        text: 'Transform "somehow" each movie title into an English BIP-0039 seed word',
        source: "https://bitcoinmovieenigma.com/rules",
      },
      {
        kind: "official",
        text: 'The seedphrase you have is 34 words long, but we should have a 24 words seedphrase instead. Some movies should not be in the sequence, and should be considered intruders, but which ones ? You will need additional informations about each movie to detect those intruders "somehow". Every information you need can be found on IMBD, on each movie\'s page',
        source: "https://bitcoinmovieenigma.com/rules",
      },
    ];
    expect(puzzle.hints()).toEqual(hints);
    expect(puzzle.toJSON().hints).toEqual(hints);
    const collection = await requireCollection("movie-enigma");
    expect(collection.hintsById("movie-enigma")).toBe(puzzle.hints());
    expect(puzzle.status()).toBe(Status.Solved);
  });

  it("types a built-in lookup by the queries its collection takes", async () => {
    const numeric = await requireCollection("bits");
    expectTypeOf<Parameters<typeof numeric.get>[0]>().toEqualTypeOf<number | string>();
    expect(numeric.get(71)?.id()).toBe("bits/71");
    const singleton = await getCollection("gsmg");
    expect(singleton.get()?.id()).toBe("gsmg");
    const alias = await getCollection("warpwallet");
    expectTypeOf<Parameters<typeof alias.get>[0]>().toEqualTypeOf<string>();
    // @ts-expect-error A named collection takes no number.
    expect(alias.get(1)).toBeUndefined();
    const key: string = "bits";
    expectTypeOf(await getCollection(key)).toEqualTypeOf<AnyCollection | undefined>();
  });

  it("preserves universal and historical collection lookups", async () => {
    expect((await get("bits/90"))?.id()).toBe("bits/90");
    expect((await get("gsmg"))?.id()).toBe("gsmg");
    expect((await get("movie-enigma"))?.id()).toBe("movie-enigma");
    expect((await getCollection("peter_todd"))?.key).toBe("hash-collision");
    expect((await getCollection("warpwallet"))?.key).toBe("warp");
    expect((await get("b1000/71"))?.id()).toBe("bits/71");
    expect(await get("missing")).toBeUndefined();
    const foreign = [undefined, null, true, 71n, {}] as never[];
    expect(await Promise.all(foreign.map((id) => get(id)))).toEqual(foreign.map(() => undefined));
  });

  it.each([
    ["2025-0", "bc1qych2me6h85j38s3xmfwdkcvpqakpld3yr2y5ss", 0.00075082, "2026-07-08 14:43:50"],
    ["2025-1", "bc1qphfklk568cf93267yetpngqsz0mthw4z4x2q69", 0.00063216, "2026-08-02 12:12:29"],
    ["2025-2", "bc1qnclravnmv7vta9fhnp44hu3y85z3tfgz0n33wl", 0.00020888, "2026-07-08 14:43:50"],
  ] as const)(
    "verifies Dug's %s target and its own prize",
    async (...[name, address, prize, solved]) => {
      const collection = await requireCollection("dug");
      const puzzle = await requirePuzzle(`dug/${name}`);
      expect(puzzle.status()).toBe(Status.Solved);
      expect(puzzle.prize()).toBe(prize);
      expect(puzzle.solvedAt()).toBe(solved);
      expect(puzzle.claimTransaction()?.amount).toBe(prize);
      expect(await collection.verifyById(puzzle.id())).toMatchObject({
        verified: true,
        derivedAddress: address,
      });
      expect(collection.hintsById(puzzle.id())[0]?.source).toBe(
        "https://njump.me/note157473tjlhl8046c4uhxk6889nwgflwsjtlpwgzfuqp0lmq8vvzas0km4hc",
      );
      expect(puzzle.hints()).toHaveLength(0);
    },
  );

  it("keeps all three Dug targets with their shared hint and separate claims", async () => {
    const collection = await requireCollection("dug");
    expect(collection.author.name).toBe("Dug");
    expect(collection.all().map((puzzle) => puzzle.id())).toEqual([
      "dug/2025-0",
      "dug/2025-1",
      "dug/2025-2",
    ]);
    expect(collection.all().map((puzzle) => puzzle.key()?.data().seed?.path)).toEqual([
      "m/84'/0'/0'/0/0",
      "m/84'/0'/0'/0/1",
      "m/84'/0'/0'/0/2",
    ]);
    expect(collection.all().map((puzzle) => puzzle.claimTransaction()?.txid)).toEqual([
      "bcc2154f4eb33c361973313b9fe81131568b2f4ee3ef5a2c3e98dc327afd8074",
      "ee70de514686588173b64fc31fc317ae15f1e903c742cc99140d2cf1bb2e8db1",
      "bcc2154f4eb33c361973313b9fe81131568b2f4ee3ef5a2c3e98dc327afd8074",
    ]);
    expect(collection.all().map((puzzle) => puzzle.solver()?.name)).toEqual([
      undefined,
      "floflo777",
      undefined,
    ]);
    expect(collection.requireId("dug/2025-1").solver()?.profiles).toEqual([
      { name: "github", url: "https://github.com/floflo777" },
      { name: "twitter", url: "https://twitter.com/0xFlorent_" },
    ]);
    expect(collection.hints).toHaveLength(1);
    expect(collection.hints[0]?.confirmation?.url).toBe(
      "https://blossom.primal.net/394004c70b8907504a2424865e866b10fe5746c89122899a968f3dbcd18ad6b3.jpg",
    );
  });

  it("keeps the Mineshop claim separate from the one gwei that arrived later", async () => {
    const puzzle = await requirePuzzle("mineshop");

    expect(puzzle.status()).toBe(Status.Claimed);
    expect(puzzle.key()).toBeUndefined();
    expect(puzzle.claimTransaction()).toEqual({
      txid: "0x21a6f1e8fc6a25c76563e91d96ea1c0acd7223a1a43a2007ec9008f41fa90316",
      date: "2026-12-23 20:58:35",
      amount: 8.612434162705975,
      tx_type: "claim",
    });
    expect(puzzle.transactions().at(-1)).toEqual({
      txid: "0x73809673967c73c32aeeaa39318a5c12b8fa6d5cfea6197ad13c3b7130eb31d4",
      date: "2026-12-23 21:03:47",
      amount: 1e-9,
      tx_type: "increase",
    });
  });

  it("records the solved LuckyLurker Vault with its Electrum seed and published answers", async () => {
    const puzzle = await requirePuzzle("luckylurker/vault-1");

    expect(puzzle.address().value).toBe("bc1q32e3dxcd0n2tlzdmchraf2057d0ax4xdwrk3jq");
    expect(puzzle.status()).toBe(Status.Solved);
    expect(puzzle.prize()).toBe(0.0008);
    expect((await getCollection("luckylurker"))?.author.name).toBe("Paul Jones");
    expect(puzzle.preGenesis()).toBe(true);
    expect(puzzle.transactions().slice(0, 2)).toEqual([
      {
        tx_type: "funding",
        txid: "d61231f8ccef99c5dfd9cff91d3a534115379d0bcec8e9d69ca2c4068a1378d1",
        date: "2026-03-11 18:07:39",
        amount: 0.0004,
      },
      {
        tx_type: "increase",
        txid: "cdc6557b5eaedbd5dfefc2a843b91ef88ef40eff15f36dbaec31cb157ae8d6cc",
        date: "2026-05-12 14:55:09",
        amount: 0.0004,
      },
    ]);
    expect(puzzle.claimTransaction()).toEqual({
      txid: "75e570a5ea243c492e2804916482f046b2392b463c51be15624e6e25a84119f7",
      date: "2026-08-17 18:08:09",
      amount: 0.00079638,
      tx_type: "claim",
    });
    expect(puzzle.pubkey()?.value).toBe(
      "024ad3b398bc9a95b4b8d44310e15a5355402dba3c784e60bf3b14821ca1622adb",
    );
    expect(puzzle.hints()).toHaveLength(12);
    expect(puzzle.hints()[0]?.text).toBe("Word #1: Presence without permanence.");
    expect(puzzle.hints()[0]?.answer).toEqual({
      text: "visit",
      source: "https://luckylurker.com/bitcoin-vault/",
    });
    expect(puzzle.hints()[11]?.date).toBe("2026-03-22 18:30:00");
    expect(puzzle.keyData()).toEqual({
      seed: {
        phrase: puzzle
          .hints()
          .map((hint) => hint.answer?.text)
          .join(" "),
        path: "m/0'/0/1",
        scheme: "electrum",
      },
    });
    expect(puzzle.hasDerivedKey()).toBe(false);
    expect(puzzle.startedAt()).toBe("2026-03-16 17:54:03");
    expect(puzzle.solver()).toBeUndefined();
    expect(puzzle.solvedAt()).toBe("2026-08-17 18:08:09");
  });

  it("keeps the Vault's article URLs readable without a Markdown renderer", async () => {
    const puzzle = await requirePuzzle("luckylurker/vault-1");
    for (const [index, url] of [
      [2, "https://luckylurker.com/crypto-casinos-guide/"],
      [4, "https://luckylurker.com/casino/gamdom/"],
      [7, "https://luckylurker.com/casino/n1/"],
      [8, "https://luckylurker.com/fastest-crypto-casino-withdrawals-2026/"],
    ] as const) {
      expect(puzzle.hints()[index]?.text).toContain(`(${url})`);
      expect(puzzle.hints()[index]?.text).not.toContain("](");
    }
  });

  it("includes the funded second Vault without inventing key material", async () => {
    const puzzle = await requirePuzzle("luckylurker/vault-2");

    expect(puzzle.status()).toBe(Status.Unsolved);
    expect(puzzle.address().value).toBe("bc1qnepv9pcnqvndux9h9mcaxvk6u993rc0lew9fpp");
    expect(puzzle.startedAt()).toBe("2026-09-11 16:42:56");
    expect(puzzle.prize()).toBe(1);
    expect(puzzle.transactions()).toEqual([
      {
        txid: "2314d7f0b76c4f29ed1cfb949fd2882d648712f5c6cbaef9d7dff8ddee46f198",
        date: "2026-08-12 14:19:56",
        amount: 1,
        tx_type: "funding",
      },
    ]);
    expect(puzzle.pubkey()).toBeUndefined();
    expect(puzzle.key()).toBeUndefined();
    expect(puzzle.claimTransaction()).toBeUndefined();
  });

  it("includes Autonomy with its archived reward address and solution source", async () => {
    const puzzle = await requirePuzzle("zden/decred-autonomy");

    expect(puzzle.chain()).toBe("decred");
    expect(puzzle.address().value).toBe("DseEpHK49hHrTJhxwop3B86K1dryv4CYz8N");
    expect(puzzle.status()).toBe(Status.Solved);
    expect(puzzle.startedAt()).toBe("2017-04-25");
    expect(puzzle.sourceUrl()).toBe(
      "https://web.archive.org/web/20170430210807/https://decred.org/autonomy_puzzle/",
    );
    expect(puzzle.solver()?.profiles?.[0]?.url).toBe(
      "https://medium.com/blockcrushr-labs/solving-decreds-autonomy-puzzle-aedac18f18f3",
    );
    expect(puzzle.assetPath()).toBe("assets/zden/decred-autonomy/puzzle.jpg");
    expect(puzzle.claimTransaction()?.txid).toBe(
      "26315309817926ba860b0b50bd334cadd314b0fd495862bafa85e7597a8d77e2",
    );
    expect(puzzle.prize()).toBe(355.85470498);
    expect(puzzle.solvedAt()).toBe("2017-04-29 23:08:26");
    /* The launch is known only to the day, so the record can't time the solve. */
    expect(puzzle.toJSON()).not.toHaveProperty("solve_time");
  });

  it("resolves a collection query only in the spelling its identifier uses", () => {
    expect([71, "71", "bits/71"].map((query) => bits.get(query)?.id())).toEqual([
      "bits/71",
      "bits/71",
      "bits/71",
    ]);
    /* Number() and replace() used to read all of these as 71 or 70, or die on the foreign types. */
    const spellings = ["0x47", "0bits111", " 71 ", "71.0", "+71", "0071", "7e1"];
    const prefixed = ["bits/7e1", "bits/71.0", "bits/ 71", "71bits/"];
    const foreign = [undefined, null, true, 71n, {}] as never[];
    expect([...spellings, ...prefixed, ...foreign].map((query) => bits.get(query))).toEqual(
      [...spellings, ...prefixed, ...foreign].map(() => undefined),
    );
    expect(() => bits.require("7e1")).toThrow(PuzzleNotFoundError);
    expect(() => bits.require("7e1")).toThrow("Puzzle not found: 7e1");

    expect([1, "1", "quizchain/1"].map((query) => quizchain.get(query)?.id())).toEqual([
      "quizchain/1",
      "quizchain/1",
      "quizchain/1",
    ]);
    expect(quizchain.get("block-1")).toBeUndefined();
    const blocks = Array.from({ length: 76 }, (_, index) => index + 2);
    expect(blocks.map((block) => quizchain.get(block)?.id())).toEqual(
      blocks.map((block) => `quizchain/${block}`),
    );

    /* Numbered as the author numbered them, not by the Bitcoin puzzle a few are built on. */
    expect([7, "7", "mini/7"].map((query) => mini.get(query)?.id())).toEqual([
      "mini/7",
      "mini/7",
      "mini/7",
    ]);
    expect(mini.all().map((puzzle) => [puzzle.id(), puzzle.chain()])).toEqual([
      ["mini/1", "bitcoincash"],
      ["mini/2", "bitcoincash"],
      ["mini/3", "bitcoincash"],
      ["mini/4", "bitcoin"],
      ["mini/5", "bitcoin"],
      ["mini/6", "bitcoin"],
      ["mini/7", "bitcoincash"],
    ]);
    expect(mini.get(135)).toBeUndefined();

    /* Numbered in deployment order from 0, the first contract, which cannot pay. */
    expect([4, "4", "teikhos/4"].map((query) => teikhos.get(query)?.id())).toEqual([
      "teikhos/4",
      "teikhos/4",
      "teikhos/4",
    ]);
    expect([0, "0", "teikhos/0"].map((query) => teikhos.get(query)?.id())).toEqual([
      "teikhos/0",
      "teikhos/0",
      "teikhos/0",
    ]);
    expect(["00", "04", "teikhos/00"].map((query) => teikhos.get(query))).toEqual([
      undefined,
      undefined,
      undefined,
    ]);
    expect(teikhos.all().map((puzzle) => [puzzle.address().value, puzzle.status()])).toEqual([
      ["0xaec7e8c221c3fd24e75c996e32289235fd899ebf", Status.Unsolved],
      ["0x17e5e0910b9185b0ede564dcbf074ca910ad56a4", Status.Unsolved],
      ["0xd7c6d542f3dcdceda845112b8fd567b8f8655805", Status.Unsolved],
      ["0x973c2178b09225d1de3ab037d40b3f24af696255", Status.Unsolved],
      ["0x735ba26f91e1275fa4b504649b19ef74739fe7e7", Status.Solved],
    ]);
    expect(teikhos.get(5)).toBeUndefined();

    expect(eightyBit).toBeInstanceOf(SingletonCollection);
    expect([undefined, "80-bit"].map((query) => eightyBit.get(query)?.id())).toEqual([
      "80-bit",
      "80-bit",
    ]);
    expect(eightyBit.get("ktimesg/80-bit")).toBeUndefined();
    expect(hasCollection("ktimesg")).toBe(false);

    expect(weave).toBeInstanceOf(NumericCollection);
    expect([3, "3", "weave/3"].map((query) => weave.get(query)?.id())).toEqual([
      "weave/3",
      "weave/3",
      "weave/3",
    ]);
    expect(weave.get("weave3")).toBeUndefined();
    expect(hasCollection("arweave")).toBe(false);

    expect(bits.get("b1000/71")).toBeUndefined();

    expect(["gif", "iamabananaamaa/gif"].map((query) => iAmABananaAmaa.get(query)?.id())).toEqual([
      "iamabananaamaa/gif",
      "iamabananaamaa/gif",
    ]);
    expect(
      ["caesar", "iamabananaamaa/caesar"].map((query) => iAmABananaAmaa.get(query)?.id()),
    ).toEqual(["iamabananaamaa/caesar", "iamabananaamaa/caesar"]);

    expect(["youtube", "wickex/youtube"].map((query) => wickex.get(query)?.id())).toEqual([
      "wickex/youtube",
      "wickex/youtube",
    ]);

    expect(rushwallet.get("9")?.id()).toBe("rushwallet/9");
    expect(rushwallet.get("rushwallet/9")?.id()).toBe("rushwallet/9");
    expect(rushwallet.get(9 as never)).toBeUndefined();
    expect(() => rushwallet.require(9 as never)).toThrow(PuzzleNotFoundError);
  });

  it("names the one puzzle, collection or author a miss most likely meant", async () => {
    const miss = async (lookup: Promise<unknown>): Promise<string> =>
      lookup.then(
        () => "",
        (error: Readonly<Error>) => error.message.replace(/ (?:Known|Collection) .*$/u, ""),
      );

    /* Case, separators and a bare name each point at exactly one identifier. */
    await expect(miss(requirePuzzle("135"))).resolves.toBe(
      "Puzzle not found: 135. Did you mean bits/135?",
    );
    await expect(miss(requirePuzzle("BITS/71"))).resolves.toBe(
      "Puzzle not found: BITS/71. Did you mean bits/71?",
    );
    await expect(miss(requirePuzzle("bit/71"))).resolves.toBe(
      "Puzzle not found: bit/71. Did you mean bits/71?",
    );
    await expect(miss(requirePuzzle("Zden/Level-5"))).resolves.toBe(
      "Puzzle not found: Zden/Level-5. Did you mean zden/level-5?",
    );
    await expect(miss(requirePuzzle("zden/level5"))).resolves.toBe(
      "Puzzle not found: zden/level5. Did you mean zden/level-5?",
    );
    await expect(miss(requirePuzzle("GSMG"))).resolves.toBe(
      "Puzzle not found: GSMG. Did you mean gsmg?",
    );
    await expect(miss(requirePuzzle("bit/99999"))).resolves.toBe(
      "Puzzle not found: bit/99999. Did you mean collection bits?",
    );
    await expect(miss(requireCollection("hashcollision"))).resolves.toBe(
      "Unknown collection: hashcollision. Did you mean hash-collision?",
    );
    await expect(miss(requireAuthor("peter_todd"))).resolves.toBe(
      "Unknown author: peter_todd. Did you mean peter-todd?",
    );

    /* A name several collections share names each of them, in registry order. */
    await expect(miss(requirePuzzle("71"))).resolves.toBe(
      "Puzzle not found: 71. Did you mean bits/71, quizchain/71 or quizchain2/71?",
    );
    await expect(miss(requirePuzzle("1"))).resolves.toBe(
      "Puzzle not found: 1. Did you mean bits/1, coin-games/1, crypto-puzzles/1, grycoin/1, mini/1, pep-puzzles/1, quizchain/1, quizchain2/1, rushwallet/1, teikhos/1, walking-banks/1 or weave/1?",
    );

    /* A typo in the number could point at a different puzzle. */
    for (const id of ["bits/999", "bits/071", "bits/271", "nope/1"]) {
      await expect(miss(requirePuzzle(id))).resolves.toBe(`Puzzle not found: ${id}.`);
    }
    await expect(miss(requireCollection("bitcoin"))).resolves.toBe("Unknown collection: bitcoin.");

    /* A blank key would vanish into the sentence, so the miss quotes it. */
    await expect(miss(requireCollection(" "))).resolves.toBe('Unknown collection: " ".');
    await expect(miss(requirePuzzle(" "))).resolves.toBe('Puzzle not found: " ".');
    await expect(miss(requireAuthor("peter-todd "))).resolves.toBe(
      'Unknown author: "peter-todd ". Did you mean peter-todd?',
    );
  });

  it("suggests current keys for old names without accepting a new spelling", async () => {
    await expect(requireCollection("WARPWALLET")).rejects.toThrow("Did you mean warp?");
    await expect(requirePuzzle("B1000/71")).rejects.toThrow("Did you mean bits/71?");
    await expect(requirePuzzle("peter-todd/sha1")).rejects.toThrow(
      "Did you mean hash-collision/sha1?",
    );
    await expect(requirePuzzle("b1001/71")).rejects.toThrow("Known collections:");
  });

  it("suggests keys with one pair of swapped neighbors", async () => {
    await expect(requirePuzzle("bist/71")).rejects.toThrow("Did you mean bits/71?");
    await expect(requireAuthor("petre-todd")).rejects.toThrow("Did you mean peter-todd?");
    await expect(requireSolver("retierd-coder")).rejects.toThrow("Did you mean retired-coder?");
    await expect(requirePuzzle("bistx/71")).rejects.toThrow("Known collections:");
  });

  it("drops the roster once it can name the fix, and keeps it when it can't", async () => {
    const message = async (lookup: Promise<unknown>): Promise<string> =>
      lookup.then(
        () => "",
        (error: Readonly<Error>) => error.message,
      );

    await expect(message(requirePuzzle("bit/71"))).resolves.toBe(
      "Puzzle not found: bit/71. Did you mean bits/71?",
    );
    await expect(message(requireCollection("hashcollision"))).resolves.toBe(
      "Unknown collection: hashcollision. Did you mean hash-collision?",
    );
    await expect(message(requireAuthor("peter_todd"))).resolves.toBe(
      "Unknown author: peter_todd. Did you mean peter-todd?",
    );
    await expect(message(requireAuthor("quizchain2"))).resolves.toBe(
      "Unknown author: quizchain2. Did you mean aoi-nakamoto?",
    );
    await expect(message(requireAuthor("warpwallet"))).resolves.toBe(
      "Unknown author: warpwallet. Did you mean keybase?",
    );
    await expect(message(requireSolver("retiredcoder"))).resolves.toBe(
      "Unknown solver: retiredcoder. Did you mean retired-coder?",
    );

    const known = concreteClasses.map((CollectionClass) => CollectionClass.key).join(", ");
    await expect(message(requirePuzzle("nope/1"))).resolves.toBe(
      `Puzzle not found: nope/1. Known collections: ${known}`,
    );
    await expect(message(requireSolver("nobody"))).resolves.toMatch(
      /^Unknown solver: nobody\. Known solvers: retired-coder, /u,
    );
  });

  it("tells a bare collection key it asked for the whole shelf", async () => {
    const message = async (lookup: Promise<unknown>): Promise<string> =>
      lookup.then(
        () => "",
        (error: Readonly<Error>) => error.message,
      );

    await expect(message(requirePuzzle("quizchain"))).resolves.toBe(
      "Puzzle not found: quizchain. quizchain is a collection of 77 puzzles, so ask for one of them, quizchain/1 to quizchain/77",
    );
    await expect(message(requirePuzzle("QUIZCHAIN"))).resolves.toBe(
      "Puzzle not found: QUIZCHAIN. quizchain is a collection of 77 puzzles, so ask for one of them, quizchain/1 to quizchain/77",
    );
    await expect(message(requirePuzzle("bist"))).resolves.toContain("bits/1 to bits/256");
    await expect(message(requirePuzzle("walking-banks"))).resolves.toBe(
      "Puzzle not found: walking-banks. walking-banks is a collection of 2 puzzles, so ask for one of them, walking-banks/1 or walking-banks/2",
    );
    /* An alias keeps the caller's spelling in the echo and names the key it stands for. */
    await expect(requirePuzzle("b1000")).rejects.toMatchObject({ puzzleId: "b1000" });
    await expect(message(requirePuzzle("b1000"))).resolves.toMatch(
      /^Puzzle not found: b1000\. bits is a collection of /u,
    );
    /* A one-puzzle collection still answers to its key. */
    expect((await requirePuzzle("gsmg")).id()).toBe("gsmg");
  });

  it("records the RushWallet 30 claim without counting the miner fee as a payout", () => {
    const wallet = rushwallet.require("30").toJSON();
    expect(wallet.status).toBe(Status.Claimed);
    expect(wallet.transactions?.at(-1)).toEqual({
      tx_type: "claim",
      txid: "92665557257d33e58439daa0cf41f685463449381de8d1f46eef2ac66af4038b",
      date: "2026-12-21 04:27:15",
      amount: (1_000_000 - 221) / 100_000_000,
    });
  });

  it("shares the archived RushWallet video clue with all 30 wallets", () => {
    const hints = [
      {
        kind: "official",
        text: "Search for clues in the RushWallet Fundraiser video to unlock each wallet and claim the bitcoins.",
        source: "https://rushwallet.com/contest",
        confirmation: {
          url: "https://web.archive.org/web/20150208172337/https://rushwallet.com/contest",
          description:
            "The contest page gives this instruction and embeds the Fundraiser video (https://www.youtube.com/watch?v=sr8lBrtd9U4).",
        },
      },
    ];
    expect(rushwallet.hints).toEqual(hints);
    expect(rushwallet.all()).toHaveLength(30);
    for (const puzzle of rushwallet.all()) {
      expect(puzzle.hints()).toEqual([]);
      expect(rushwallet.hintsById(puzzle.id())).toEqual(hints);
    }
  });

  it("hands a puzzle the collection's hints ahead of its own", () => {
    const shared = official(
      "Every key is a consecutive one from a deterministic wallet.",
      "https://example.com/thread",
      { confirmation: confirmation("https://archive.ph/thread") },
    );
    const own = community(
      "Number two sits in the upper half.",
      "https://example.com/thread#reply",
      { confirmation: confirmation("https://archive.ph/thread#reply") },
    );
    const plain = puzzle({
      id: "fixture/1",
      chain: "bitcoin",
      address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
      sourceUrl: "https://example.com/puzzle",
      startedAt: "2026-01-01",
    });
    const hinted = puzzle({
      id: "fixture/2",
      chain: "bitcoin",
      address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
      sourceUrl: "https://example.com/puzzle",
      startedAt: "2026-01-01",
      hints: [own],
    });
    const collection = new NamedCollection("fixture", party("Fixture"), {
      puzzles: [plain, hinted],
      hints: [shared],
    });
    const bare = new NamedCollection("bare", party("Bare"), {
      puzzles: [
        puzzle({
          id: "bare/1",
          chain: "bitcoin",
          address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
          sourceUrl: "https://example.com/puzzle",
          startedAt: "2026-01-01",
        }),
      ],
    });

    expect(collection.hints).toEqual([shared]);
    expect(Object.isFrozen(collection.hints)).toBe(true);
    expect(collection.hintsFor("1")).toBe(collection.hints);
    expect(collection.hintsFor("2")).toEqual([shared, own]);
    expect(Object.isFrozen(collection.hintsFor("2"))).toBe(true);
    expect(collection.hintsById("fixture/2")).toEqual([shared, own]);
    expect(hinted.hints()).toEqual([own]);
    expect(plain.toJSON().hints).toBeUndefined();
    expect(bare.hints).toEqual([]);
    expect(bare.hintsFor("1")).toEqual([]);
    expect(Object.isFrozen(bare.hintsFor("1"))).toBe(true);
    expect(() => collection.hintsFor("3")).toThrow(PuzzleNotFoundError);
    const single = puzzle({
      id: "single",
      chain: "bitcoin",
      address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
      sourceUrl: "https://example.com/puzzle",
      startedAt: "2026-01-01",
    });
    expect(
      new SingletonCollection("single", party("Single"), { puzzles: [single], hints: [shared] })
        .hints,
    ).toEqual([shared]);
  });

  it("summarizes collections with the fields every discovery surface shares", async () => {
    const summaries = await collectionSummaries();

    expect(summaries.map((entry) => entry.key)).toEqual(collectionKeys());
    expect(summaries.find((entry) => entry.key === "bits")).toEqual({
      key: "bits",
      author: "saatoshi_rising",
      total: 256,
      claimed: 0,
      expired: 0,
      solved: 83,
      swept: 96,
      unsolved: 77,
    });
    for (const entry of summaries) {
      expect(entry.claimed + entry.expired + entry.solved + entry.swept + entry.unsolved).toBe(
        entry.total,
      );
    }
  });

  it("lists one author per key with the collections it published", async () => {
    const entries = await authors();
    const keys = [...new Set(concreteClasses.map((CollectionClass) => CollectionClass.author.key))];

    expect(entries).toHaveLength(keys.length);
    expect(entries.map((entry) => entry.key)).toEqual(keys);
    expect(entries.every((entry) => Object.isFrozen(entry))).toBe(true);

    const zden = await getAuthor("zden");
    expect(zden?.collections).toEqual(["zden"]);
    expect(zden?.puzzles).toBe(16);
    expect(zden?.author.kind).toBe("person");
    expect(zden?.author.aliases).toContain("Zden Hlinka");
    expect(zden?.author.facts?.every((entry) => entry.source.startsWith("https://"))).toBe(true);
    const aoi = await getAuthor("aoi-nakamoto");
    expect(aoi?.collections).toEqual([
      "book-quiz",
      "grycoin",
      "quizchain",
      "quizchain2",
      "real-big-block",
      "satoshi-birthday-quiz",
    ]);
    expect(aoi?.puzzles).toBe(159);
    expect(await getAuthor("nobody")).toBeUndefined();
    expect(await getAuthor(7 as never)).toBeUndefined();
  });

  it("files a keyless author under its collection key", async () => {
    vi.resetModules();
    const lib = await import("../../src/index.ts");
    const puzzle = lib.puzzle({
      id: "keyless/one",
      chain: "bitcoin",
      address: lib.p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
      sourceUrl: "https://example.com/puzzle",
      startedAt: "2026-01-01",
    });
    lib.registerCollection(
      new lib.NamedCollection("keyless", lib.party("Keyless"), { puzzles: [puzzle] }),
    );

    const entry = await lib.getAuthor("keyless");
    expect(entry).toEqual({
      key: "keyless",
      author: { name: "Keyless" },
      collections: ["keyless"],
      puzzles: 1,
      techniques: {},
    });
    vi.resetModules();
  });

  it("joins the records of one solver by key, in the order of its first solve", async () => {
    const entries = await solvers();
    expect(entries.every((entry) => Object.isFrozen(entry))).toBe(true);
    expect(entries.map((entry) => entry.key)).toContain("retired-coder");

    const retired = await requireSolver("retired-coder");
    expect(retired.solves.map((solve) => solve.id)).toEqual([
      "bits/120",
      "bits/125",
      "bits/130",
      "bits/135",
    ]);
    expect(retired.solves[0]).toEqual({
      id: "bits/120",
      chain: "bitcoin",
      status: "solved",
      solvedAt: "2023-02-27 09:40:55",
      prize: 1.2,
      currency: "BTC",
    });
    expect(retired.collections).toEqual(["bits"]);
    expect(retired.authored).toEqual(["mini"]);
    /* The four records repeat the profiles; the joined record keeps each once. */
    expect(retired.solver.profiles).toHaveLength(2);
    expect(retired.solver.about).toMatch(/^Author of RCKangaroo/u);
    expect(retired.solver.facts?.length).toBeGreaterThan(2);

    const echo = await requireSolver("echo-ls");
    expect(echo.solves.map((solve) => solve.id)).toContain("cipher-in-circles");

    const wickexSolver = await requireSolver("wickex");
    expect(wickexSolver.solves.map((solve) => solve.id)).toEqual(["iamabananaamaa/gif"]);
    expect(wickexSolver.authored).toEqual(["wickex"]);

    const decred = await requireSolver("blockcrushr-labs");
    expect(decred.solves[0]).toEqual({
      id: "zden/decred-autonomy",
      chain: "decred",
      status: "solved",
      prize: 355.85470498,
      currency: "DCR",
      solvedAt: "2017-04-29 23:08:26",
    });

    /* A solver known only by the address the prize went to has no entry. */
    expect(entries.flatMap((entry) => entry.solves).map((solve) => solve.id)).not.toContain(
      "bits/66",
    );
    expect(await getSolver("nobody")).toBeUndefined();
    expect(await getSolver(7 as never)).toBeUndefined();
  });

  it("names the solver a miss most likely meant, or why a puzzle has none", async () => {
    const miss = async (lookup: Promise<unknown>): Promise<string> =>
      lookup.then(
        () => "",
        (error: Readonly<Error>) =>
          `${error.name}: ${error.message.replace(/ Known solvers: .*$/u, "")}`,
      );

    await expect(miss(requireSolver("retiredcoder"))).resolves.toBe(
      "UnknownSolverError: Unknown solver: retiredcoder. Did you mean retired-coder?",
    );
    await expect(miss(requireSolver("bits/120"))).resolves.toBe(
      "UnknownSolverError: Unknown solver: bits/120. Try the solver key retired-coder.",
    );
    await expect(miss(requireSolver("bits/66"))).resolves.toBe(
      "UnknownSolverError: Unknown solver: bits/66. bits/66 knows its solver by address only.",
    );
    await expect(miss(requireSolver("bits/71"))).resolves.toBe(
      "UnknownSolverError: Unknown solver: bits/71. bits/71 records no solver.",
    );
  });

  it("merges two records of one solver without repeating a list item", async () => {
    vi.resetModules();
    const lib = await import("../../src/index.ts");
    const solved = (name: string, solver: ReturnType<typeof lib.party>) =>
      lib.puzzle({
        id: `joined/${name}`,
        chain: "bitcoin",
        address: lib.p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
        sourceUrl: "https://example.com/puzzle",
        startedAt: "2026-01-01",
        solver,
      });
    lib.registerCollection(
      new lib.NamedCollection("joined", lib.party("Joined", { key: "joined" }), {
        puzzles: [
          solved("one", lib.party("Solver", { key: "solver", aliases: ["S"] })),
          solved(
            "two",
            lib.party("Solver", {
              key: "solver",
              about: "Solves.",
              aliases: ["S", "T"],
              profiles: [lib.profile("site", "https://example.com/")],
              facts: [lib.fact("Solved two.", "https://example.com/two")],
            }),
          ),
          solved(
            "three",
            lib.party("Solver", {
              key: "solver",
              profiles: [lib.profile("site", "https://example.com/")],
              facts: [lib.fact("Solved two.", "https://example.com/two")],
            }),
          ),
        ],
      }),
    );

    expect(await lib.getSolver("solver")).toEqual({
      key: "solver",
      solver: {
        key: "solver",
        name: "Solver",
        aliases: ["S", "T"],
        about: "Solves.",
        profiles: [{ name: "site", url: "https://example.com/" }],
        facts: [{ text: "Solved two.", source: "https://example.com/two" }],
      },
      solves: ["one", "two", "three"].map((name) => ({
        id: `joined/${name}`,
        chain: "bitcoin",
        status: "unsolved",
        currency: "BTC",
      })),
      collections: ["joined"],
      authored: [],
    });
    vi.resetModules();
  });

  it("joins a puzzle's techniques from its collection, its record and its stages", async () => {
    const bits = await requireCollection("bits");
    expect(bits.techniquesFor(71).map((tag) => tag.name)).toEqual(["masked-key-range"]);
    expect(bits.techniquesFor(71)).toBe(bits.techniques);
    expect((await requirePuzzle("bits/71")).techniques()).toEqual([]);

    const gsmg = await requireCollection("gsmg");
    expect(gsmg.techniquesById("gsmg").map((tag) => tag.name)).toEqual([
      "binary",
      "openssl-salted-sha256",
      "openssl-salted-sha256",
      "beaufort",
      "straddling-checkerboard",
    ]);
    expect(Object.isFrozen(gsmg.techniquesById("gsmg"))).toBe(true);

    const block = await requirePuzzle("quizchain/58");
    expect((await requireCollection("quizchain")).techniquesById(block.id())).toBe(
      block.techniques(),
    );
    expect(block.toJSON().techniques?.map((tag) => tag.name)).toEqual([
      "md5-to-bip39-entropy",
      "atbash",
    ]);
    expect((await requirePuzzle("gsmg")).toJSON()).not.toHaveProperty("techniques");
    const serialized = await datasetCollections();
    expect(serialized.find((entry) => entry.name === "bits")?.techniques).toEqual([
      {
        name: "masked-key-range",
        source: "https://bitcointalk.org/index.php?topic=1306983.msg18765941#msg18765941",
      },
    ]);
    expect(serialized.find((entry) => entry.name === "gsmg")).not.toHaveProperty("techniques");
  });

  it("selects puzzles by technique across collections and within one", async () => {
    const ids = async (query: PuzzleQuery) =>
      (await selectPuzzles(query)).map((puzzle) => puzzle.id());
    expect(await ids({ technique: "beaufort" })).toEqual(["gsmg"]);
    expect(await ids({ technique: "warpwallet", status: Status.Expired })).toEqual([
      "warp/warp-challenge-1",
      "warp/warp-challenge-2",
    ]);
    expect(await ids({ technique: "sha256-to-bip39-entropy", collection: "quizchain" })).toEqual(
      Array.from({ length: 14 }, (_, index) => `quizchain/${index + 1}`),
    );
    expect(await ids({ technique: "xor", collection: "bits" })).toEqual([]);
  });

  it("stops reading technique names at the first match, but can still find a later tag", async () => {
    /* A static import would register this collection for the rest of the suite. */
    vi.resetModules();
    const lib = await import("../../src/index.ts");
    const source = "https://example.com/puzzle";
    const record = lib.puzzle({
      id: "tagged/one",
      chain: "bitcoin",
      address: lib.p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
      sourceUrl: source,
      startedAt: "2026-01-01",
    });
    let reads = 0;
    const collection = new lib.NamedCollection("tagged", lib.party("Fixture"), {
      puzzles: [record],
      techniques: [
        lib.technique("xor", source),
        {
          get name() {
            reads += 1;
            return "beaufort" as const;
          },
          source,
        },
      ],
    });
    lib.registerCollection(collection);
    reads = 0;
    expect(await lib.selectPuzzles({ collection: "tagged", technique: "xor" })).toEqual([record]);
    expect(reads).toBe(0);
    expect(await lib.selectPuzzles({ collection: "tagged", technique: "beaufort" })).toEqual([
      record,
    ]);
    vi.resetModules();
  });

  it("splits a collection by whether its public keys are known", async () => {
    const ids = async (query: PuzzleQuery) =>
      (await selectPuzzles(query)).map((puzzle) => puzzle.id());
    expect(await ids({ collection: "ballet", withPubkey: true })).toEqual(["ballet/AA007448"]);
    expect(await ids({ collection: "ballet", withPubkey: false })).toEqual([
      "ballet/AA009926",
      "ballet/AA012381",
    ]);
    expect(await ids({ collection: "ballet" })).toHaveLength(3);
  });

  it("counts an author's techniques over every collection it published", async () => {
    expect((await requireAuthor("aoi-nakamoto")).techniques).toEqual({
      atbash: 14,
      caesar: 1,
      "md5-to-bip39-entropy": 141,
      "sha256-to-bip39-entropy": 16,
    });
    expect((await requireAuthor("gsmg")).techniques).toEqual({
      beaufort: 1,
      binary: 1,
      "openssl-salted-sha256": 1,
      "straddling-checkerboard": 1,
    });
  });

  it("keeps all four PEP prizes under puzzle 6 without renumbering puzzle 7", async () => {
    const records = await selectPuzzles({ chain: "pepecoin", collection: "pep-puzzles" });
    expect(records).toHaveLength(24);
    expect(records.every((record) => record.status() === Status.Solved)).toBe(true);
    expect(records.slice(5, 9).map((record) => [record.id(), record.address().value])).toEqual([
      ["pep-puzzles/6-1", "Pe8JEmZCSSM3tNd4KNTMFWbFqj7dqMwy9x"],
      ["pep-puzzles/6-2", "Pkg69ijTk3RMB1LgC1XmHaFaNAbsgYc3Ut"],
      ["pep-puzzles/6-3", "Pm9VuXrDf5Unhe6fPaf2ZTP9vdi9Qoumbr"],
      ["pep-puzzles/6-4", "PmAq1kU3FXDNxyRSgUabtTiZJP5TuycxU6"],
    ]);
    expect(records[9]?.id()).toBe("pep-puzzles/7");
    expect(await get("pep-puzzles/6")).toBeUndefined();
  });

  it("looks up Orbit by planet, keeping the author's numbering and the funded amounts", async () => {
    const orbit = await requireCollection("3point5");
    expect(orbit.all().map((p) => [p.id(), p.status(), p.prize()])).toEqual([
      ["3point5/mercury", "claimed", 0.10203409],
      ["3point5/earth", "unsolved", 0.1],
      ["3point5/mars", "solved", 0.1],
      ["3point5/saturn", "solved", 0.2049674],
      ["3point5/neptune", "unsolved", 3.55],
    ]);
    expect(orbit.get("mars")).toBe(await get("3point5/mars"));
    expect(orbit.get("3")).toBeUndefined();
    expect(orbit.get("mars")?.solver()?.name).toBeUndefined();
    expect(orbit.get("saturn")?.transactions()[1]?.amount).toBe(0.1999674);
    expect(orbit.hintsFor("neptune").map((hint) => hint.text)).toEqual([
      "They are 12 seed words",
      "Listen",
    ]);
    expect((await getAuthor("gemfinderofx"))?.collections).toEqual(["9vw04", "3point5"]);
  });

  it("keeps the winner on Saturn's record beside the key reproduced later", async () => {
    const orbit = await requireCollection("3point5");
    expect(orbit.all().map((p) => [p.hasUsableKey(), p.hasReproducedKey()])).toEqual([
      [false, false],
      [false, false],
      [true, false],
      [true, true],
      [false, false],
    ]);
    const saturn = await get("3point5/saturn");
    expect(saturn?.solvedAt()).toBe("2027-01-01 19:13:08");
    expect(saturn?.solver()).toEqual((await get("3point5/mars"))?.solver());
    expect(saturn?.assetLinks()).toContainEqual(
      expect.objectContaining({ kind: "solution", path: "assets/3point5/saturn/reproduction.md" }),
    );
  });

  it("preserves the dataset statistics", async () => {
    expect(await all()).toHaveLength(589);
    expect(await stats()).toEqual({
      total: 589,
      claimed: 16,
      expired: 4,
      solved: 362,
      swept: 96,
      unsolved: 111,
      with_pubkey: 480,
      total_prize: {
        AR: 5550.190574146237,
        ETH: 26.93566403483417,
        DAI: 100,
        DOGE: 10000,
        BTC: 1069.89327949,
        BCH: 9.15700149,
        LTC: 233.85158794,
        DCR: 815.85470498,
        XEC: 30068000.94,
        PEP: 3298000,
      },
      unsolved_prize: {
        AR: 1500.188092936237,
        ETH: 4.050018104,
        BTC: 909.96389146,
        BCH: 3.65,
      },
      techniques: {
        aes: 3,
        "ascii-private-key": 1,
        atbash: 14,
        base64: 2,
        beaufort: 1,
        binary: 8,
        bip38: 4,
        caesar: 3,
        "hash-collision": 5,
        "hidden-seed-words": 25,
        "masked-key-range": 256,
        "md5-to-bip39-entropy": 141,
        morse: 4,
        "openssl-salted-sha256": 1,
        "partial-key": 6,
        qr: 1,
        "scrypt-brainwallet": 1,
        "sha256-brainwallet": 31,
        "sha256-to-bip39-entropy": 19,
        "shamir-shares": 1,
        steganography: 23,
        "straddling-checkerboard": 1,
        "triple-sha256-brainwallet": 3,
        warpwallet: 6,
        xor: 7,
      },
    });
  });

  it("sums prizes to every place they were recorded with", async () => {
    const prized = (id: string, prize: number, currency?: string) =>
      puzzle({
        chain: "bitcoin",
        id,
        address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
        sourceUrl: "https://example.com/puzzle",
        startedAt: "2026-01-01",
        prize,
        ...(currency === undefined ? {} : { currency }),
      });

    const tiny = [prized("sum/1", 1e-21, "TOKEN"), prized("sum/2", 2e-21, "TOKEN")];
    expect(prizeTotals(tiny)).toEqual({ TOKEN: 3e-21 });
    expect(prizeTotals([await requirePuzzle("mineshop")])).toEqual({ ETH: 8.61254155426562 });
    expect(prizeTotals([prized("sum/1", 0.1), prized("sum/2", 0.2)])).toEqual({ BTC: 0.3 });
    expect(prizeTotals([prized("sum/1", 1e-8), prized("sum/2", 1057.06884912)])).toEqual({
      BTC: 1057.06884913,
    });
  });

  it("derives a stable data version from class data alone", async () => {
    const first = await dataVersion();

    expect(first).toMatch(/^[a-f0-9]{12}$/);
    expect(await dataVersion()).toBe(first);
    expect(first).toBe(
      createHash("sha256")
        .update(JSON.stringify(await datasetCollections()))
        .digest("hex")
        .slice(0, 12),
    );
  });

  it("builds the dataset envelope from the registry", async () => {
    const envelope = await dataset();

    expect(envelope.collections).toHaveLength(concreteClasses.length);
    expect(envelope.collections.map((collection) => collection.name)).toEqual(collectionKeys());
    expect(
      envelope.collections.reduce((total, collection) => total + collection.puzzles.length, 0),
    ).toBe(589);
  });

  it("hands back the memoized views frozen through", async () => {
    const summaries = await collectionSummaries();
    const envelope = await dataset();
    const serialized = envelope.collections;
    const records = serialized.flatMap((entry) => entry.puzzles);
    const parts = [
      envelope,
      ...summaries,
      ...serialized,
      ...serialized.map((entry) => entry.puzzles),
      ...serialized.map((entry) => entry.author),
      ...records,
    ];

    expect(parts.map((part) => Object.isFrozen(part))).toEqual(parts.map(() => true));
    expect(summaries.map((row) => Reflect.set(row, "total", 0))).toEqual(
      summaries.map(() => false),
    );
    expect(records.map((record) => Reflect.set(record, "status", Status.Solved))).toEqual(
      records.map(() => false),
    );
    expect(summaries.map((row) => row.total)).toEqual(
      concreteClasses.map((CollectionClass) => CollectionClass.puzzles.length),
    );
    expect(records.filter((record) => record.status === Status.Solved)).toHaveLength(362);
  });
});
