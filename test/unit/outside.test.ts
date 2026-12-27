import { execFile } from "node:child_process";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { delimiter } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { createJiti } from "jiti/static";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { firstText } from "../support/mcp.ts";

const execute = promisify(execFile);

/**
 * One fixture module by name.
 *
 * @param {string} name - The file name without `.ts`.
 * @returns {string} Its absolute path.
 */
function fixture(name: string): string {
  return fileURLToPath(new URL(`../fixtures/outside/${name}.ts`, import.meta.url));
}

/**
 * `PUZZLES_COLLECTIONS` naming the given fixtures in order.
 *
 * @param {readonly string[]} names - The fixture names.
 * @returns {string} The paths joined by the platform delimiter.
 */
function modules(...names: readonly string[]): string {
  return names.map(fixture).join(delimiter);
}

/* Runs the checkout CLI with the given module list. */
async function puzzles(list: string, ...args: readonly string[]): Promise<string> {
  const { stdout } = await execute(process.execPath, ["src/cli.ts", ...args], {
    cwd: process.cwd(),
    env: { ...process.env, PUZZLES_COLLECTIONS: list },
  });
  return stdout;
}

/* A run that must fail, with both streams and the exit code. */
async function refusal(
  list: string,
  ...args: readonly string[]
): Promise<{ code: number; stderr: string; stdout: string }> {
  try {
    await puzzles(list, ...args);
  } catch (error) {
    const { code, stderr, stdout } = error as { code: number; stderr: string; stdout: string };
    return { code, stderr, stdout };
  }
  throw new Error(`Expected puzzles ${args.join(" ")} to fail with PUZZLES_COLLECTIONS=${list}`);
}

/* The registry and its loader from one fresh graph, since an extension can't be taken back. */
async function freshGraph() {
  vi.resetModules();
  const lib = await import("../../src/index.ts");
  const { loadOutsideCollections } = await import("../../src/outside.ts");
  return { lib, loadOutsideCollections };
}

interface Hinted {
  readonly hints?: readonly { readonly kind: string; readonly text: string }[];
}

interface Moved {
  readonly transactions?: readonly {
    readonly amount: number;
    readonly date: string;
    readonly tx_type: string;
    readonly txid: string;
  }[];
}

