import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { authorFacts, authorRows } from "../../docs/app/utils/authors.ts";
import {
  collectionFacts,
  collectionFilterQuery,
  collectionRows,
  matchesCollection,
  NO_COLLECTION_FILTER,
  readCollectionFilter,
} from "../../docs/app/utils/collections.ts";
import {
  AUTHORS_STATIC,
  FACTS_STATIC,
  LANDING_STATIC,
  STATS_STATIC,
  WALK,
} from "../../docs/app/utils/landing.ts";
import { dialTurn } from "../../docs/app/utils/dial.ts";
import { resolveFileLinks } from "../../docs/app/utils/files.ts";
import { toFileRows, toPuzzleView } from "../../docs/app/utils/puzzle-view.ts";
import { citedArchivedSources } from "../../src/core/archived-sources.ts";
import { puzzleFiles } from "../../src/core/files.ts";
import { requirePuzzle } from "../../src/core/dataset.ts";
import { requireCollection } from "../../src/core/registry.ts";
import { keyLiteral, toSample } from "../../docs/app/utils/samples.ts";

describe("landing lock", () => {
  it("crosses twelve in one step in either direction, even after a full lap", () => {
    const next = dialTurn(52, 0, 53);
    expect(next.index).toBe(53);
    expect(dialTurn(next.index, 52, 53).index).toBe(52);
    expect(dialTurn(-53, 52, 53).index).toBe(-54);
    expect(dialTurn(next.index, 0, 53).duration).toBe(0);
  });

  it("settles on the last notch without stretching a long turn past a second", () => {
    const turn = dialTurn(0, 26, 53);
    expect(turn.duration).toBeLessThan(1000);
    expect(turn.duration).toBeGreaterThan(dialTurn(0, 2, 53).duration);
    const stops = turn.easing.slice(7, -1).split(", ").map(parseFloat);
    expect(stops.at(-2)).toBeGreaterThan(1);
    expect(stops.at(-1)).toBe(1);
  });
});

/*
 * The docs helpers take the library as an argument, so the test hands them `src/` and the
 * site hands them the aliased `@agntn/puzzles`. A record change that isn't mirrored into the
 * static copy fails here, before the landing ships a stale value.
 */
