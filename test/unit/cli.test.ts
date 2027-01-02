import { execFile, spawn } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { describe, expect, it } from "vite-plus/test";
import { cliCommands } from "../../src/commands/index.ts";
import { collectionKeys } from "../../src/core/registry.ts";
import { puzzlesTools } from "../../src/tools.ts";
import { ASSETS, CHECKOUT_ASSETS } from "../support/assets.ts";

const execute = promisify(execFile);

/* The whole export runs past the 1 MiB execFile allows by default. */
const STDOUT_LIMIT = 16 * 1024 * 1024;

async function puzzles(...args: readonly string[]): Promise<string> {
  const { stdout } = await execute(process.execPath, ["src/cli.ts", ...args], {
    cwd: process.cwd(),
    maxBuffer: STDOUT_LIMIT,
  });
  return stdout.trim();
}

/* The CLI prints JSON it built itself, so the tests trust its shape and only check the values. */
async function json<T>(...args: readonly string[]): Promise<T> {
  return JSON.parse(await puzzles(...args)) as T;
}

/* A tool answer as the CLI prints it: links for paths, and no files line. */
async function linked(
  answer: Promise<{ readonly content: readonly { readonly text: string }[] }>,
): Promise<string> {
  const lines = ((await answer).content[0]?.text ?? "").split("\n");
  return lines
    .filter((line) => !line.startsWith("files: "))
    .join("\n")
    .replaceAll(/(?<=[\t ])assets\//gu, `${CHECKOUT_ASSETS}/assets/`);
}

interface Failure {
  readonly code: number;
  readonly stderr: string;
  readonly stdout: string;
}

/*
 * A failed command rejects with its streams attached, so the test reads what a script would see.
 * The child has no fetch stub, so none of its commands may reach a balance lookup.
 */
async function failure(...args: readonly string[]): Promise<Failure> {
  try {
    await execute(process.execPath, ["src/cli.ts", ...args], { cwd: process.cwd() });
  } catch (error) {
    const { code, stderr, stdout } = error as Failure;
    return { code, stderr, stdout };
  }
  throw new Error(`puzzles ${args.join(" ")} exited 0`);
}

/*
 * Runs the CLI with `test/support/fetch-stub.ts` in place of the network, so a balance pass is read
 * the way a script reads it: both streams and the exit code, whether it failed or not. The
 * Etherscan key is blanked, so Ethereum asks Blockscout whatever the shell holds.
 */
async function stubbed(failing: string, ...args: readonly string[]): Promise<Failure> {
  try {
    const { stderr, stdout } = await execute(
      process.execPath,
      ["--import", "./test/support/fetch-stub.ts", "src/cli.ts", ...args],
      {
        cwd: process.cwd(),
        env: { ...process.env, ETHERSCAN_API_KEY: "", PUZZLES_FETCH_FAIL: failing },
      },
    );
    return { code: 0, stderr, stdout };
  } catch (error) {
    const { code, stderr, stdout } = error as Failure;
    return { code, stderr, stdout };
  }
}

/*
 * Starts `puzzles mcp` with the given words and answers its `initialize`. Stdin stays open until
 * the reply, because the SDK 2 transport drops a call once its input closes.
 */
async function initialize(
  ...args: readonly string[]
): Promise<{ readonly serverInfo: { readonly name: string; readonly description?: string } }> {
  const child = spawn(process.execPath, ["src/cli.ts", "mcp", ...args], { cwd: process.cwd() });
  const request = {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "cli-test", version: "0" },
    },
  };
  child.stdout.setEncoding("utf8");
  child.stdin.write(`${JSON.stringify(request)}\n`);
  let output = "";
  try {
    return await new Promise((resolve, reject) => {
      child.once("error", reject);
      child.once("exit", (code) => {
        reject(new Error(`puzzles mcp exited ${code} before answering`));
      });
      child.stdout.on("data", (chunk: string) => {
        output += chunk;
        const line = output.split("\n").find((entry) => entry.includes('"id":1'));
        if (line !== undefined) {
          resolve((JSON.parse(line) as { result: Awaited<ReturnType<typeof initialize>> }).result);
        }
      });
    });
  } finally {
    child.kill();
  }
}