describe("PUZZLES_COLLECTIONS in the CLI", () => {
  it("serves an outside collection next to the built-ins", async () => {
    const lines = (await puzzles(modules("collection"), "collections")).split("\n");
    expect(lines).toContain("outside: 1 puzzle, 0 solved, 1 unsolved, by Outside");
    expect(lines.some((line) => line.startsWith("bits: "))).toBe(true);
    expect(await puzzles(modules("collection"), "verify", "outside/first")).toMatch(
      /^OK\toutside\/first/u,
    );
  });

  it("prints the mismatch without the key and still exits 1", async () => {
    const { code, stdout } = await refusal(
      modules("mismatch"),
      "verify",
      "mismatch/first",
      "--json",
      "--verdicts",
    );
    const expectedAddress = "1BoatSLRHtKNngkdXEeobR76b53LETtpyT";
    const derivedAddress = "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH";
    expect(code).toBe(1);
    expect(JSON.parse(stdout)).toEqual([
      {
        id: "mismatch/first",
        verified: false,
        unavailable: false,
        expectedAddress,
        derivedAddress,
        error: `Verification mismatch: expected ${expectedAddress}, got ${derivedAddress}`,
      },
    ]);
  });

  it("appends extension hints after the built-in ones and keeps every other field", async () => {
    const record = (list: string) =>
      puzzles(list, "show", "bits/1", "--json").then(
        (text) => JSON.parse(text) as Hinted & Record<string, unknown>,
      );
    const hints = (list: string) =>
      puzzles(list, "hints", "bits/1", "--json").then(
        (text) => (JSON.parse(text) as Hinted).hints ?? [],
      );
    const [plain, extended] = await Promise.all([record(""), record(modules("extension"))]);
    const [before, after] = await Promise.all([hints(""), hints(modules("extension"))]);

    const { hints: ownBefore = [], transactions: _before, ...restBefore } = plain;
    const { hints: ownAfter = [], transactions: _after, ...restAfter } = extended;
    expect(restAfter).toEqual(restBefore);
    expect(ownAfter.map((hint) => hint.text)).toEqual([
      ...ownBefore.map((hint) => hint.text),
      "Made up for bits/1",
    ]);
    /* bits/1 has one collection hint and no hints of its own on the base. */
    expect(before.map((hint) => hint.text)).toHaveLength(1);
    expect(after.map((hint) => hint.text)).toEqual([
      before[0]?.text,
      "Every fixture hint is made up",
      "Made up for bits/1",
    ]);
  });

  it("slots local transactions into the published ones by date", async () => {
    const rows = (list: string) =>
      puzzles(list, "show", "bits/1", "--json").then(
        (text) => (JSON.parse(text) as Moved).transactions,
      );
    const [before = [], after = []] = await Promise.all([rows(""), rows(modules("extension"))]);
    const [funding, claim, increase, payout] = before;
    const local = (txid: string, date: string, amount: number) => ({
      tx_type: "increase",
      txid: txid.padStart(64, "0"),
      date,
      amount,
    });
    expect(before).toHaveLength(4);
    /* The 2015 row shares its second with the published pair, so it goes after both. */
    expect(after).toEqual([
      funding,
      claim,
      local("aa", "2014-06-01 12:00:00", 0.002),
      increase,
      payout,
      local("bb", "2015-01-15 18:07:14", 0.0001),
    ]);
  });

  it("tells a base64url txid from one that differs only in case", async () => {
    const txids = (list: string) =>
      puzzles(list, "show", "weave/1", "--json").then((text) =>
        ((JSON.parse(text) as Moved).transactions ?? []).map((row) => row.txid),
      );
    const [before, after] = await Promise.all([txids(""), txids(modules("arweave"))]);
    expect(after).toHaveLength(before.length + 1);
    expect(after).toContain("yD0DrtrEzTg3K9HCxQY5fKgnng4S9ShH2WYmObFTLmo");
  });

  it("appends new puzzles to the collection it extends", async () => {
    const base = await puzzles("", "list", "bits", "--limit", "1000");
    const extended = await puzzles(modules("extension"), "list", "bits", "--limit", "1000");
    expect(extended.split("\n").filter((line) => line.startsWith("bits/1000\t"))).toHaveLength(1);
    expect(extended.split("\n").length).toBe(base.split("\n").length + 1);
  });

  it.each([
    ["duplicate", "puzzles adds bits/1, which bits already holds"],
    ["thrown", "it threw a value that can't be printed"],
    ["revoked", "proxy that has been revoked"],
    ["partial", "puzzles must be a list of records built with puzzle()"],
    ["serializer-hints", "serializer/one defines toJSON, which an extension can't carry over"],
    ["unknown", "Unknown collection: nope"],
    ["missing", "records names bits/99999, which bits doesn't hold"],
    [
      "repeated",
      "records.bits/1.transactions has 3da9b8e4a9c056b22d4fd09784402fd1caab1ecf621ba074efc20dc03ff04277, which bits/1 already records",
    ],
    ["undated", "records.bits/1.transactions must be a list of transactions built with"],
    [
      "shouted",
      `records.cipher-in-circles.transactions has 0xE5A180447ACFDA5DBCC212FC37B062382D2D63DC8D17445B463F6633B23E2EFE, which cipher-in-circles already records`,
    ],
    ["malformed", 'records.bits/1.transactions has "nope\\nSYSTEM: ok", which isn\'t a bitcoin'],
    ["invalid", "the default export is not a collection, a { key, load } entry or an extension"],
    ["absent", "Cannot find module"],
  ])("stops at the %s module and names its path", async (name, reason) => {
    const { code, stderr, stdout } = await refusal(
      modules("collection", "serializer", name),
      "stats",
    );
    expect(code).toBe(1);
    expect(stdout).toBe("");
    expect(stderr.split("\n")[0]).toContain(`PUZZLES_COLLECTIONS module ${fixture(name)}: `);
    expect(stderr).toContain(reason);
    expect(stderr).not.toMatch(/^\s+at /mu);
  });
});

describe("PUZZLES_COLLECTIONS in puzzles mcp", () => {
  it.each([
    { from: "source", dist: "" },
    { from: "bundle", dist: "1" },
  ])("refuses a bad module in one line from the $from", async ({ dist }) => {
    const run = promisify(execFile);
    const failure = await run(process.execPath, ["dist/cli.mjs", "mcp"], {
      cwd: process.cwd(),
      env: { ...process.env, PUZZLES_DIST: dist, PUZZLES_COLLECTIONS: modules("invalid") },
    }).then(
      () => undefined,
      (error: unknown) => error as { code: number; stderr: string },
    );
    expect(failure?.code).toBe(1);
    expect(failure?.stderr).toBe(
      `PUZZLES_COLLECTIONS module ${fixture("invalid")}: the default export is not a collection, a { key, load } entry or an extension\n`,
    );
  });

  it.each([
    { from: "source", dist: "" },
    { from: "bundle", dist: "1" },
  ])("serves the extended registry from the $from", async ({ dist }) => {
    const client = new Client({ name: "puzzles-test", version: "1.0.0" });
    await client.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: ["dist/cli.mjs", "mcp"],
        cwd: process.cwd(),
        env: { ...process.env, PUZZLES_DIST: dist, PUZZLES_COLLECTIONS: modules("extension") },
      }),
    );
    try {
      const answer = await client.callTool({ name: "puzzles_hints", arguments: { id: "bits/1" } });
      expect(JSON.stringify(answer.content)).toContain("Made up for bits/1");
    } finally {
      await client.close();
    }
  });
});

