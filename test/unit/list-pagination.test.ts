import { describe, expect, it } from "vite-plus/test";
import { listTool } from "../../src/tool-operations.ts";

const nextPage = "Next page: offset=50. Keep the same filters.";

describe("puzzle list pagination", () => {
  it("keeps the default first page and tells the model where to continue", async () => {
    const result = await listTool({ collection: "bits" });

    expect(result.details).toEqual({
      matched: 256,
      returned: 50,
      offset: 0,
      nextOffset: 50,
      ids: Array.from({ length: 50 }, (_, index) => `bits/${index + 1}`),
    });
    expect(result.content[0]?.text).toMatch(/^50 of 256 matching puzzles:/);
    expect(result.content[0]?.text.endsWith(nextPage)).toBe(true);
  });

  it("walks every record once without growing the page size", async () => {
    const ids: unknown[] = [];
    for (let offset = 0; offset < 256; offset += 50) {
      const result = await listTool({ collection: "bits", offset, limit: 50 });
      const pageIds = result.details["ids"];
      expect(Array.isArray(pageIds)).toBe(true);
      if (Array.isArray(pageIds)) {
        for (const id of pageIds) ids.push(id);
      }
      expect(result.details["nextOffset"]).toBe(offset < 250 ? offset + 50 : undefined);
      expect(result.content[0]?.text.includes("Next page:")).toBe(offset < 250);
    }
    expect(ids).toEqual(Array.from({ length: 256 }, (_, index) => `bits/${index + 1}`));
  });

  it("applies the offset after every filter, including a collection alias", async () => {
    const result = await listTool({
      collection: "warpwallet",
      status: "solved",
      withPubkey: true,
      offset: 1,
      limit: 2,
    });
    expect(result.details).toEqual({
      matched: 4,
      returned: 2,
      offset: 1,
      nextOffset: 3,
      ids: ["warp/challenge-2", "warp/challenge-3"],
    });
    expect(result.content[0]?.text).toMatch(/^2 of 4 matching puzzles \(offset 1\):/);
    expect(result.content[0]?.text).toContain("Next page: offset=3. Keep the same filters.");
  });

  it.each([1, 2, Number.MAX_SAFE_INTEGER])("ends cleanly at offset %s", async (offset) => {
    const result = await listTool({ collection: "gsmg", offset });
    expect(result.details).toEqual({ matched: 1, returned: 0, offset, ids: [] });
    expect(result.content[0]?.text).toBe(`0 of 1 matching puzzles (offset ${offset}):\n(none)`);
  });

  it("has no continuation for an empty filter or a complete first page", async () => {
    const empty = await listTool({ collection: "gsmg", status: "solved" });
    const complete = await listTool({ collection: "gsmg" });
    expect(empty.details).toEqual({ matched: 0, returned: 0, offset: 0, ids: [] });
    expect(empty.content[0]?.text).toBe("0 matching puzzles:\n(none)");
    expect(complete.details).toEqual({ matched: 1, returned: 1, offset: 0, ids: ["gsmg"] });
    expect(complete.content[0]?.text).not.toContain("Next page:");
  });

  it("narrows to one chain, across collections and together with the other filters", async () => {
    const chain = await listTool({ chain: "ethereum" });
    const narrowed = await listTool({ chain: "ethereum", status: "solved" });
    const crossed = await listTool({ chain: "ethereum", collection: "bits" });

    expect(chain.details).toMatchObject({
      matched: 16,
      returned: 16,
      ids: [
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
      ],
    });
    expect(narrowed.details["ids"]).toEqual([
      "cipher-in-circles",
      "crypto-puzzles/1",
      "doges-gambit/eth",
      "teikhos/4",
      "weave/7",
      "weave/13",
      "zden/xixoio",
      "zden/codex-protocol",
    ]);
    expect(crossed.details).toMatchObject({ matched: 0, returned: 0, ids: [] });
  });

  it("finds the puzzle behind an address, whatever case it arrives in", async () => {
    const base58 = await listTool({ address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH" });
    const checksummed = await listTool({ address: "0x5D663791E869Ca70C71E0A5F4cfD707f596265aa" });
    const shouted = await listTool({ address: "BC1Q94ECSN0QK8LAP2GEFRYCNMS3RUEPY889Z969A6" });

    expect(base58.details).toMatchObject({ matched: 1, returned: 1, ids: ["bits/1"] });
    expect(checksummed.details["ids"]).toEqual(["zden/xixoio"]);
    expect(shouted.details["ids"]).toEqual(["movie-enigma"]);
    expect(base58.content[0]?.text).toContain("1 matching puzzles");
  });

  it("finds Bitcoin Cash and eCash puzzles by the address without its prefix", async () => {
    const bch = await listTool({ address: "qp95dcg22sdwa34787k8p8p9d7ma56fs3c39x022wu" });
    const xec = await listTool({ address: "qq5r308v2mkh6x5mkqpr6wytszz6f9r7qcnfttev0z" });

    expect(bch.details["ids"]).toEqual(["mini/1"]);
    expect(xec.details["ids"]).toEqual(["proof-of-writing"]);
  });

  it("answers an address no puzzle pays to with an empty page, not an error", async () => {
    const stranger = await listTool({
      address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
    });
    const recased = await listTool({ address: "1bggz9tcn4rm9kbzdn7kprqz87sz26samh" });

    expect(stranger.details).toMatchObject({ matched: 0, returned: 0, ids: [] });
    expect(stranger.details).not.toHaveProperty("outside");
    expect(stranger.details).not.toHaveProperty("addressValid");
    expect(stranger.content[0]?.text).toBe("0 matching puzzles:\n(none)");
    expect(recased.details["ids"]).toEqual([]);
  });

  it("tells an address no chain accepts from one nobody pays to", async () => {
    const recased = await listTool({ address: "1bggz9tcn4rm9kbzdn7kprqz87sz26samh" });
    const broken = await listTool({
      address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96044",
      chain: "ethereum",
    });

    expect(recased.content[0]?.text).toBe(
      "0 matching puzzles:\n(none)\nNo known chain accepts this address; check it for a typo.",
    );
    expect(recased.details).toMatchObject({ matched: 0, ids: [], addressValid: false });
    expect(broken.details["addressValid"]).toBe(false);
  });

  it("names the chain an address belongs to when the dataset has none there", async () => {
    const stellar = await listTool({
      address: "GAY5PRAHJ2HIYBYCLZXTHID6SPVELOOYH2LBPH3LD4RUMXUW3DOYTLXW",
    });
    const tron = await listTool({ address: "TJRabPrwbZy45sbavfcjinPJC18kjpRTv8" });
    const typo = await listTool({
      address: "GAY5PRAHJ2HIYBYCLZXTHID6SPVELOOYH2LBPH3LD4RUMXUW3DOYTLXA",
    });

    expect(stellar.content[0]?.text).toBe(
      "0 matching puzzles:\n(none)\nNo supported chain accepts this address. It fits Stellar, which the dataset doesn't cover.",
    );
    expect(stellar.details).toEqual({
      matched: 0,
      returned: 0,
      offset: 0,
      ids: [],
      addressChains: ["stellar"],
    });
    expect(tron.details["addressChains"]).toEqual(["tron"]);
    expect(typo.details).toMatchObject({ addressValid: false });
    expect(typo.details).not.toHaveProperty("addressChains");
  });

  it("combines the address with the other filters instead of overriding them", async () => {
    const wrongChain = await listTool({
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      chain: "ethereum",
    });
    const rightCollection = await listTool({
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      collection: "bits",
    });

    expect(wrongChain.details).toMatchObject({ matched: 0, ids: [] });
    expect(rightCollection.details["ids"]).toEqual(["bits/1"]);
  });

  it("names the puzzle behind an address when the other filters left it out", async () => {
    const address = "1KfZGvwZxsvSmemoCmEV75uqcNzYBHjkHZ";
    const elsewhere = await listTool({
      address,
      collection: "bits",
      chain: "bitcoin",
      status: "unsolved",
      withPubkey: false,
    });
    const everything = await listTool({
      address,
      chain: "ethereum",
      status: "solved",
      withPubkey: true,
    });

    expect(elsewhere.content[0]?.text).toBe(
      "0 matching puzzles:\n(none)\nbrave-new-world pays to this address, but its collection is brave-new-world (not bits).",
    );
    expect(elsewhere.details).toMatchObject({
      matched: 0,
      ids: [],
      outside: [{ id: "brave-new-world", filters: ["collection"] }],
    });
    expect(everything.content[0]?.text).toContain(
      "but its chain is bitcoin (not ethereum) and its status is unsolved (not solved) and it has no public key recorded.",
    );
    expect(everything.details["outside"]).toEqual([
      { id: "brave-new-world", filters: ["chain", "status", "withPubkey"] },
    ]);
  });

  it("keeps only the puzzles without a public key when withPubkey is false", async () => {
    const without = await listTool({ collection: "ballet", withPubkey: false });
    const known = await listTool({
      address: "1LL6Xy92LwGDRfQP9fBU7f1477cEKctr7c",
      withPubkey: false,
    });

    expect(without.details["ids"]).toEqual(["ballet/AA009926", "ballet/AA012381"]);
    expect(known.content[0]?.text).toBe(
      "0 matching puzzles:\n(none)\nballet/AA007448 pays to this address, but it has a public key recorded.",
    );
    expect(known.details["outside"]).toEqual([{ id: "ballet/AA007448", filters: ["withPubkey"] }]);
  });

  it("refuses a public key filter that is not a boolean", async () => {
    await expect(
      listTool({ collection: "ballet", withPubkey: "false" as unknown as boolean }),
    ).rejects.toThrow("Invalid withPubkey: expected true or false");
  });

  it("reads a collection alias as the collection it names", async () => {
    const result = await listTool({
      address: "37k7toV1Nv4DfmQbmZ8KuZDQCYK9x5KpzP",
      collection: "peter_todd",
      status: "unsolved",
    });

    expect(result.details["outside"]).toEqual([{ id: "hash-collision/sha1", filters: ["status"] }]);
  });

  it.each([-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid offset %s even without host validation",
    async (offset) => {
      await expect(listTool({ collection: "gsmg", offset })).rejects.toThrow(/offset/);
    },
  );
});
