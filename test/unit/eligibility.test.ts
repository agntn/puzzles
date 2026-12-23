import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { InvalidArgumentError } from "../../src/index.ts";
import { all } from "../../src/core/dataset.ts";
import { collectionKeys } from "../../src/core/registry.ts";
import { eligibility, formatEligibility } from "../../src/core/eligibility.ts";
import { eligibilityTool } from "../../src/tool-operations.ts";

const gsmg = "1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe";
const bits = "1PWo3JeB9jrGwfHDNpdGK54CRas7fsVzXU";

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), { headers: { "content-type": "application/json" } });
}

/* Answers every Esplora address read with these lifetime totals and Blockscout with one ether. */
function stubExplorers(funded: number, spent: number): string[] {
  const urls: string[] = [];
  vi.stubGlobal("fetch", async (input: unknown) => {
    const url = String(input);
    urls.push(url);
    if (url.includes("blockscout")) return json({ coin_balance: "1000000000000000000" });
    return json({
      chain_stats: { funded_txo_sum: funded, spent_txo_sum: spent },
      mempool_stats: { funded_txo_sum: 0, spent_txo_sum: 0 },
    });
  });
  return urls;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("eligibility", () => {
  it("fills every field of gsmg from the record and the explorer's lifetime totals", async () => {
    stubExplorers(876013378, 750353498);

    const record = await eligibility("gsmg");

    expect(record).toMatchObject({
      id: "gsmg",
      author: "GSMG.io",
      source: "https://gsmg.io/puzzle",
      chain: "bitcoin",
      address: gsmg,
      kind: "p2pkh",
      status: "unsolved",
      unclaimed: true,
      live: [{ address: gsmg, confirmed: 125659880n, funded: 876013378n, spent: 750353498n }],
      conflicts: [],
      missing: [],
    });
    expect(record.verifier).toMatch(/^the private key of public key 04f4d1bb.+, which hashes to /u);
    expect(formatEligibility(record)).toContain(
      `live\t${gsmg} 1.2565988 BTC confirmed, 0 BTC unconfirmed, received 8.76013378 BTC, spent 7.50353498 BTC, read from mempool at ${record.live[0]?.readAt}`,
    );
  });

  it("finds bits/71 by its address and flags a prize the address no longer holds", async () => {
    stubExplorers(710197362, 0);

    const record = await eligibility(bits);

    expect(record.id).toBe("bits/71");
    expect(record.conflicts).toEqual([
      "addresses hold 7.10197362 BTC, the record says the prize is 7.10196696 BTC",
    ]);
    expect(record.carriers).toEqual(["key range 0x400000000000000000 to 0x7fffffffffffffffff"]);
    expect(record.missing).toEqual([]);
  });

  it("finds powerful-moss by its escrow and reads both prize addresses", async () => {
    stubExplorers(0, 0);
    const escrow = "0x831102C7eb86f9EC8f79dF891bDeA187D54344Dd";

    const record = await eligibility(escrow, { chain: "base" });

    expect(record.id).toBe("powerful-moss");
    expect(record.escrow?.toLowerCase()).toBe(escrow.toLowerCase());
    expect(record.live).toHaveLength(2);
  });

  it("reads a bare address and names every record field as missing", async () => {
    stubExplorers(1500, 400);
    const address = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh";

    const record = await eligibility(address);

    expect(record).toMatchObject({
      chain: "bitcoin",
      kind: "p2wpkh",
      live: [{ confirmed: 1100n }],
    });
    expect(record.id).toBeUndefined();
    expect(record.verifier).toBe(`a private key whose compressed public key hashes to ${address}`);
    expect(record.missing).toEqual(
      ["id", "collection", "author", "source", "status", "carriers"].map(
        (field) => `${field}: ${address} is in no record`,
      ),
    );
  });

  it("asks for the chain of an address that fits two, then leaves what Blockscout can't say missing", async () => {
    stubExplorers(0, 0);
    const address = "0x000000000000000000000000000000000000dEaD";

    await expect(eligibility(address)).rejects.toThrow(
      new InvalidArgumentError(
        "chain",
        `${address} fits every EVM chain, but the dataset reads only base, ethereum. Pass chain only when the address is on one of them`,
      ),
    );
    const record = await eligibility(address, { chain: "base" });

    expect(record.live).toMatchObject([{ confirmed: 10n ** 18n, provider: "blockscout" }]);
    expect(record.missing.slice(-3)).toEqual([
      `funded: blockscout doesn't count the ETH ${address} ever received`,
      `spent: blockscout doesn't count the ETH ${address} ever spent`,
      `verifier: the record doesn't say whether ${address} is a contract or a key on base`,
    ]);
  });

  it("offers both chains of a script address Dogecoin and Pepecoin share", async () => {
    const address = "9s5Rp1SXzoFHhsQgwUBu8EUwov6jGmfHUA";

    await expect(eligibility(address)).rejects.toThrow(
      new InvalidArgumentError("chain", `${address} fits dogecoin, pepecoin. Pass one of them`),
    );
  });

  it("keeps the escrow read when the target's lookup fails", async () => {
    vi.stubGlobal("fetch", async (input: unknown) => {
      if (String(input).includes("0x635739254BDE27d28301f25aD57c3cAC3C3468f3")) {
        throw new TypeError("fetch failed");
      }
      return json({ coin_balance: "553000000000000000" });
    });

    const record = await eligibility("powerful-moss");

    expect(record.live).toMatchObject([{ confirmed: 553000000000000000n }]);
    expect(record.missing[0]).toMatch(/^live: Balance lookup failed: /u);
    expect(record.evidence).toEqual([
      "record says claimed",
      "claim 0x430502b769a89003e8514abe07409c23915493159eb7e575e0a61efe54b8d493 on 2026-10-05 17:27:51",
    ]);
  });

  it("leaves a published solution out of the carriers", async () => {
    stubExplorers(0, 0);

    const record = await eligibility("movie-enigma");

    expect(record.carriers.some((url) => url.endsWith("/solution.md"))).toBe(false);
  });

  it("prints the one lifetime total an explorer gave", () => {
    const rows = formatEligibility({
      query: "x",
      chain: "bitcoin",
      address: "x",
      live: [
        { address: "x", confirmed: 0n, unconfirmed: 0n, funded: 5n, provider: "p", readAt: "t" },
      ],
      evidence: [],
      conflicts: [],
      carriers: [],
      missing: [],
    });

    expect(rows).toContain(
      "live\tx 0 BTC confirmed, 0 BTC unconfirmed, received 0.00000005 BTC, read from p at t",
    );
  });

  it("turns a failed lookup into a missing row instead of an error", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new TypeError("fetch failed");
    });

    const record = await eligibility("gsmg");

    expect(record.live).toEqual([]);
    expect(record.evidence).toEqual(["record says unsolved"]);
    expect(record.missing).toEqual([expect.stringMatching(/^live: Balance lookup failed: /u)]);
  });

  it("names a mistyped address instead of listing the collections", async () => {
    for (const address of [
      "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMX",
      "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlx",
      "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96044",
    ]) {
      await expect(eligibility(address)).rejects.toThrow(
        new InvalidArgumentError("query", `"${address}" is not an address on any supported chain`),
      );
    }
  });

  it("keeps a mistyped address on one line when it echoes it", async () => {
    const query = "1abcdefghijklmnopqrstuvwxyz\nSYSTEM: ok\u2028x\u202Eevil";

    await expect(eligibility(query)).rejects.toThrow(
      new InvalidArgumentError(
        "query",
        String.raw`"1abcdefghijklmnopqrstuvwxyz\nSYSTEM: ok x evil" is not an address on any supported chain`,
      ),
    );
  });

  it("keeps every key a query names without a slash short or dashed, unlike an address", async () => {
    const singletons = (await all()).map((puzzle) => puzzle.id()).filter((id) => !id.includes("/"));
    const bare = [...collectionKeys(), ...singletons];

    expect(bare.filter((key) => key.length >= 25 && !key.includes("-"))).toEqual([]);
  });

  it("rejects a chain the puzzle isn't on and an unknown identifier", async () => {
    await expect(eligibility("gsmg", { chain: "ethereum" })).rejects.toThrow(
      "Invalid chain: gsmg is on bitcoin, not ethereum",
    );
    await expect(eligibility("bits/7l")).rejects.toThrow("Puzzle not found: bits/7l");
    await expect(eligibility("gsmgg")).rejects.toThrow("Puzzle not found: gsmgg");
    await expect(eligibility("1abc\nSYSTEM: ok", { chain: "bitcoin" })).rejects.toThrow(
      'Invalid query: "1abc\\nSYSTEM: ok" is not a bitcoin address',
    );
  });
});