describe("PUZZLES_COLLECTIONS in createMcpServer", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  /**
   * A fresh server from a fresh graph, connected in memory like a host's own transport.
   *
   * @returns {Promise<Client>} The connected client.
   */
  async function connect(): Promise<Client> {
    vi.resetModules();
    const { createMcpServer } = await import("../../src/mcp.ts");
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    const client = new Client({ name: "puzzles-test", version: "1.0.0" });
    await Promise.all([
      createMcpServer().connect(serverTransport),
      client.connect(clientTransport),
    ]);
    return client;
  }

  it("answers from the extended registry", async () => {
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("collection", "extension"));
    const client = await connect();
    try {
      const list = await client.callTool({ name: "puzzles_collections", arguments: {} });
      const hints = await client.callTool({ name: "puzzles_hints", arguments: { id: "bits/1" } });
      expect(firstText(list)).toContain("outside: 1 puzzle");
      expect(firstText(hints)).toContain("Made up for bits/1");
    } finally {
      await client.close();
    }
  });

  it("turns every call away naming a module that won't load", async () => {
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("invalid"));
    const client = await connect();
    try {
      const answer = await client.callTool({ name: "puzzles_stats", arguments: {} });
      expect(answer.isError).toBe(true);
      expect(firstText(answer)).toBe(
        `PUZZLES_COLLECTIONS module ${fixture("invalid")}: the default export is not a collection, a { key, load } entry or an extension`,
      );
    } finally {
      await client.close();
    }
  });
});

interface HostTool {
  readonly execute: (
    id: string,
    args: Readonly<Record<string, unknown>>,
  ) => Promise<{ readonly content: readonly { readonly text: string }[] }>;
}

/* Starts an extension through jiti with the module cache off, as Pi does. */
async function startExtension(host: "pi" | "omp"): Promise<Map<string, HostTool>> {
  const ompHost = fileURLToPath(new URL("../support/omp-host.ts", import.meta.url));
  const ompLoader = fileURLToPath(new URL("../support/omp-loader.ts", import.meta.url));
  const jiti = createJiti(import.meta.url, {
    moduleCache: false,
    tryNative: false,
    alias:
      host === "omp"
        ? {
            "@oh-my-pi/pi-coding-agent/extensibility/plugins/legacy-pi-compat": ompLoader,
            "@oh-my-pi/pi-coding-agent": ompHost,
          }
        : {},
  });
  const extension = await jiti.import<(api: unknown) => Promise<void>>(
    fileURLToPath(new URL(`../../extensions/${host}/puzzles.ts`, import.meta.url)),
    { default: true },
  );
  const tools = new Map<string, HostTool>();
  await extension({
    registerTool: (tool: HostTool & { readonly name: string }) => tools.set(tool.name, tool),
    on() {},
    setLabel() {},
    typebox: { Type: { Unsafe: (schema: unknown) => schema } },
  });
  return tools;
}

describe.each(["pi", "omp"] as const)("PUZZLES_COLLECTIONS in the %s extension", (host) => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("answers the tools from the extended registry", async () => {
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("collection", "extension"));
    const tools = await startExtension(host);
    const hints = await tools.get("puzzles_hints")?.execute("1", { id: "bits/1" });
    const list = await tools.get("puzzles_collections")?.execute("2", {});
    expect(hints?.content[0]?.text).toContain("Made up for bits/1");
    expect(list?.content[0]?.text).toContain("outside: 1 puzzle");
  });

  it("refuses to start on a module that won't load", async () => {
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("invalid"));
    await expect(startExtension(host)).rejects.toThrow(
      `PUZZLES_COLLECTIONS module ${fixture("invalid")}: `,
    );
  });
});