describe.concurrent("puzzles CLI", () => {
  it("prints machine-readable statistics", async () => {
    const result = await json<{ readonly total: number; readonly unsolved: number }>(
      "stats",
      "--json",
    );

    expect(result.total).toBe(589);
    expect(result.unsolved).toBe(111);
  });

  it("shows a puzzle by universal identifier", async () => {
    const result = await json<{ readonly id: string; readonly status: string }>(
      "show",
      "bits/1",
      "--json",
    );

    expect(result).toMatchObject({ id: "bits/1", status: "solved" });
  });

  it("prints the whole record of a puzzle as the tool does", async () => {
    const { showTool } = await import("../../src/tool-operations.ts");
    const derived = await puzzles("show", "quizchain/6");
    const inherited = await puzzles("show", "bits/71");

    expect(derived).toBe(await linked(showTool("quizchain/6")));
    expect(derived).toContain("(wif, derived from the published recipe)");
    expect(inherited).toBe(await linked(showTool("bits/71")));
    expect(inherited).toContain("collection hints: 1");
    expect(await puzzles("show", "bits/71", "--all-transactions")).toBe(
      await linked(showTool("bits/71", true)),
    );
  });

  it("prints the stages of a puzzle as the tool does", async () => {
    const { stagesTool } = await import("../../src/tool-operations.ts");
    const output = await puzzles("stages", "gsmg");
    const staged = await json<{ readonly stages: readonly { readonly name: string }[] }>(
      "stages",
      "gsmg",
      "--json",
    );

    expect(output).toBe(await linked(stagesTool("gsmg")));
    expect(output).toContain(
      `\t\tpuzzle image\thttps://gsmg.io/puzzle\t${CHECKOUT_ASSETS}/assets/gsmg/puzzle.png`,
    );
    expect(staged.stages.map((stage) => stage.name)).toEqual([
      "phase 1",
      "phase 2",
      "phase 3",
      "phase 3.2.1",
      "phase 3.2.2",
      "SalPhaseIon",
      "Cosmic Duality",
    ]);
    expect((await puzzles("stages", "bits/71")).trim()).toBe("bits/71: no stages recorded");
  });

  it("lists the files a puzzle ships with the digests the record pins", async () => {
    const { get } = await import("../../src/core/dataset.ts");
    const listed = await json<{ readonly assets: readonly { readonly sha256: string }[] }>(
      "assets",
      "gsmg",
      "--json",
    );

    expect((await puzzles("assets", "gsmg")).split("\n").slice(0, 2)).toEqual([
      "gsmg: 6 files, 0 archived sources",
      "puzzle\tassets/gsmg/puzzle.png\t29931 bytes\tsha256 38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830\torigin https://gsmg.io/puzzle\tarchive https://web.archive.org/web/20201112011308id_/https://gsmg.io/puzzle",
    ]);
    expect(listed.assets).toEqual(
      (await get("gsmg"))
        ?.assetLinks()
        .map((link) => ({ ...link, url: link.url.replace(ASSETS, CHECKOUT_ASSETS) })),
    );
    expect(await puzzles("assets", "bitaps")).toBe("bitaps: no files and no archived sources");
  });

  it("lists the archived copies of the pages a puzzle cites, its own before its author's", async () => {
    const listed = await json<{
      readonly sources: readonly { readonly citedBy: string; readonly path: string }[];
    }>("assets", "quizchain2/34", "--json");

    expect(listed.sources.map(({ citedBy, path }) => `${citedBy} ${path}`)).toEqual([
      "puzzle assets/sources/quizchain2/aoinakamoto-2019-06-09-byqc7s.md",
      "puzzle assets/sources/quizchain2/aoinakamoto-2019-06-09-byqc7s.png",
      "author assets/sources/satoshi-birthday-quiz/aoinakamoto-2019-04-05-b9l37o.md",
      "author assets/sources/satoshi-birthday-quiz/aoinakamoto-2019-04-05-b9l37o.png",
      "author assets/sources/satoshi-birthday-quiz/aoinakamoto-2019-04-10-ekjcc1k.md",
      "author assets/sources/satoshi-birthday-quiz/aoinakamoto-2019-04-10-ekjcc1k.png",
    ]);
  });

  it("writes the bytes --read fetched to stdout and their digest to stderr", async () => {
    const read = async (reply: string, path: string): Promise<Failure> => {
      try {
        const { stderr, stdout } = await execute(
          process.execPath,
          [
            "--import",
            "./test/support/asset-fetch-stub.ts",
            "src/cli.ts",
            "assets",
            "gsmg",
            "--read",
            path,
          ],
          { cwd: process.cwd(), env: { ...process.env, PUZZLES_ASSET_REPLY: reply } },
        );
        return { code: 0, stderr, stdout };
      } catch (error) {
        const { code, stderr, stdout } = error as Failure;
        return { code, stderr, stdout };
      }
    };

    const page = await read("file:assets/gsmg/phase2.txt", "assets/gsmg/phase2.txt");
    const other = await read(
      "file:assets/zden/codex-protocol/solution.md",
      "assets/gsmg/phase2.txt",
    );
    const larger = await read("file:assets/gsmg/phase3.txt", "assets/gsmg/phase2.txt");
    const unknown = await failure("assets", "gsmg", "--read", "assets/gsmg/nope.txt");

    expect(page.code).toBe(0);
    expect(page.stdout).toMatch(/^U2FsdGVkX18GKGYS/);
    expect(page.stderr).toContain(
      "assets/gsmg/phase2.txt 910 bytes sha256 5e583d5b8626aa80f8a1ae61e7ad62fb2640bedb73fcc12ba68fa13b15dfa94d the bytes the record pins from https://raw.githubusercontent.com/agntn/puzzles/",
    );
    expect(other.code).toBe(1);
    expect(other.stdout).toBe("");
    expect(other.stderr).toContain("holds other bytes, 722 with SHA-256 ");
    expect(larger.stderr).toContain("phase2.txt answered more than 910 bytes");
    expect(unknown.stderr.trim()).toBe(
      'Invalid read: "assets/gsmg/nope.txt" is not a file of gsmg; run puzzles assets gsmg for the list',
    );
  });

  it("checks the repository's own copies and exits 0 when every file matches", async () => {
    /* execFile rejects on a non-zero exit, so resolving proves the check passed. */
    const output = await puzzles("assets", "zden/level-1", "--check", "assets/zden");

    expect(output.split("\n").map((line) => line.split("\t")[0])).toEqual(["MATCH", "MATCH"]);
  });

  it("reports an unreadable copy without dropping the next file", async () => {
    const directory = mkdtempSync(join(tmpdir(), "puzzles-assets-"));
    try {
      mkdirSync(join(directory, "level-1/puzzle.png"), { recursive: true });
      copyFileSync("assets/zden/level-1/solver.png", join(directory, "level-1/solver.png"));
      const args = ["assets", "zden/level-1", "--check", directory];
      const result = await failure(...args, "--json");
      expect(result.code).toBe(1);
      expect(JSON.parse(result.stdout)).toMatchObject({
        assets: [
          { file: "level-1/puzzle.png", status: "UNREADABLE", error: "EISDIR" },
          { file: "level-1/solver.png", status: "MATCH" },
        ],
      });
      const text = await failure(...args);
      expect(text.code).toBe(1);
      expect(text.stdout.trim().split("\n")).toEqual([
        expect.stringMatching(/^UNREADABLE\tpuzzle\tlevel-1\/puzzle\.png\t.*\tEISDIR$/u),
        expect.stringMatching(/^MATCH\tsolution\tlevel-1\/solver\.png\t/u),
      ]);
    } finally {
      rmSync(directory, { recursive: true });
    }
  });

  it("reports a changed or missing local copy and exits 1", async () => {
    const directory = mkdtempSync(join(tmpdir(), "puzzles-assets-"));
    try {
      copyFileSync("assets/gsmg/puzzle.png", join(directory, "puzzle.png"));
      writeFileSync(join(directory, "phase2.txt"), "not the page\n");
      const result = await failure("assets", "gsmg", "--check", directory, "--json");
      const checked = JSON.parse(result.stdout) as {
        readonly assets: readonly {
          readonly actual?: { readonly bytes: number };
          readonly file: string;
          readonly status: string;
        }[];
      };

      expect(result.code).toBe(1);
      expect(checked.assets.map(({ file, status }) => `${status} ${file}`)).toEqual([
        "MATCH puzzle.png",
        "MISSING follow-the-white-rabbit.png",
        "MISMATCH phase2.txt",
        "MISSING phase3.txt",
        "MISSING salphaseion.txt",
        "MISSING cosmic-duality.txt",
      ]);
      expect(checked.assets.map((asset) => asset.actual?.bytes)).toEqual([
        undefined,
        undefined,
        13,
        undefined,
        undefined,
        undefined,
      ]);
    } finally {
      rmSync(directory, { recursive: true });
    }
  });

  it("fetches each file from the author's URL with --live and keeps a failed fetch apart", async () => {
    const live = async (reply: string, ...extra: readonly string[]): Promise<Failure> => {
      try {
        const { stderr, stdout } = await execute(
          process.execPath,
          [
            "--import",
            "./test/support/asset-fetch-stub.ts",
            "src/cli.ts",
            "assets",
            "zden/level-4",
            "--live",
            ...extra,
          ],
          { cwd: process.cwd(), env: { ...process.env, PUZZLES_ASSET_REPLY: reply } },
        );
        return { code: 0, stderr, stdout };
      } catch (error) {
        const { code, stderr, stdout } = error as Failure;
        return { code, stderr, stdout };
      }
    };
    const statuses = (result: Failure): string[] =>
      result.stdout
        .trim()
        .split("\n")
        .map((line) => line.split("\t").slice(0, 2).join(" "));

    const same = await live("file:assets/zden/level-4/puzzle.png");
    const changed = await live("file:assets/zden/level-4/solution.md", "--json");
    const partial = await live("status:206");
    const gone = await live("status:404");
    const down = await live("error");

    expect(same.stderr).toBe("fetch https://crypto.haluska.sk/crypto4.png\n");
    expect([same.code, ...statuses(same)]).toEqual([0, "MATCH puzzle", "NO_ORIGIN solution"]);
    expect(changed.code).toBe(1);
    expect(
      (JSON.parse(changed.stdout) as { readonly assets: readonly { readonly actual?: unknown }[] })
        .assets[0]?.actual,
    ).toEqual({
      sha256: "5cdb68b30249f057ecc71a4858200a6f15580846407daa6422b089cd9676c447",
      bytes: 916,
    });
    expect([partial.code, ...statuses(partial)]).toEqual([
      0,
      "UNREACHABLE puzzle",
      "NO_ORIGIN solution",
    ]);
    expect(partial.stdout).toContain("HTTP 206");
    expect([gone.code, ...statuses(gone)]).toEqual([0, "UNREACHABLE puzzle", "NO_ORIGIN solution"]);
    expect(gone.stdout).toContain("HTTP 404");
    expect(down.stdout).toContain("fetch failed");
  });

  it("refuses --read with --json before a byte reaches stdout", async () => {
    await expect(
      failure("assets", "gsmg", "--read", "assets/gsmg/phase2.txt", "--json"),
    ).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid read: writes the file's bytes to stdout, so it takes no --json\n",
    });
  });

  it("refuses --check together with --live", async () => {
    const result = await failure("assets", "gsmg", "--check", "assets/gsmg", "--live");

    expect(result.code).toBe(1);
    expect(result.stderr.trim()).toBe("Invalid read: pass one of --read, --check and --live");
  });

  it("prints the hints that hold for a puzzle as the tool does", async () => {
    const output = await puzzles("hints", "warp/challenge-1");

    expect(output.split("\n")).toEqual([
      "warp/challenge-1: 1 hint",
      "hints: 1",
      "\tofficial\t-\tthis passphrase is 2 random alphanumeric characters, such as 'X9'.\tsource: https://keybase.io/warp\tconfirmation: https://web.archive.org/web/20131213023906/https://keybase.io/warp/warp_1.0.6_SHA256_e68d4587b0e2ec34a7b554fbd1ed2d0fedfaeacf3e47fbb6c5403e252348cbfc.html (Wayback capture of the challenge page)",
    ]);
  });

  it("dates a hint the author tweeted and names the page that links it", async () => {
    const output = await puzzles("hints", "zden/demobit-2018");

    expect(output.split("\n")).toEqual([
      "zden/demobit-2018: 3 hints",
      "hints: 3",
      "\tofficial\t2018-02-13 08:06:12\toh it was just enough to visit the website written at the bottom, there you have also a link to the public address\tsource: https://www.reddit.com/r/bitcoinpuzzles/comments/7wcrdz/ongoing_bitcoin_crypto_puzzle_reward_0034_btc/\tconfirmation: https://web.archive.org/web/20230610082443/https://old.reddit.com/r/bitcoinpuzzles/comments/7wcrdz/ongoing_bitcoin_crypto_puzzle_reward_0034_btc/ (Wayback capture of the thread, with this reply to EugeneJudo)",
      "\tofficial\t2018-02-21 11:38:21\tHint #1 for the unsolved Demobit puzzle is the hash of inner data block with lines overlap. It is not the hash of the private key! SHA-256: 1c10494cf872ac2b896f52b2c93f58c23049f5be9455fef3ed4f9d9bf84fe600\tsource: https://twitter.com/Zd3N/status/966275899757879298\tconfirmation: https://web.archive.org/web/20180316114954/http://crypto.haluska.sk/ (Wayback capture of the puzzle page, which links Hint #1 to this tweet)",
      "\tcommunity\t2018-03-04 13:01:52\tFor me there is 7 characters shown on the sides, and 44 in the middle.\tsource: https://www.reddit.com/r/bitcoinpuzzles/comments/7wcrdz/ongoing_bitcoin_crypto_puzzle_reward_0034_btc/dv5wgzj/",
    ]);
  });

  it("hands a script the collection's hint, which the record alone leaves out", async () => {
    const record = await json<{ readonly hints?: readonly unknown[] }>("show", "bits/71", "--json");
    const hints = await json<Record<string, unknown>>("hints", "bits/71", "--json");

    expect(record.hints).toBeUndefined();
    expect(hints).toEqual({
      hints: [
        {
          kind: "official",
          date: "2017-04-27 06:41:08",
          text: "There is no pattern. It is just consecutive keys from a deterministic wallet (masked with leading 000...0001 to set difficulty).",
          source: "https://bitcointalk.org/index.php?topic=1306983.msg18765941#msg18765941",
          confirmation: {
            url: "https://web.archive.org/web/20200509045914/https://bitcointalk.org/index.php?topic=1306983.msg18765941",
            description: "Wayback capture of the thread page",
          },
        },
      ],
      hintAssets: [],
    });
  });

  it("prints the comment in the Janus hint SVG, then the file", async () => {
    const output = await puzzles("hints", "zden/decred-janus");
    const hints = await json<Record<string, unknown>>("hints", "zden/decred-janus", "--json");

    expect(output.split("\n")).toEqual([
      "zden/decred-janus: 1 hint, 1 hint asset",
      "hints: 1",
      "\tofficial\t-\t33*bbb\tsource: https://crypto.haluska.sk/decred_tree_hint.svg\tconfirmation: https://web.archive.org/web/20181219152809/http://crypto.haluska.sk/decred_tree_hint.svg (Wayback capture of the hint SVG)",
      `hint assets: ${CHECKOUT_ASSETS}/assets/zden/decred-janus/hint.svg`,
    ]);
    expect(hints).toEqual({
      hints: [
        {
          kind: "official",
          text: "33*bbb",
          source: "https://crypto.haluska.sk/decred_tree_hint.svg",
          confirmation: {
            url: "https://web.archive.org/web/20181219152809/http://crypto.haluska.sk/decred_tree_hint.svg",
            description: "Wayback capture of the hint SVG",
          },
        },
      ],
      hintAssets: [
        {
          kind: "hint",
          file: "decred-janus/hint.svg",
          path: "assets/zden/decred-janus/hint.svg",
          url: `${CHECKOUT_ASSETS}/assets/zden/decred-janus/hint.svg`,
          sha256: "3f518b69e8c447565a8560edb87855d0a186ecc5f99b8c5811f366e51c81efc1",
          bytes: 22761,
          origin: "https://crypto.haluska.sk/decred_tree_hint.svg",
          archive:
            "https://web.archive.org/web/20181219152809id_/http://crypto.haluska.sk/decred_tree_hint.svg",
        },
      ],
    });
  });

  it("does not treat the 1bitcoin 777 sat notarization as the claim", async () => {
    const record = await json<{
      readonly solve_date?: string;
      readonly solve_time?: number;
      readonly transactions?: readonly {
        readonly tx_type: string;
        readonly txid: string;
        readonly date: string;
        readonly amount: number;
      }[];
    }>("show", "zden/1bitcoin-white-paper", "--json");

    expect(record.solve_date).toBe("2021-05-19 18:42:33");
    expect(record.solve_time).toBe(3344162);
    expect(record.transactions).toEqual([
      {
        tx_type: "funding",
        txid: "063a1913256940e72237419cada939694f4f361d6a1bd2461c5b8387d1b77cb3",
        date: "2021-04-11 01:46:31",
        amount: 0.00117578,
      },
      {
        tx_type: "decrease",
        txid: "252f49ac38fd858d74baea65e98e44b882d98e794e91426dcc91e62f80d33b56",
        date: "2021-05-15 05:35:18",
        amount: 0.00000777,
      },
      {
        tx_type: "increase",
        txid: "40138a9fbdbd160df3538efc6a574b7dfc1a98426c3e6046cda0a5892bf17cf6",
        date: "2021-05-15 23:54:05",
        amount: 0.00661489,
      },
      {
        tx_type: "claim",
        txid: "40b500597aa1d6904db01d36945871a55c5b3a400c4218992d3fbe901cd414b3",
        date: "2021-05-19 18:42:33",
        amount: 0.00732196,
      },
    ]);
  });

  it("quotes the 1bitcoin notarization sentence the author published", async () => {
    const output = await puzzles("hints", "zden/1bitcoin-white-paper");
    const hints = await json<Record<string, unknown>>(
      "hints",
      "zden/1bitcoin-white-paper",
      "--json",
    );

    expect(output.split("\n")).toEqual([
      "zden/1bitcoin-white-paper: 1 hint",
      "hints: 1",
      "\tofficial\t-\tArtwork is also notarized on the Bitcoin blockchain by a transaction of 777 Satoshis from the puzzle's address. The SHA-256 fingerprint from this image creates the private key of the notarization wallet.\tsource: https://crypto.haluska.sk/\tconfirmation: https://web.archive.org/web/20210729030148/https://crypto.haluska.sk/ (Wayback capture of the puzzle page)",
    ]);
    expect(hints).toEqual({
      hints: [
        {
          kind: "official",
          text: "Artwork is also notarized on the Bitcoin blockchain by a transaction of 777 Satoshis from the puzzle's address. The SHA-256 fingerprint from this image creates the private key of the notarization wallet.",
          source: "https://crypto.haluska.sk/",
          confirmation: {
            url: "https://web.archive.org/web/20210729030148/https://crypto.haluska.sk/",
            description: "Wayback capture of the puzzle page",
          },
        },
      ],
      hintAssets: [],
    });
  });

  it("lists the hint files a record ships, in text and in JSON", async () => {
    const output = await puzzles("hints", "gsmg");
    const hints = await json<Record<string, unknown>>("hints", "gsmg", "--json");

    expect(output.split("\n")).toEqual([
      "gsmg: 1 hint asset",
      `hint assets: ${CHECKOUT_ASSETS}/assets/gsmg/follow-the-white-rabbit.png`,
    ]);
    expect(hints).toEqual({
      hints: [],
      hintAssets: [
        {
          kind: "hint",
          file: "follow-the-white-rabbit.png",
          path: "assets/gsmg/follow-the-white-rabbit.png",
          url: `${CHECKOUT_ASSETS}/assets/gsmg/follow-the-white-rabbit.png`,
          sha256: "5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f",
          bytes: 1958,
          origin: "https://gsmg.io/img/follow_the_white_rabbit.png",
          archive:
            "https://web.archive.org/web/20201115074715id_/https://gsmg.io/img/follow_the_white_rabbit.png",
        },
      ],
    });
  });

  it("says so when a puzzle has no hints and exits 0", async () => {
    await expect(puzzles("hints", "weave/2")).resolves.toBe("weave/2: no hints recorded");
  });

  it("exits 1 on an unknown puzzle like show does", async () => {
    const result = await failure("hints", "nope/1");

    expect(result.code).toBe(1);
    expect(result.stdout).toBe("");
    expect(result.stderr).toMatch(
      /^Puzzle not found: nope\/1\. Known collections: 80-bit, 9vw04, 3point5, ballet, /u,
    );
  });

  it("lists a single collection filtered by status", async () => {
    const result = await json<readonly { readonly id: string; readonly status: string }[]>(
      "list",
      "zden",
      "--status",
      "solved",
      "--json",
    );

    expect(result.length).toBeGreaterThan(0);
    expect(result.every((puzzle) => puzzle.status === "solved")).toBe(true);
    expect(result.every((puzzle) => puzzle.id.startsWith("zden/"))).toBe(true);
  });

  it("finds Oobit by its Bitcoin address and keeps the site's points out of the prize", async () => {
    const rows = await json("list", "--address", "1KKtnqLdK17ndRRwF8zaKZH6FSkSmTN6fk", "--json");

    expect(rows).toEqual([
      expect.objectContaining({ id: "oobit", chain: "bitcoin", prize: 0.01545 }),
    ]);
  });

  it("lists the puzzles of one chain, wherever their collection puts them", async () => {
    const result = await json<readonly { readonly id: string; readonly chain: string }[]>(
      "list",
      "--chain",
      "ethereum",
      "--json",
    );

    expect(result.every((puzzle) => puzzle.chain === "ethereum")).toBe(true);
    expect(result.map((puzzle) => puzzle.id)).toEqual([
      "cipher-in-circles",
      "crypto-puzzles/1",
      "crypto-puzzles/2",
      "doges-gambit/eth",
      "mineshop",
      "teikhos/0",
      "teikhos/1",
      "teikhos/2",
      "teikhos/3",
      "teikhos/4",
      "weave/7",
      "weave/9",
      "weave/11",
      "weave/13",
      "zden/xixoio",
      "zden/codex-protocol",
    ]);
  });

  it("takes a chain by symbol and narrows it further by status", async () => {
    const result = await json<readonly { readonly id: string; readonly status: string }[]>(
      "list",
      "--chain",
      "BTC",
      "--status",
      "expired",
      "--json",
    );

    expect(result.map((puzzle) => puzzle.id)).toEqual([
      "book-quiz",
      "satoshi-maze",
      "warp/warp-challenge-1",
      "warp/warp-challenge-2",
    ]);
  });

  it("lists the puzzles built with one technique, from a stage or a collection too", async () => {
    await expect(puzzles("list", "--technique", "beaufort")).resolves.toBe(
      "gsmg\tunsolved\t1.2565988 BTC\t1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe",
    );
    const atbash = await puzzles("list", "quizchain2", "--technique", "atbash");
    expect(atbash.split("\n").map((line) => line.split("\t")[0])).toEqual([
      "quizchain2/3",
      "quizchain2/7",
      "quizchain2/13",
      "quizchain2/27",
      "quizchain2/30",
      "quizchain2/34",
      "quizchain2/59",
      "quizchain2/60",
      "quizchain2/64",
    ]);
    const masked = await puzzles("list", "--technique", "masked-key-range");
    expect(masked.split("\n")).toHaveLength(256);
  });

  it("names the techniques when the filter is not one", async () => {
    const { code, stdout, stderr } = await failure("list", "--technique", "rot13");
    expect({ code, stdout }).toEqual({ code: 1, stdout: "" });
    expect(stderr).toMatch(
      /^Invalid technique: expected one of aes, ascii-private-key, atbash, .*, xor\n$/u,
    );
  });

  it("names the supported chains when the filter is not one", async () => {
    await expect(failure("list", "--chain", "solana")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr:
        "Invalid chain: expected one of arweave, base, bitcoin, bitcoincash, decred, dogecoin, ecash, ethereum, litecoin, monero, pepecoin\n",
    });
  });

  it("names the puzzle an address belongs to, in the case the chain fixes", async () => {
    const base58 = await json<readonly { readonly id: string }[]>(
      "list",
      "--address",
      "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      "--json",
    );
    const checksummed = await json<readonly { readonly id: string }[]>(
      "list",
      "--address",
      "0x5D663791E869Ca70C71E0A5F4cfD707f596265aa",
      "--json",
    );

    expect(base58.map((puzzle) => puzzle.id)).toEqual(["bits/1"]);
    expect(checksummed.map((puzzle) => puzzle.id)).toEqual(["zden/xixoio"]);
  });

  it("pages a long collection the way the list tool pages it", async () => {
    const page = await puzzles("list", "bits", "--limit", "2", "--offset", "70");
    const records = await json<readonly { readonly id: string }[]>(
      "list",
      "bits",
      "--limit",
      "2",
      "--offset",
      "70",
      "--json",
    );

    expect(page.split("\n").map((line) => line.split("\t")[0])).toEqual(["bits/71", "bits/72"]);
    expect(records.map((puzzle) => puzzle.id)).toEqual(["bits/71", "bits/72"]);
  });

  it("keeps every match when neither flag is given, and ends cleanly past the last one", async () => {
    const all = await puzzles("list", "bits");
    const past = await puzzles("list", "gsmg", "--offset", "9999");

    expect(all.split("\n")).toHaveLength(256);
    expect(past).toBe("");
  });

  it.each([
    ["--limit", "0", "Invalid arguments at --limit: must be >= 1"],
    ["--limit", "two", "Invalid arguments at --limit: must be integer"],
    ["--limit", "1.5", "Invalid arguments at --limit: must be integer"],
    ["--offset", "-1", "Invalid arguments at --offset: must be >= 0"],
  ])("refuses %s %s instead of paging by NaN", async (flag, value, message) => {
    await expect(failure("list", "bits", flag, value)).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: `${message}\n`,
    });
  });

  it.each([
    [["--chain", "ethereum"], "No puzzles match these filters.\n", ""],
    [
      ["--offset", "256"],
      "--offset 256 skipped every match. Try --offset 255 for the last one.\n",
      "",
    ],
    [["--offset", "256", "--json"], "", "[]\n"],
  ] as const)("explains an empty list in the terminal for %j", async (args, stderr, stdout) => {
    const terminal = "data:text/javascript,process.stdout.isTTY=process.stderr.isTTY=true";
    const result = await execute(process.execPath, [
      "--import",
      terminal,
      "src/cli.ts",
      "list",
      "bits",
      ...args,
    ]);

    expect(result).toEqual({ stderr, stdout });
  });

  it("prints nothing for an address outside the dataset", async () => {
    const result = await puzzles("list", "--address", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045");

    expect(result).toBe("");
  });

  it("lists every registered collection", async () => {
    const { collections } = await json<{
      readonly collections: readonly { readonly key: string; readonly total: number }[];
    }>("collections", "--json");

    expect(collections).toHaveLength(55);
    expect(collections.map((entry) => entry.key)).toContain("hash-collision");
  });

  it("lists authors and shows one, by author key or collection key", async () => {
    const rows = (await puzzles("authors")).split("\n");
    expect(rows).toHaveLength(47);
    expect(rows).toContain("zden: Zden (person), 1 collection: zden, 16 puzzles");

    const record = (await puzzles("authors", "warp")).split("\n");
    expect(record[0]).toBe("keybase\tKeybase\torganization");
    expect(record).toContain("collections: warp (6 puzzles)");
    expect(rows).toContain("gsmg: GSMG.io (organization), 1 collection: gsmg, 1 puzzle");
    expect((await puzzles("authors", "gsmg")).split("\n")).toContain(
      "collections: gsmg (1 puzzle)",
    );

    const entry = await json<{ readonly key: string; readonly puzzles: number }>(
      "authors",
      "peter-todd",
      "--json",
    );
    expect(entry).toMatchObject({ key: "peter-todd", puzzles: 6 });

    const missing = await failure("authors", "nobody");
    expect(missing.code).toBe(1);
    expect(missing.stderr).toMatch(
      /^Unknown author: nobody\. Known authors: ktimesg, gemfinderofx, bobby-lee, /u,
    );
  });

  it("runs the author and solver tools as commands of their own", async () => {
    const author = (await puzzles("author", "warp")).split("\n");
    const solver = await json<{ readonly solver: { readonly key: string } }>(
      "solver",
      "bits/135",
      "--json",
    );

    expect(author[0]).toBe("keybase\tKeybase\torganization");
    expect(solver.solver.key).toBe(
      (await json<{ readonly key: string }>("solvers", "bits/135", "--json")).key,
    );
  });

  it("lists solvers and shows one, by solver key or puzzle identifier", async () => {
    const rows = (await puzzles("solvers")).split("\n");
    expect(rows).toContain(
      "retired-coder: RetiredCoder (person), 4 solves: bits/120, bits/125, bits/130, bits/135, author of mini",
    );
    expect(rows).toContain(
      "wickex: Wickex (person), 1 solve: iamabananaamaa/gif, author of wickex",
    );

    const record = (await puzzles("solvers", "bits/135")).split("\n");
    expect(record[0]).toBe("retired-coder\tRetiredCoder\tperson");
    expect(record).toContain("\tbits/130\tsolved\t2024-09-23 08:13:37\t13 BTC");

    const entry = await json<{ readonly key: string; readonly authored: readonly string[] }>(
      "solvers",
      "iamabananaamaa",
      "--json",
    );
    expect(entry).toMatchObject({ key: "iamabananaamaa", authored: ["iamabananaamaa"] });

    const missing = await failure("solvers", "bits/66");
    expect(missing.code).toBe(1);
    expect(missing.stderr).toMatch(
      /^Unknown solver: bits\/66\. bits\/66 knows its solver by address only\. Known solvers: retired-coder, /u,
    );
  });

  it("prints every status a collection has puzzles in", async () => {
    const rows = (await puzzles("collections")).split("\n");

    expect(rows).toContain(
      "bits: 256 puzzles, 83 solved, 77 unsolved, 96 swept, by saatoshi_rising",
    );
    expect(rows).toContain("gsmg: 1 puzzle, 0 solved, 1 unsolved, by GSMG.io");
    expect(rows).toContain(
      "hash-collision: 6 puzzles, 0 solved, 4 unsolved, 2 claimed, by Peter Todd",
    );
    expect(rows).toContain("ballet: 3 puzzles, 1 solved, 2 unsolved, by Bobby Lee");
  });

  it("exports the dataset envelope built from the classes", async () => {
    const result = await json<{
      readonly collections: readonly unknown[];
      readonly data_version: string;
    }>("export", "--compact");

    expect(result.collections).toHaveLength(55);
    expect(result.data_version).toMatch(/^[a-f0-9]{12}$/);
  });

  it("verifies a solved puzzle", async () => {
    const output = await puzzles("verify", "bits/1");

    expect(output).toContain("OK\tbits/1");
  });

  it("keeps both verdicts but neither private key in the log", async () => {
    const args = ["verify", "quizchain/74", "--json"];
    const address = "1HbUcHKfpkUSssNtcfS3vKzdTMue3EByMQ";
    const full = await json<unknown>(...args);
    expect(full).toHaveProperty("0.privateKey", expect.any(String));
    expect(full).toHaveProperty("0.recipe.privateKey", expect.any(String));
    await expect(json(...args, "--verdicts")).resolves.toEqual([
      {
        id: "quizchain/74",
        expectedAddress: address,
        derivedAddress: address,
        verified: true,
        error: null,
        recipe: {
          recipe: "bip39-entropy",
          path: "m/44'/0'/0'/0/0",
          derivedAddress: address,
          verified: true,
          unavailable: false,
          error: null,
        },
      },
    ]);
  });

  it("prints the recipe's verdict next to the key's", async () => {
    await expect(puzzles("verify", "quizchain/74")).resolves.toBe(
      "OK\tquizchain/74\trecipe bip39-entropy OK",
    );
    await expect(puzzles("verify", "bitimage/kitten-passphrase")).resolves.toBe(
      "SKIP\tbitimage/kitten-passphrase\tPuzzle has no private key\trecipe bip39-entropy SKIP (Entropy seed requires an unknown passphrase)",
    );
  });

  it("verifies what the filters pick, so one technique replays as a batch", async () => {
    const lines = (await puzzles("verify", "--technique", "triple-sha256-brainwallet")).split("\n");

    expect(lines).toHaveLength(3);
    for (const line of lines) {
      expect(line).toMatch(/^OK\t\S+\trecipe triple-sha256-brainwallet OK$/u);
    }
    await expect(
      puzzles("verify", "--collection", "rushwallet", "--status", "solved", "-q"),
    ).resolves.toBe("");
  });

  it("exits zero when only unverifiable puzzles remain unchecked", async () => {
    /* execFile rejects on a non-zero exit, so resolving proves the CI gate stays green. */
    await expect(puzzles("verify", "--all", "--quiet")).resolves.toBe("");
  });

  it("prints an unknown puzzle as one line and exits 1", async () => {
    const result = await failure("show", "nope/1");

    expect(result.code).toBe(1);
    expect(result.stdout).toBe("");
    expect(result.stderr.split("\n")).toHaveLength(2);
    expect(result.stderr).toContain("Puzzle not found: nope/1.");
  });

  it("names the one puzzle a caller most likely meant, without the roster", async () => {
    const result = await failure("show", "135");

    expect(result.code).toBe(1);
    expect(result.stderr.trim()).toBe("Puzzle not found: 135. Did you mean bits/135?");
  });

  it("says what the collection holds when only the puzzle is wrong", async () => {
    const result = await failure("show", "bits/99999");

    expect(result.code).toBe(1);
    expect(result.stderr.trim()).toMatch(
      /^Puzzle not found: bits\/99999\. Collection bits holds \d+ puzzles, for example bits\/1$/u,
    );
  });

  it("names the known collections when a filter is not one", async () => {
    const result = await failure("list", "bitcoin");

    expect(result.code).toBe(1);
    expect(result.stderr.trim()).toBe(
      `Unknown collection: bitcoin. Known collections: ${collectionKeys().join(", ")}`,
    );
  });

  it("quotes an empty collection filter instead of losing it in the sentence", async () => {
    const result = await failure("list", "");

    expect(result.code).toBe(1);
    expect(result.stderr.trim()).toBe(
      `Unknown collection: "". Known collections: ${collectionKeys().join(", ")}`,
    );
  });

  it("refuses an option the command does not take instead of running without it", async () => {
    await expect(failure("verify", "bits/1", "--key", "abc")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr:
        'Invalid arguments: unknown option "--key"; takes --all, --collection, --address, --chain, --status, --technique, --with-pubkey, --quiet (-q), --verdicts, --json\n',
    });
    await expect(failure("show", "bits/1", "--jsn")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: 'Invalid arguments: unknown option "--jsn"; takes --all-transactions, --json\n',
    });
    await expect(failure("stats", "-x")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: 'Invalid arguments: unknown option "-x"; takes --json\n',
    });
  });

  it("names a misspelled flag rather than the value it left behind", async () => {
    const result = await failure("list", "--limitt", "3");

    expect(result.code).toBe(1);
    expect(result.stderr).toMatch(/^Invalid arguments: unknown option "--limitt"; takes /u);
  });

  it("refuses a misspelled flag that would otherwise land in the positional", async () => {
    for (const [args, takes] of [
      [
        ["list", "--withPubkey"],
        "--address, --chain, --status, --technique, --with-pubkey, --limit, --offset, --json",
      ],
      [["show", "--allTransactions"], "--all-transactions, --json"],
      [
        ["verify", "--al"],
        "--all, --collection, --address, --chain, --status, --technique, --with-pubkey, --quiet (-q), --verdicts, --json",
      ],
      [["author", "--foo"], "--json"],
      [["solver", "--foo"], "--json"],
    ] as const) {
      await expect(failure(...args)).resolves.toEqual({
        code: 1,
        stdout: "",
        stderr: `Invalid arguments: unknown option ${JSON.stringify(args[1])}; takes ${takes}\n`,
      });
    }
  });

  it("answers a dashed word in any command's positional as it does one after it", async () => {
    const commands = cliCommands.flatMap(({ cli }) =>
      cli?.command === undefined || cli.positional === undefined ? [] : [cli.command],
    );

    expect(commands).toHaveLength(13);
    for (const command of commands) {
      const [first, after] = await Promise.all([
        failure(command, "--nope"),
        failure(command, "bits/1", "--nope"),
      ]);
      expect(first).toEqual(after);
    }
  });

  it("refuses a positional argument the command has no place for", async () => {
    for (const args of [
      ["show", "bits/1", "bits/2"],
      ["stats", "bits"],
    ]) {
      await expect(failure(...args)).resolves.toEqual({
        code: 1,
        stdout: "",
        stderr: "Invalid arguments: 1 unexpected positional argument\n",
      });
    }
  });

  it("takes a short flag, a negated boolean and an option with its value after =", async () => {
    await expect(puzzles("verify", "bits/1", "-q")).resolves.toBe("");
    await expect(puzzles("verify", "bits/1", "--no-quiet")).resolves.toBe("OK\tbits/1");
    await expect(
      json<readonly unknown[]>("list", "--with-pubkey", "--limit=1", "--json"),
    ).resolves.toHaveLength(1);
    const without = await puzzles("list", "ballet", "--no-with-pubkey");
    expect(without.split("\n").map((line) => line.split("\t")[0])).toEqual([
      "ballet/AA009926",
      "ballet/AA012381",
    ]);
  });

  it("names the accepted statuses when the filter is not one", async () => {
    await expect(failure("list", "--status", "foo")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid status: expected one of claimed, expired, solved, swept, unsolved\n",
    });
  });

  it("reports a failed balance lookup without a stack", async () => {
    const address = "0x13f968d3bb996f39838ade86109b8150ba890d7e";
    const url = `https://eth.blockscout.com/api/v2/addresses/${address}`;

    await expect(stubbed(address, "balance", "weave/7")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: `fetch ${url}\nBalance lookup failed: No response from blockscout (fetch failed): ${url}\n`,
    });
  });

  it("reads Ethereum through Blockscout without a key and through Etherscan with one", async () => {
    const run = async (key: string): Promise<string> => {
      const { stderr } = await execute(
        process.execPath,
        ["--import", "./test/support/fetch-stub.ts", "src/cli.ts", "balance", "weave/7"],
        { cwd: process.cwd(), env: { ...process.env, ETHERSCAN_API_KEY: key } },
      ).catch((error: unknown) => error as Failure);
      return stderr;
    };

    expect(await run("")).toMatch(/^fetch https:\/\/eth\.blockscout\.com\/api\/v2\/addresses\//u);
    const keyed = await run("etherscan-secret");
    expect(keyed).toMatch(/^fetch https:\/\/api\.etherscan\.io\//u);
    expect(keyed).not.toContain("blockscout");
  });

  it("checks every filtered puzzle in turn and keeps going past a failed lookup", async () => {
    const result = await stubbed(
      "1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
      "balance",
      "--collection",
      "ballet",
    );

    expect(result.code).toBe(1);
    expect(result.stdout).toBe(
      [
        "OK\tballet/AA007448\t0.000011 BTC",
        "FAIL\tballet/AA009926\tBalance lookup failed: No response from mempool (fetch failed): https://mempool.space/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m; then No response from blockstream (fetch failed): https://blockstream.info/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
        "OK\tballet/AA012381\t0.000011 BTC",
        "",
      ].join("\n"),
    );
    expect(result.stderr).toBe(
      [
        "fetch https://mempool.space/api/address/1LL6Xy92LwGDRfQP9fBU7f1477cEKctr7c",
        "fetch https://mempool.space/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
        "fetch https://blockstream.info/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
        "fetch https://mempool.space/api/address/1QGtbKxx6FKDD66LwnrzHCAHmyZ7mDHqC4",
        "",
      ].join("\n"),
    );
  });

  it("hands each chain the key of its own variable", async () => {
    const run = await execute(
      process.execPath,
      ["--import", "./test/support/fetch-stub.ts", "src/cli.ts", "balance", "mini/3"],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          ETHERSCAN_API_KEY: "etherscan-secret",
          BLOCKCHAIR_API_KEY: "blockchair-secret",
        },
      },
    ).catch((error: unknown) => error as Failure);

    const [request] = run.stderr.split("\n");
    expect(request).toMatch(/^fetch https:\/\/api\.blockchair\.com\/bitcoin-cash\//u);
    expect(request).toContain("key=blockchair-secret");
    expect(run.stderr).not.toContain("etherscan-secret");
  });

  it("prints a filtered pass as one JSON array", async () => {
    const result = await stubbed(
      "1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
      "balance",
      "--collection",
      "ballet",
      "--status",
      "unsolved",
      "--json",
    );

    expect(result.code).toBe(1);
    expect(JSON.parse(result.stdout)).toEqual([
      {
        id: "ballet/AA009926",
        chain: "bitcoin",
        error:
          "Balance lookup failed: No response from mempool (fetch failed): https://mempool.space/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m; then No response from blockstream (fetch failed): https://blockstream.info/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
      },
      {
        id: "ballet/AA012381",
        chain: "bitcoin",
        confirmed: "1100",
        unconfirmed: "0",
        decimals: 8,
      },
    ]);
  });

  it("watches a pass and exits 1 on a finding, beside a failed lookup", async () => {
    const result = await stubbed(
      "1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
      "watch",
      "--collection",
      "ballet",
    );

    expect(result.code).toBe(1);
    expect(result.stdout.split("\n")).toEqual([
      "OK\tballet/AA007448",
      "FAIL\tballet/AA009926\tTransaction history lookup failed: No response from mempool (fetch failed): https://mempool.space/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m/txs; then No response from blockstream (fetch failed): https://blockstream.info/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m/txs",
      "FAIL\tballet/AA009926\tBalance lookup failed: No response from mempool (fetch failed): https://mempool.space/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m; then No response from blockstream (fetch failed): https://blockstream.info/api/address/1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m",
      "BALANCE\tballet/AA012381\t0.000011 BTC held, 1.00003877 BTC recorded as the prize",
      "",
    ]);
  });

  it("exits 0 when the chain matches the record and 2 when only lookups failed", async () => {
    const failing = "1JxWyNrkgYvgsHu8hVQZqTXEB9RftRGP5m";

    await expect(stubbed(failing, "watch", "ballet/AA007448")).resolves.toMatchObject({
      code: 0,
      stdout: "OK\tballet/AA007448\n",
    });
    const failed = await stubbed(failing, "watch", "ballet/AA009926");
    expect(failed.code).toBe(2);
    expect(failed.stdout).toMatch(/^FAIL\tballet\/AA009926\tTransaction history lookup failed: /u);
  });

  it("exits 0 on a complete eligibility record and 1 while a field is missing", async () => {
    const complete = await stubbed("unused", "eligibility", "gsmg");
    expect(complete.code).toBe(0);
    expect(complete.stdout).toMatch(
      /^live\t1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe 0\.000011 BTC confirmed, 0 BTC unconfirmed, received 0\.000015 BTC, spent 0\.000004 BTC, read from mempool at /mu,
    );
    expect(complete.stdout).not.toMatch(/^missing\t/mu);
    expect(complete.stdout).toMatch(
      /^carrier\thttps:\/\/raw\.githubusercontent\.com\/agntn\/puzzles\/[^/]+\/assets\/gsmg\/puzzle\.png$/mu,
    );
    expect(complete.stdout).not.toMatch(/^files: /mu);

    const bare = await stubbed(
      "unused",
      "eligibility",
      "1BoatSLRHtKNngkdXEeobR76b53LETtpyT",
      "--json",
    );
    expect(bare.code).toBe(1);
    expect(JSON.parse(bare.stdout)).toMatchObject({
      chain: "bitcoin",
      kind: "p2pkh",
      live: [{ confirmed: "1100", funded: "1500", spent: "400" }],
    });
  });

  it("rejects a since date before any lookup", async () => {
    await expect(failure("watch", "bitaps", "--since", "2026-13-01")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid since: expected YYYY-MM-DD or an ISO 8601 date and time\n",
    });
  });

  it("asks for an id or a filter before checking balances", async () => {
    await expect(failure("balance")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid id: pass a puzzle identifier or a filter such as --status\n",
    });
  });

  it("refuses an id and a filter together", async () => {
    await expect(failure("balance", "bits/71", "--status", "unsolved")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid id: pass a puzzle identifier or filters, not both\n",
    });
  });

  it("asks for exactly one of an id, filters or --all before verifying", async () => {
    await expect(failure("verify")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid id: pass a puzzle identifier, a filter such as --technique, or --all\n",
    });
    await expect(failure("verify", "bits/1", "--collection", "bits")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid id: pass one of a puzzle identifier, filters or --all\n",
    });
    await expect(failure("verify", "--collection", "bits", "--chain", "ethereum")).resolves.toEqual(
      {
        code: 1,
        stdout: "",
        stderr: "Invalid filters: no puzzle matches them, so nothing was verified\n",
      },
    );
    await expect(failure("verify", "--all", "--status", "solved")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: "Invalid id: pass one of a puzzle identifier, filters or --all\n",
    });
  });

  it("prints the usage and its errors without colors, even for a terminal", async () => {
    const switches = new Set(["CI", "FORCE_COLOR", "NO_COLOR", "NODE_DISABLE_COLORS", "TEST"]);
    const env = {
      ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !switches.has(key))),
      TERM: "xterm-256color",
    };
    const run = async (...args: readonly string[]): Promise<Failure> => {
      try {
        const { stderr, stdout } = await execute(process.execPath, ["src/cli.ts", ...args], {
          cwd: process.cwd(),
          env,
        });
        return { code: 0, stderr, stdout };
      } catch (error) {
        const { code, stderr, stdout } = error as Failure;
        return { code, stderr, stdout };
      }
    };

    const help = await run("--help");
    const usage = await run("verify", "--help");
    const unknown = await run("nope");

    expect(help.stdout).toContain("USAGE puzzles <command> [OPTIONS]");
    expect(usage.stdout).toContain("--[no-]all                 Verify every puzzle");
    expect(unknown).toEqual({
      code: 1,
      stdout: "",
      stderr: 'Unknown command "nope"\nRun puzzles --help for the commands\n',
    });
    for (const output of [help, usage, unknown]) {
      expect(output.stdout + output.stderr).not.toContain("\u001B");
    }
  });

  it("ends every usage line at its last word", async () => {
    const help = await puzzles("--help");
    const list = await puzzles("list", "--help");

    expect(list).toContain("--technique=<technique>");
    for (const usage of [help, list]) {
      expect(usage.split("\n").filter((line) => line.trimEnd() !== line)).toEqual([]);
    }
  });

  it("serves MCP with the site's pitch and shrugs off a stray flag from a client config", async () => {
    for (const args of [[], ["--stray"]]) {
      const { serverInfo } = await initialize(...args);
      expect(serverInfo.name).toBe("puzzles");
      expect(serverInfo.description).toContain("Check a key before you celebrate");
    }
    await expect(puzzles("mcp", "--help")).resolves.toContain(
      "Run the puzzles MCP server over stdio",
    );
  });

  it("keeps an identifier with a line break on one line and drops its escape", async () => {
    await expect(failure("show", "nope\n\u001B[31mx")).resolves.toEqual({
      code: 1,
      stdout: "",
      stderr: `Puzzle not found: nope x. Known collections: ${collectionKeys().join(", ")}\n`,
    });
  });
});

