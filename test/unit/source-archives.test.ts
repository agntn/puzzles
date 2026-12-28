import { createHash } from "node:crypto";
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { assert, describe, expect, it } from "vite-plus/test";
import {
  archivedSourceCapture,
  citedArchivedSources,
  archivedSources as sources,
  archivedSourceUrl as sourceUrl,
  sourceCopy,
} from "../../src/core/archived-sources.ts";
import { all, datasetCollections, requirePuzzle } from "../../src/core/dataset.ts";
import { puzzleFiles } from "../../src/core/files.ts";
import { requireCollection } from "../../src/core/registry.ts";

const root = path.resolve(import.meta.dirname, "../../assets/sources");
const tweetPattern = /https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/(\d+)/g;

describe("archived sources", () => {
  it.each(sources.map((source) => [source.file, source] as const))(
    "keeps provenance and the screenshot for %s",
    (file, source) => {
      const markdown = readFileSync(path.join(root, `${file}.md`), "utf8");
      if ("tweet" in source) {
        /* A tweet dates itself: the ID carries the publication time. */
        const published = new Date(Number((BigInt(source.tweet) >> 22n) + 1288834974657n));
        expect(published.toISOString().slice(0, 10)).toBe(source.date);
      }
      expect(markdown).toContain(`url: ${sourceUrl(source)}\n`);
      expect(markdown).toContain(
        `author: "${"tweet" in source ? `@${source.author}` : source.author}"\n`,
      );
      expect(markdown).toContain(`date: "${source.date}"\n`);
      expect(markdown).toMatch(/^archived: "\d{4}-\d{2}-\d{2}"$/m);
      if (!("archive" in source)) {
        /* No capture exists: the entry names the archives it searched instead of inventing one. */
        expect(markdown).not.toContain("archive_");
        expect(markdown).toContain("No capture found.");
      } else {
        const capture = archivedSourceCapture(source);
        expect(capture).toContain(`/web/${source.archive.date.replaceAll(/\D/g, "")}/`);
        expect(markdown).toContain(`archive_url: ${capture}\n`);
        expect(markdown).toContain(`archive_date: "${source.archive.date}"\n`);
        expect(markdown).toContain(`archive_content: ${source.archive.content}\n`);
        expect(markdown).toContain(`](${capture})`);
      }
      expect(markdown).toMatch(/## Transcript\n\n> /);
      const screenshots = puzzleFiles([], [{ source, citedBy: "puzzle" }]).filter(
        (item) => item.kind === "screenshot",
      );
      expect(screenshots).toHaveLength("screenshotPages" in source ? source.screenshotPages : 1);
      for (const [index, item] of screenshots.entries()) {
        const screenshot = readFileSync(path.resolve(root, "../..", item.path));
        const digest = createHash("sha256").update(screenshot).digest("hex");
        const field = index === 0 ? "screenshot_sha256" : `screenshot_${index + 1}_sha256`;
        expect(markdown).toContain(`${field}: ${digest}\n`);
        expect(markdown).toContain(`](${path.basename(item.path)})`);
        expect(screenshot.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
        expect(screenshot.readUInt32BE(16)).toBeGreaterThan(0);
        expect(screenshot.readUInt32BE(20)).toBeGreaterThan(0);
        expect(screenshot.length).toBeLessThanOrEqual(3_932_160);
      }
    },
  );

  it("covers every tweet referenced by the collection records", async () => {
    const records = JSON.stringify(await datasetCollections());
    const referenced = new Set([...records.matchAll(tweetPattern)].map((match) => match[1]));
    const files = globSync("*/*.md", { cwd: root });
    const archived = files.map((file) => {
      const markdown = readFileSync(path.join(root, file), "utf8");
      return markdown.match(/^url: (\S+)$/m)?.[1];
    });
    expect(files).toHaveLength(sources.length);
    expect(archived).not.toContain(undefined);
    expect(new Set(archived).size).toBe(files.length);
    const tweets = archived.map((url) => url?.match(/^https:\/\/x\.com\/\w+\/status\/(\d+)$/)?.[1]);
    for (const id of referenced) {
      expect(tweets).toContain(id);
    }
  });

  it("finds each copy by URL and follows tweets across handles and hosts", () => {
    for (const source of sources) {
      expect(sourceCopy(sourceUrl(source))).toBe(source);
      if ("tweet" in source) {
        expect(sourceCopy(`https://twitter.com/old_handle/status/${source.tweet}`)).toBe(source);
      }
    }
  });

  it("links every reading copy from the archive index", () => {
    const readme = readFileSync(path.join(root, "README.md"), "utf8");
    const index = readme.split("## Every copy")[1]?.split("\n## ")[0] ?? "";
    const links = Array.from(index.matchAll(/\]\(([^)]+\.md)\)/g), (match) => match[1]);
    expect(links).toHaveLength(sources.length);
    expect(new Set(links)).toEqual(new Set(sources.map(({ file }) => `${file}.md`)));
  });

  it("hands every copy to a puzzle that cites its page", async () => {
    const reached = new Set<string>();
    for (const puzzle of await all()) {
      const collection = await requireCollection(puzzle.collection());
      for (const { source } of citedArchivedSources(puzzle, collection)) {
        reached.add(source.file);
      }
    }

    expect(sources.map((source) => source.file).filter((file) => !reached.has(file))).toEqual([]);
  });

  it("keeps the shared bits hint in the creator's reply, after the quoted question", async () => {
    const collection = await requireCollection("bits");
    const puzzle = await requirePuzzle("bits/134");
    const [hint] = collection.hintsById(puzzle.id());
    assert(hint);
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => sourceUrl(source) === hint.source,
    );
    assert(post?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${post.source.file}.md`), "utf8");
    const [question, reply] = (copy.split("\n## Transcript\n")[1] ?? "").split("I am the creator.");
    expect(question).toContain("can we have a hint or two?");
    expect(reply).toContain(hint.text);
  });

  it("finds RetiredCoder's announcement through the solver facts on bits/135 alone", async () => {
    const collection = await requireCollection("bits");
    const file = "bits/retiredcoder-2026-07-28";
    const solved = await requirePuzzle("bits/135");
    const neighbor = await requirePuzzle("bits/134");
    const announcement = citedArchivedSources(solved, collection).find(
      ({ source }) => source.file === file,
    );
    expect(announcement?.citedBy).toBe("puzzle");
    expect(
      citedArchivedSources(neighbor, collection).map(({ source }) => source.file),
    ).not.toContain(file);
  });

  it.each([9, 11])("links PEP Puzzle %i to kevler0x's shared write-up", async (number) => {
    const collection = await requireCollection("pep-puzzles");
    const puzzle = await requirePuzzle(`pep-puzzles/${number}`);
    const file = "pep-puzzles/kevler0x-2026-08-21";
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => source.file === file,
    );
    expect(post?.citedBy).toBe("puzzle");
    const copy = readFileSync(path.join(root, `${file}.md`), "utf8");
    const transcript = copy.split("\n## Transcript\n")[1]?.split("\n## Comments\n")[0];
    expect(transcript).toContain(`**Puzzle ${number}:**`);
  });

  it("keeps the GIF thread's 63 distinct comments and expanded method spoiler", () => {
    const markdown = readFileSync(
      path.join(root, "iamabananaamaa/iamabananaamaa-2013-12-22.md"),
      "utf8",
    );
    const ids = [...markdown.matchAll(/^\*\*.+, \[(\w+)\]\(/gm)].map((match) => match[1]);
    expect(ids).toHaveLength(63);
    expect(new Set(ids).size).toBe(63);
    expect(markdown.match(/^> \[deleted\]$/gm)).toHaveLength(6);
    expect(ids).toContain("ce82k33");
    expect(ids).toContain("ce84vn6");
    const method = markdown.split("[ce86ejm]")[1]?.split("\n**")[0];
    expect(method).toContain("images can be 'merged' with ZIP/RAR files");
    expect(method).toContain("a file called MEGAN.txt, with a string inside of it");
    expect(method).toContain("referring to MEGAN-35, a kind of hash");
    expect(method).toContain("which turned out to be an ATOM-128 hash");
    expect(method).toContain("When decrypted, it gave you the private key!");
    expect(markdown).not.toContain("](#s ");
  });

  it("hands the GIF thread archive to its puzzle, not the neighboring Caesar puzzle", async () => {
    const file = "iamabananaamaa/iamabananaamaa-2013-12-22";
    const gif = await requirePuzzle("iamabananaamaa/gif");
    const caesar = await requirePuzzle("iamabananaamaa/caesar");
    const collection = await requireCollection(gif.collection());
    expect(citedArchivedSources(gif, collection).map(({ source }) => source.file)).toContain(file);
    expect(citedArchivedSources(caesar, collection).map(({ source }) => source.file)).not.toContain(
      file,
    );
  });

  it("keeps the Wickex thread's 29 comments without inventing the missing key", () => {
    const markdown = readFileSync(path.join(root, "wickex/wickex-2013-12-23.md"), "utf8");
    const ids = [...markdown.matchAll(/^\*\*.+, \[(\w+)\]\(/gm)].map((match) => match[1]);
    expect(ids).toHaveLength(29);
    expect(new Set(ids).size).toBe(29);
    expect(markdown.match(/^> \[deleted\]$/gm)).toHaveLength(4);
    expect(markdown).toContain("STI...I5Z");
    const method = markdown.split("[ce87ss1]")[1]?.split("\n**")[0];
    expect(method).toContain("Hex -> Text -> Youtube URL");
    expect(method).toContain("loaded the Youtube video into Audacity");
    expect(method).toContain("loaded into Sonic Visualiser");
    expect(method).toContain("That string in Brainwallet.org was the private key.");
  });

  it("keeps the Natasha Otomoski question and akkort's answer in their own posts", async () => {
    const puzzle = await requirePuzzle("natasha-otomoski");
    const collection = await requireCollection(puzzle.collection());
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => sourceUrl(source) === puzzle.sourceUrl(),
    );
    assert(post?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${post.source.file}.md`), "utf8");
    const [opening, comments] = copy.split("\n## Comments\n");
    expect(opening?.split("\n## Transcript\n")[1]).toContain(
      "WhyTheCombOfNatashaOtomoskiHas21Teeth?.txt",
    );
    assert(comments);
    const ids = [...comments.matchAll(/^\*\*.+, \[msg(\d+)\]\(/gm)].map((match) => match[1]);
    expect(ids).toHaveLength(394);
    expect(new Set(ids).size).toBe(394);
    expect(comments.split("[msg52231664]")[1]?.split("\n**")[0]).toContain(
      "SheHadTheIdeaWhileCombingHerHair",
    );
    expect(comments.split("[msg52236254]")[1]?.split("\n**")[0]).toContain("base58 decoded key is");
  });

  it("keeps the 80-bit hint with the example range, before the address went public", async () => {
    const puzzle = await requirePuzzle("80-bit");
    const collection = await requireCollection(puzzle.collection());
    const hint = puzzle.hints().find(({ text }) => text.includes("80 contiguous bits"));
    assert(hint);
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => sourceUrl(source) === hint.source,
    );
    assert(post?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${post.source.file}.md`), "utf8");
    const transcript = copy.split("\n## Transcript\n")[1];
    expect(transcript).toContain("This will be in the form (just an example):");
    expect(transcript).toContain(hint.text);
  });

  it("keeps both ends of the 80-bit range in the cited reply", async () => {
    const puzzle = await requirePuzzle("80-bit");
    const collection = await requireCollection(puzzle.collection());
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => sourceUrl(source) === puzzle.sourceUrl(),
    );
    assert(post?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${post.source.file}.md`), "utf8");
    const transcript = copy.split("\n## Transcript\n")[1];
    expect(transcript).toContain("BTC Address(c): 1ECDLP8osCZHBB1LH5PVAUfFegeMgFb52q");
    const range = puzzle.hints().find((hint) => hint.text.startsWith("minKey = "));
    assert(range);
    expect(transcript?.match(/(?:min|max)Key = 0x[\da-f]+/gu)?.join(" ")).toBe(range.text);
  });

  it("keeps the 80-bit answer through the last line of the forum's code box", async () => {
    const puzzle = await requirePuzzle("80-bit");
    const collection = await requireCollection(puzzle.collection());
    const answer = puzzle.hints().find((hint) => hint.text.startsWith("minKey = "))?.answer;
    assert(answer);
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => sourceUrl(source) === answer.source,
    );
    assert(post?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${post.source.file}.md`), "utf8");
    const code = copy.split("```text\n")[1]?.split("\n> ```")[0];
    expect(code).toContain("assert shift == 361");
    expect(code?.split("\n").at(-1)).toBe(`> ${answer.text.split("; ").at(-1)}`);
  });

  it("keeps the Phy opening post with its picture and the J restored", async () => {
    const phy = await requirePuzzle("phy");
    const posts = citedArchivedSources(phy, await requireCollection(phy.collection()));
    const opening = posts.find(({ source }) => sourceUrl(source) === phy.sourceUrl());
    assert(opening?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${opening.source.file}.md`), "utf8");
    const transcript = copy.split("\n## Transcript\n")[1];
    expect(transcript).toContain("no loose ends, no hashing.\n> ```");
    expect(transcript).toContain("```text\n> J0d1vHyL");
    expect(transcript).toContain("../../phy/puzzle.png");
    expect(transcript).toContain('missing "J" character');
  });

  it.each(["67170689", "67218400"])("keeps just the Phy hint from msg%s", async (id) => {
    const phy = await requirePuzzle("phy");
    const hint = phy.hints().find(({ source }) => source.endsWith(`#msg${id}`));
    assert(hint);
    const posts = citedArchivedSources(phy, await requireCollection(phy.collection()));
    const reply = posts.find(({ source }) => sourceUrl(source) === hint.source);
    assert(reply?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${reply.source.file}.md`), "utf8");
    expect(copy.split("\n## Transcript\n")[1]?.trim()).toBe(`> ${hint.text}`);
  });

  it("shares the Phy correction with the 80-bit author profile", async () => {
    const phy = await requirePuzzle("phy");
    const hint = phy.hints().find(({ source }) => source.endsWith("#msg66991304"));
    assert(hint);
    const posts = citedArchivedSources(phy, await requireCollection(phy.collection()));
    const reply = posts.find(({ source }) => sourceUrl(source) === hint.source);
    assert(reply?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${reply.source.file}.md`), "utf8");
    const transcript = copy.split("\n## Transcript\n")[1];
    expect(transcript).toContain("My cat is not part of this puzzle");
    expect(transcript).toContain(`Fixed first post. ${hint.text}`);

    const other = await requirePuzzle("80-bit");
    expect(citedArchivedSources(other, await requireCollection(other.collection()))).toContainEqual(
      {
        citedBy: "author",
        source: reply.source,
      },
    );
  });

  it("keeps both bounty addresses in the TORCHED H34R7S opening post", async () => {
    const puzzle = await requirePuzzle("coin-artist/torched-h34r7s");
    const collection = await requireCollection(puzzle.collection());
    const post = citedArchivedSources(puzzle, collection).find(
      ({ source }) => sourceUrl(source) === puzzle.sourceUrl(),
    );
    assert(post?.citedBy === "puzzle");
    const copy = readFileSync(path.join(root, `${post.source.file}.md`), "utf8");
    const transcript = copy.split("\n## Transcript\n")[1];
    expect(transcript).toContain("1TLSNYAx5P6Yjie3cF97fZh9U4B5UZ7PF");
    expect(transcript).toContain("1FLAMEN6rq2BqMnkUmsJBqCGWdwgVKcegd");
  });

  it("hands the Wickex thread archive to its puzzle without adding a private key", async () => {
    const puzzle = await requirePuzzle("wickex/youtube");
    const collection = await requireCollection(puzzle.collection());
    expect(citedArchivedSources(puzzle, collection).map(({ source }) => source.file)).toContain(
      "wickex/wickex-2013-12-23",
    );
    expect(puzzle.toJSON()).not.toHaveProperty("key");
  });

  it("exposes Wickex's four published steps without filling the missing secrets", async () => {
    const puzzle = await requirePuzzle("wickex/youtube");
    const stages = puzzle.toJSON().stages;
    const method = "https://www.reddit.com/r/bitcoinpuzzles/comments/1ti0uw/comment/ce87ss1/";
    expect(stages?.map(({ name }) => name)).toEqual([
      "Hex",
      "Morse",
      "Second video",
      "Brainwallet.org",
    ]);
    expect(stages?.map(({ answer }) => answer?.text)).toEqual([
      "Hex -> Text -> Youtube URL",
      "I personally loaded the Youtube video into Audacity to make it more clear, but it was morse code -> text.",
      "That was a bit.ly which went to the second video. That video was loaded into Sonic Visualiser and that had a string encoded into the sound.",
      "That string in Brainwallet.org was the private key.",
    ]);
    expect(stages?.map(({ answer }) => [answer?.source, answer?.date])).toEqual(
      Array.from({ length: 4 }, () => [method, "2013-12-23"]),
    );
    expect(stages?.map(({ techniques }) => techniques ?? [])).toEqual([
      [],
      [{ name: "morse", source: method }],
      [{ name: "steganography", source: method }],
      [{ name: "sha256-brainwallet", source: method }],
    ]);
    expect(stages?.flatMap(({ artifacts }) => artifacts.map(({ url }) => url))).toEqual([
      puzzle.sourceUrl(),
      "https://www.reddit.com/r/bitcoinpuzzles/comments/1ti0uw/comment/ce86ukc/",
      "https://www.reddit.com/r/bitcoinpuzzles/comments/1ti0uw/comment/ce86v8h/",
      "https://www.reddit.com/r/bitcoinpuzzles/comments/1ti0uw/comment/ce86xa9/",
    ]);
    expect(puzzle.toJSON()).not.toHaveProperty("key");
  });

  it("anchors Wickex's stage answers and artifacts in the thread archive", async () => {
    const puzzle = await requirePuzzle("wickex/youtube");
    const archive = readFileSync(path.join(root, "wickex/wickex-2013-12-23.md"), "utf8");
    const publishedMethod = archive.split("[ce87ss1]")[1]?.split("\n**")[0];
    expect(puzzle.stages()).toHaveLength(4);
    for (const entry of puzzle.stages()) {
      expect(publishedMethod).toContain(entry.answer?.text);
      expect(archive).toContain(entry.answer?.source);
      for (const item of entry.artifacts) {
        expect(archive).toContain(item.url);
      }
    }
  });

  it("matches the URL a record cites, not a page whose URL starts with it", async () => {
    const puzzle = await requirePuzzle("satoshi-birthday-quiz");
    const files = citedArchivedSources(puzzle, await requireCollection(puzzle.collection())).map(
      ({ citedBy, source }) => `${citedBy} ${source.file}`,
    );

    /* The author's comment URL starts with the block 18 thread's, which only quizchain/18 cites. */
    expect(files).toContain("author satoshi-birthday-quiz/aoinakamoto-2019-04-10-ekjcc1k");
    expect(files).not.toContain("puzzle quizchain/aoinakamoto-2019-04-10-bbij0e");
    expect(files).not.toContain("author quizchain/aoinakamoto-2019-04-10-bbij0e");
  });
});