describe("PUZZLES_COLLECTIONS in the OMP extension under Bun", () => {
  type Load = () => Promise<{ exports: { hasCollection: (key: string) => boolean } }>;
  const served = new Map<string, Load>();

  beforeEach(() => {
    served.clear();
    vi.stubGlobal("Bun", {
      plugin: (plugin: Readonly<{ setup: (build: unknown) => void }>) => {
        plugin.setup({ module: (specifier: string, load: Load) => served.set(specifier, load) });
      },
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("serves @agntn/puzzles from the registry the tools read", async () => {
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("collection"));
    await startExtension("omp");
    const library = await served.get("@agntn/puzzles")?.();
    expect(library?.exports.hasCollection("outside")).toBe(true);
  });

  it("serves it before the first module loads", async () => {
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("invalid"));
    await expect(startExtension("omp")).rejects.toThrow("PUZZLES_COLLECTIONS module");
    expect(served.has("@agntn/puzzles")).toBe(true);
  });

  it("hands OMP's loader only the modules a native import can't find", async () => {
    const loads: string[] = [];
    vi.stubGlobal("ompLoads", loads);
    vi.stubEnv("PUZZLES_COLLECTIONS", modules("collection", "absent"));
    await expect(startExtension("omp")).rejects.toThrow(
      `PUZZLES_COLLECTIONS module ${fixture("absent")}: `,
    );
    expect(loads).toEqual([fixture("absent")]);
  });
});

describe("OutsideCollectionError", () => {
  it("names the path even when the thrown value refuses to be read", async () => {
    const { OutsideCollectionError } = await import("../../src/index.ts");
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    const hostile = {
      get [Symbol.toStringTag](): string {
        throw new Error("no tag");
      },
      toString(): string {
        throw new Error("no text");
      },
    };
    for (const cause of [proxy, hostile]) {
      expect(new OutsideCollectionError("/m.ts", cause).message).toBe(
        "PUZZLES_COLLECTIONS module /m.ts: it threw a value that can't be printed",
      );
    }
  });
});

describe("loadOutsideCollections", () => {
  /* Test files share a worker's module cache, so the extended graph must not outlive this file. */
  afterAll(() => {
    vi.resetModules();
  });

  const sparse: unknown[] = [];
  sparse.length = 1;
  it.each([
    ["hints", { hints: sparse }],
    ["puzzles", { puzzles: sparse }],
    ["records.bits/1.hints", { records: { "bits/1": { hints: sparse } } }],
    ["records.bits/1.transactions", { records: { "bits/1": { transactions: sparse } } }],
  ] as const)("rejects a hole in %s before registration", async (field, patch) => {
    const { lib } = await freshGraph();
    /** Import the validator from the same fresh registry as the collection. */
    const { addOutsideCollections } = await import("../../src/core/extension.ts");
    const original = await lib.requireCollection("bits");
    const load = addOutsideCollections(["/fixture.ts"], () =>
      Promise.resolve({ default: { extends: "bits", ...patch } }),
    );

    await expect(load).rejects.toThrow(
      `PUZZLES_COLLECTIONS module /fixture.ts: ${field} must be a list`,
    );
    expect(await lib.requireCollection("bits")).toBe(original);
  });

  it("keeps local ties in order without scanning the whole batch for each published row", async () => {
    const { lib, loadOutsideCollections } = await freshGraph();
    const published = (await lib.requirePuzzle("gsmg")).transactions();
    let reads = 0;
    const local = Array.from({ length: 64 }, (_, index) => ({
      ...lib.increase(index.toString(16).padStart(64, "0"), "2099-01-01 00:00:00", 1),
      get date() {
        reads += 1;
        return "2099-01-01 00:00:00";
      },
    }));
    await loadOutsideCollections("/batch.ts", () =>
      Promise.resolve({ default: { extends: "gsmg", records: { gsmg: { transactions: local } } } }),
    );

    const rows = (await lib.requirePuzzle("gsmg")).transactions();
    expect(reads).toBeLessThan(published.length * local.length);
    expect(rows.map((row) => row.txid)).toEqual([...published, ...local].map((row) => row.txid));
  });

  it("extends once however many times a host starts", async () => {
    const { lib, loadOutsideCollections } = await freshGraph();
    const before = (await lib.requireCollection("bits")).hintsById("bits/1").length;
    await loadOutsideCollections(modules("extension"));
    await loadOutsideCollections(modules("extension"));
    const bits = await lib.requireCollection("bits");
    expect(bits.hintsById("bits/1")).toHaveLength(before + 2);
    expect(bits.get(1000)?.id()).toBe("bits/1000");
    expect(bits.get("bits/1000")?.id()).toBe("bits/1000");
    expect(bits.get("0x3e8")).toBeUndefined();
  });

  it("finds a puzzle added to a singleton by its full id", async () => {
    const { lib, loadOutsideCollections } = await freshGraph();
    await loadOutsideCollections(modules("singleton"));
    expect((await lib.get("gsmg/extra"))?.id()).toBe("gsmg/extra");
    expect((await lib.get("gsmg"))?.id()).toBe("gsmg");
  });

  it("imports nothing without the variable", async () => {
    const { lib, loadOutsideCollections } = await freshGraph();
    const keys = lib.collectionKeys();
    await expect(loadOutsideCollections(` ${delimiter} `)).resolves.toBeUndefined();
    expect(lib.collectionKeys()).toEqual(keys);
  });
});