/* Connects to the built `puzzles mcp`, where `dist: false` lets the checkout serve `src/`. */
async function connect(
  dist: boolean,
  mode: "legacy" | Readonly<{ pin: "2026-07-28" }>,
): Promise<Client> {
  const env = Object.fromEntries(
    Object.entries(process.env).filter(
      (entry): entry is [string, string] =>
        entry[0] !== "PUZZLES_DIST" && entry[0] !== "NODE_OPTIONS" && entry[1] !== undefined,
    ),
  );
  const client = new Client(
    { name: "puzzles-test", version: "1.0.0" },
    { versionNegotiation: { mode } },
  );
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ["dist/cli.mjs", "mcp"],
      cwd: process.cwd(),
      env: dist ? { ...env, PUZZLES_DIST: "1" } : env,
    }),
  );
  return client;
}

describe("puzzles mcp protocol versions", () => {
  const builds = [
    { from: "source", dist: false },
    { from: "bundle", dist: true },
  ];
  const toolNames = puzzlesTools.map((tool) => tool.name);

  it.each(builds)("lets a client pinned to 2026 listen, from the $from", async ({ dist }) => {
    const client = await connect(dist, { pin: "2026-07-28" });
    try {
      expect(client.getNegotiatedProtocolVersion()).toBe("2026-07-28");
      const subscription = await client.listen({ toolsListChanged: true });
      expect((await client.listTools()).tools.map((tool) => tool.name)).toEqual(toolNames);
      await subscription.close();
    } finally {
      await client.close();
    }
  });

  it.each(builds)("still opens a 2025 client with initialize, from the $from", async ({ dist }) => {
    const client = await connect(dist, "legacy");
    try {
      expect(client.getNegotiatedProtocolVersion()).toMatch(/^2025-/u);
      expect((await client.listTools()).tools.map((tool) => tool.name)).toEqual(toolNames);
    } finally {
      await client.close();
    }
  });
});