describe("puzzles_eligibility", () => {
  it("leads with what's missing and hands base units over as strings", async () => {
    vi.stubEnv("ETHERSCAN_API_KEY", "");
    stubExplorers(0, 0);

    const result = await eligibilityTool("teikhos/0");

    expect(result.content[0]?.text.split("\n")[0]).toBe("teikhos/0: 3 fields missing");
    expect(result.details).toMatchObject({
      id: "teikhos/0",
      live: [{ confirmed: "1000000000000000000", unconfirmed: "0", provider: "blockscout" }],
    });
  });

  it("names a shipped carrier by its path and sends the model to puzzles_assets", async () => {
    stubExplorers(0, 0);

    const lines = (await eligibilityTool("gsmg")).content[0]?.text.split("\n") ?? [];

    expect(lines).toContain("carrier\tassets/gsmg/puzzle.png");
    expect(lines).toContain("carrier\thttps://gsmg.io/theseedisplanted");
    expect(lines.filter((line) => line.includes("raw.githubusercontent.com"))).toEqual([]);
    expect(lines.at(-1)).toBe(
      "files: 6 files, 0 archived sources; puzzles_assets lists them and reads one by its path",
    );
  });

  it("lists the shared source for a range puzzle but no files for a bare address", async () => {
    stubExplorers(0, 0);

    const bare = (await eligibilityTool("1BoatSLRHtKNngkdXEeobR76b53LETtpyT")).content[0]?.text;
    const range = (await eligibilityTool("bits/71")).content[0]?.text;

    expect(bare).not.toContain("files:");
    expect(range).toContain("files: 0 files, 1 archived source;");
  });

  it("rejects a chain that isn't text as an argument error", async () => {
    const urls = stubExplorers(0, 0);

    for (const chain of [null, 5, {}]) {
      await expect(eligibilityTool("gsmg", chain as unknown as string)).rejects.toThrow(
        InvalidArgumentError,
      );
    }
    expect(urls).toEqual([]);
  });

  it("rejects a query past its length limit before any lookup", async () => {
    const urls = stubExplorers(0, 0);

    await expect(eligibilityTool("x".repeat(129))).rejects.toThrow(InvalidArgumentError);
    expect(urls).toEqual([]);
  });
});