describe("docs landing fixtures", () => {
  it("counts only the keys nothing locks on a collection page", async () => {
    const library = await import("../../src/index.ts");
    expect(collectionFacts(await library.requireCollection("weave")).withKey).toBe(7);
  });

  it("match what the library computes for every puzzle in the walk", async () => {
    const library = await import("../../src/index.ts");
    const { showTool } = await import("../../src/tool-operations.ts");

    expect(LANDING_STATIC.map((sample) => sample.id)).toEqual(WALK);
    for (const [position, id] of WALK.entries()) {
      const puzzle = await library.requirePuzzle(id);
      const tool = (await showTool(id)).content[0]?.text ?? "";
      expect(await toSample(library, puzzle, tool)).toEqual(LANDING_STATIC[position]);
    }
  });

  it("labels the solution file separately from its solver on the puzzle page", async () => {
    const library = await import("../../src/index.ts");
    const puzzle = await library.requirePuzzle("movie-enigma");
    const view = await toPuzzleView(library, puzzle, {
      tool: "",
      sharedHints: [],
      sharedTechniques: [],
    });

    expect(view.solverName).toBe("rabbidbird");
    expect(view.solverUrl).toBe("https://github.com/rabbidbird");
    expect(toFileRows(puzzle, puzzleFiles(puzzle.assetLinks(), []))).toEqual([
      {
        kind: "solution",
        label: "solution",
        path: "assets/movie-enigma/solution.md",
        url: "/assets/movie-enigma/solution.md",
        format: "markdown",
        bytes: 2001,
      },
    ]);
  });

  it("encodes file names in asset and stage links so a # or ? still reaches the file", async () => {
    const library = await import("../../src/index.ts");
    const puzzle = library.puzzle({
      id: "fixture/odd",
      chain: "bitcoin",
      address: library.p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
      sourceUrl: "https://example.com/puzzle",
      startedAt: "2026-01-01",
      assets: library.assets({ puzzle: "grid #1.png", hints: ["odd/hint?.svg"] }),
      stages: [
        library.stage("one", "A blob.", {
          artifacts: [library.artifact("blob", "https://example.com/a", "blob #2.txt")],
        }),
      ],
    });
    const view = await toPuzzleView(library, puzzle, {
      tool: "",
      sharedHints: [],
      sharedTechniques: [],
    });
    const rows = toFileRows(puzzle, puzzleFiles(puzzle.assetLinks(), []));

    expect(rows.map((row) => [row.label, row.url, row.format])).toEqual([
      ["puzzle", "/assets/fixture/grid%20%231.png", "image"],
      ["hint 1", "/assets/fixture/odd/hint%3F.svg", "image"],
      ["blob", "/assets/fixture/blob%20%232.txt", "text"],
    ]);
    expect(rows.map((row) => row.path)).toEqual([
      "assets/fixture/grid #1.png",
      "assets/fixture/odd/hint?.svg",
      "assets/fixture/blob #2.txt",
    ]);
    expect(view.stages[0]?.artifacts[0]?.file).toBe(rows[2]?.url);
  });

  it("opens every cited post as its transcript with the screenshot folded in", async () => {
    const library = await import("../../src/index.ts");
    const puzzle = await library.requirePuzzle("genesis");
    const collection = await library.requireCollection("genesis");
    const files = puzzleFiles(puzzle.assetLinks(), citedArchivedSources(puzzle, collection));
    const rows = toFileRows(puzzle, files);

    expect(rows).toHaveLength(files.filter((file) => file.kind === "source").length);
    expect(rows[0]).toMatchObject({
      kind: "source",
      label: "author's post",
      path: "assets/sources/genesis/caesrcd-2026-08-22.md",
      url: "/assets/sources/genesis/caesrcd-2026-08-22.md",
      screenshot: "/assets/sources/genesis/caesrcd-2026-08-22.png",
      format: "markdown",
      date: "2026-08-22",
    });
  });

  it("opens the first Natasha page beside the transcript and the rest separately", async () => {
    const puzzle = await requirePuzzle("natasha-otomoski");
    const collection = await requireCollection(puzzle.collection());
    const rows = toFileRows(puzzle, puzzleFiles([], citedArchivedSources(puzzle, collection)));
    const base = "/assets/sources/natasha-otomoski/blockladder-2019-01-12";
    expect(rows[0]).toMatchObject({ url: `${base}.md`, screenshot: `${base}.png` });
    expect(rows.slice(1).map((row) => row.url)).toEqual(
      Array.from({ length: 19 }, (_, index) => `${base}-${index + 2}.png`),
    );
  });

  it("points a markdown file's relative links at the site or the repository", () => {
    const text = [
      "![shot](caesrcd-2026-09-05.png)",
      "[quote](caesrcd-2026-08-22.md#top)",
      "[record](../../../src/collections/genesis.ts)",
      "[post](https://x.com/caesrcd) [here](#transcript) [root](/guide)",
    ].join("\n");

    expect(
      resolveFileLinks(
        text,
        "assets/sources/genesis/caesrcd-2026-09-05.md",
        "https://github.com/agntn/puzzles",
      ).split("\n"),
    ).toEqual([
      "![shot](/assets/sources/genesis/caesrcd-2026-09-05.png)",
      "[quote](/assets/sources/genesis/caesrcd-2026-08-22.md#top)",
      "[record](https://github.com/agntn/puzzles/blob/main/src/collections/genesis.ts)",
      "[post](https://x.com/caesrcd) [here](#transcript) [root](/guide)",
    ]);
  });

  it("cover every collection and every builder the key literal mirrors", async () => {
    const library = await import("../../src/index.ts");

    expect(new Set(LANDING_STATIC.map((sample) => sample.collection))).toEqual(
      new Set(library.collectionKeys()),
    );
    const literals = LANDING_STATIC.map((sample) => sample.keyLiteral ?? "");
    for (const builder of [
      "hex(",
      ".wif(",
      ".passphrase(",
      "bits(",
      "derivation(",
      ".xpub(",
      ".entropy(",
      ".shares(",
      ".electrum(",
      ".derived(",
      "keyfile(",
    ]) {
      expect(literals.some((literal) => literal.includes(builder))).toBe(true);
    }
    expect(keyLiteral(undefined)).toBeUndefined();
    expect(keyLiteral({ bits: 71 })).toBe("bits(71)");
    expect(keyLiteral({ seed: { phrase: "fortune … moon", path: "m/84'/0'/0'/0/0" } })).toBe(
      `seed("fortune … moon", "m/84'/0'/0'/0/0")`,
    );
    expect(
      keyLiteral({
        seed: { phrase: "fortune … moon", path: "m/84'/0'/0'/0/0", passphrase: "supernova" },
      }),
    ).toBe(`seed("fortune … moon", "m/84'/0'/0'/0/0", "supernova")`);
    expect(keyLiteral({ seed: { phrase: "fortune … moon", passphrase: "supernova" } })).toBe(
      `seed("fortune … moon", undefined, "supernova")`,
    );
    expect(
      keyLiteral({ seed: { phrase: "visit … spot", path: "m/0'/0/1", scheme: "electrum" } }),
    ).toBe(`seed("visit … spot", "m/0'/0/1").electrum()`);
    expect(
      keyLiteral({
        seed: { phrase: "donkey … success", path: "m/44'/145'/0'/0/0" },
        reproduced: true,
      }),
    ).toBe(`seed("donkey … success", "m/44'/145'/0'/0/0").reproduced()`);
    expect(
      keyLiteral({ keyfile: { encrypted: "U2FsdGVkX1…", passphrase: "RasputinWilhelmAlekhine" } }),
    ).toBe(`keyfile("U2FsdGVkX1…", { passphrase: "RasputinWilhelmAlekhine" })`);
  });

  it("pin the statistics and the collection facts", async () => {
    const library = await import("../../src/index.ts");
    const stats = await library.stats();

    expect(STATS_STATIC).toEqual({
      dataVersion: await library.dataVersion(),
      total: stats.total,
      solved: stats.solved,
      unsolved: stats.unsolved,
      claimed: stats.claimed,
      swept: stats.swept,
      expired: stats.expired,
      withPubkey: stats.with_pubkey,
      unsolvedPrize: stats.unsolved_prize,
      totalPrize: stats.total_prize,
    });
    expect(FACTS_STATIC).toEqual((await library.collections()).map(collectionFacts));
    expect(AUTHORS_STATIC).toEqual(authorRows(await library.authors()));
  });

  it("lists every collection, largest first, in README.md", async () => {
    const library = await import("../../src/index.ts");
    const text = readFileSync(new URL("../../README.md", import.meta.url), "utf8");
    const collections = await library.collections();
    const countsByKey = new Map(
      collections.map((collection) => [`\`${collection.key}\``, collection.count()]),
    );
    const counts = text
      .split("\n")
      .filter((line) => line.startsWith("|"))
      .map((line) => line.split("|").map((cell) => cell.trim()))
      .map((cells) => cells.find((cell) => countsByKey.has(cell)))
      .filter((key) => key !== undefined)
      .map((key) => countsByKey.get(key)!);
    expect(counts).toHaveLength(collections.length);
    expect(counts).toEqual([...counts].sort((left, right) => right - left));
  });

  it("list every collection on the index, largest first", async () => {
    const library = await import("../../src/index.ts");
    const rows = collectionRows(await library.collections());
    const counts = rows.map((row) => row.total);

    expect(rows.map((row) => row.key).toSorted()).toEqual([...library.collectionKeys()].toSorted());
    expect(counts).toEqual([...counts].sort((left, right) => right - left));
    expect(rows.find((row) => row.key === "zden")?.chains).toEqual(
      expect.arrayContaining(["bitcoin", "ethereum", "litecoin", "decred"]),
    );
    expect(Object.fromEntries(rows.map((row) => [row.key, row.open]))).toMatchObject({
      bits: 77,
      quizchain: 0,
      zden: 0,
    });
  });

  it("filter the index by chain, state and every word of the search", async () => {
    const library = await import("../../src/index.ts");
    const rows = collectionRows(await library.collections());
    const keys = (filter: Partial<typeof NO_COLLECTION_FILTER>) =>
      rows
        .filter((row) => matchesCollection(row, { ...NO_COLLECTION_FILTER, ...filter }))
        .map((row) => row.key);

    expect(keys({})).toEqual(rows.map((row) => row.key));
    expect(keys({ chain: "arweave" })).toEqual(["weave"]);
    expect(keys({ chain: "ethereum" })).toContain("zden");
    expect(keys({ state: "open" })).toEqual(
      rows.filter((row) => row.open > 0).map((row) => row.key),
    );
    expect(keys({ state: "open" })).not.toContain("quizchain");
    expect(keys({ state: "closed" })).toContain("quizchain");
    expect(keys({ state: "open" }).length + keys({ state: "closed" }).length).toBe(rows.length);
    expect(keys({ text: "  ZDEN " })).toEqual(["zden"]);
    expect(keys({ text: "zden weave" })).toEqual([]);
    expect(
      matchesCollection(
        { key: "warp", total: 1, open: 0, chains: ["bitcoin"], blurb: "A scrypt brainwallet" },
        { ...NO_COLLECTION_FILTER, text: "Brainwallet scrypt" },
      ),
    ).toBe(true);
  });

  it("read and write the index filter as a link", () => {
    const chains = ["bitcoin", "ethereum"];

    expect(readCollectionFilter({}, chains)).toEqual(NO_COLLECTION_FILTER);
    expect(readCollectionFilter({ chain: "ethereum", state: "closed", q: "zden" }, chains)).toEqual(
      {
        chain: "ethereum",
        state: "closed",
        text: "zden",
      },
    );
    expect(readCollectionFilter({ chain: "solana", state: "solved", q: ["a"] }, chains)).toEqual(
      NO_COLLECTION_FILTER,
    );
    expect(readCollectionFilter({ q: "x".repeat(100) }, chains).text).toHaveLength(64);
    expect(collectionFilterQuery(NO_COLLECTION_FILTER)).toEqual({});
    expect(collectionFilterQuery({ chain: "bitcoin", state: "open", text: " key " })).toEqual({
      chain: "bitcoin",
      state: "open",
      q: "key",
    });
  });

  it("read a collection's facts strip without loading another collection", async () => {
    const library = await import("../../src/index.ts");
    const facts = collectionFacts(await library.requireCollection("hash-collision"));

    expect(facts.key).toBe("hash-collision");
    expect(facts.author).toBe("Peter Todd");
    expect(facts.total).toBe(6);
    expect(facts.chains).toEqual(["bitcoin"]);
    expect(facts.withKey).toBe(0);
    expect(facts.hints).toEqual([]);
  });

  it("count an author's techniques, most used first", async () => {
    const library = await import("../../src/index.ts");
    const entry = await library.requireAuthor("aoi-nakamoto");
    const collections = await Promise.all(entry.collections.map(library.requireCollection));
    const facts = authorFacts(entry, collections);

    expect(facts.techniques.map((row) => row.name)).toEqual([
      "md5-to-bip39-entropy",
      "sha256-to-bip39-entropy",
      "atbash",
      "caesar",
    ]);
    expect(facts.techniques.every((row) => row.count <= facts.puzzles)).toBe(true);
  });

  it("carry the hints every puzzle of the collection shares", () => {
    const bits = FACTS_STATIC.find((row) => row.key === "bits");

    expect(bits?.hints.map((hint) => [hint.kind, hint.source])).toEqual([
      ["official", "https://bitcointalk.org/index.php?topic=1306983.msg18765941#msg18765941"],
    ]);
  });
});
