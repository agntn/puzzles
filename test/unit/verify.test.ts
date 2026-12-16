import { afterAll, describe, expect, it, vi } from "vite-plus/test";
import { bits } from "../../src/collections/bits.ts";
import { ballet } from "../../src/collections/ballet.ts";
import { bitaps } from "../../src/collections/bitaps.ts";
import { bitimage } from "../../src/collections/bitimage.ts";
import { genesis } from "../../src/collections/genesis.ts";
import { quizchain } from "../../src/collections/quizchain.ts";
import { warp } from "../../src/collections/warp.ts";
import { weave } from "../../src/collections/weave.ts";
import { zden } from "../../src/collections/zden.ts";
import {
  type Address,
  BitcoinPuzzle,
  compressed,
  cosigners,
  derivation,
  hex,
  type Key,
  keyfile,
  p2pkh,
  p2sh,
  p2wpkh,
  p2wsh,
  puzzle,
  seed,
  standard,
  technique,
  verify,
  wif,
} from "../../src/index.ts";
import type * as Library from "../../src/index.ts";
import { InvalidArgumentError } from "../../src/core/errors.ts";
import { listTool, verifyTool } from "../../src/tool-operations.ts";
import type * as Tools from "../../src/tool-operations.ts";

/** The fields every synthetic record below shares; the dataset never exercises these branches. */
const synthetic = {
  id: "test/synthetic",
  sourceUrl: "https://example.com",
  startedAt: "2020-01-01 00:00:00",
} as const;

/* Genesis's published recipe, and the two keys it gives at 181505 and 200913 rounds. */
const GENESIS_PHRASE = "scan amateur fit scrap light over fire flip cushion reject hurt ugly";
const GENESIS_PATH = "m/48'/0'/1231006505'/2'/0/0";
const GENESIS_ADDRESS = "bc1qfkhx02v89u2qyyyljeczw6hu9sr437y44t7ae5yf09thrdukfqesnjg2wj";
const GENESIS_SCRIPT =
  "5221027b497b1d82986ebe11bca71108ca43446c00edb069cc839638a0b7652913090621033614b02e8e3aeeed9e14ac67839f85d54b694eafd91ca07f1afeb06510832ec152ae";
const GENESIS_KEYS = [
  "60d09998a128dcd2642cc7f16db24f1525cf18564e976a3e87fa5e48e24874e9",
  "4b18979d14cb062679c4b16a9b04bd163138720aa4ffc4c6245e9cb8203b93c6",
] as const;

describe("Collection.verify", () => {
  it("verifies a known direct private key", async () => {
    const result = await bits.verify(1);

    expect(result.verified).toBe(true);
    expect(result.derivedAddress).toBe("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH");
  });

  it("verifies a record that carries hex, a WIF and a BIP38 payload", async () => {
    const result = await ballet.verify("AA007448");

    expect(result.verified).toBe(true);
    expect(result.derivedAddress).toBe(ballet.require("AA007448").address().value);
  });

  it("verifies Codex Protocol's key published by Zden", async () => {
    const puzzle = zden.require("codex-protocol");
    expect(puzzle.keyData()).toEqual({
      hex: "5a9674dbee5a9674dbee5a9674dbee5a9674dbee5a9674dbee5a9674dbfcf3ec",
    });
    expect(puzzle.toJSON().key).toEqual({
      hex: "5a9674dbee5a9674dbee5a9674dbee5a9674dbee5a9674dbee5a9674dbfcf3ec",
    });
    expect(puzzle.hasPrivateKey()).toBe(true);
    expect(puzzle.assets()).toMatchObject({
      puzzle: "codex-protocol/puzzle.png",
      solution: "codex-protocol/solution.md",
      hints: ["codex-protocol/hint-1.png", "codex-protocol/hint-2.png"],
      source_url: "https://crypto.haluska.sk/CodexPuzzle.png",
    });
    expect(await zden.verify("codex-protocol")).toEqual({
      id: "zden/codex-protocol",
      verified: true,
      privateKey: "5a9674dbee5a9674dbee5a9674dbee5a9674dbee5a9674dbee5a9674dbfcf3ec",
      expectedAddress: "0x6b2560b34c7469c561a8fce581c88bfb8cce73b2",
      derivedAddress: "0x6b2560b34C7469c561a8FCe581C88BFb8CcE73B2",
      error: null,
    });
  });

  it("returns an expected failure for unavailable secret material", async () => {
    const result = await bitimage.verify("kitten-passphrase");

    expect(result).toMatchObject({ verified: false, unavailable: true });
    expect(result.error).toContain("no private key");
  });

  it("agrees with hasPrivateKey on seed records without a phrase", async () => {
    const puzzle = bitaps.require();

    expect(puzzle.hasPrivateKey()).toBe(false);
    expect(await bitaps.verifyById(puzzle.id())).toMatchObject({
      verified: false,
      unavailable: true,
    });
  });

  it("derives the address from a WIF alone", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("1CC3X2gu58d6wXUWMffpuzN9JAfTUWu4Kj"),
        key: wif("5Kb8kLf9zgWQnogidDA76MzPL6TsZZY36hWXMssSzNydYXYB9KF"),
      }),
    );

    expect(result).toMatchObject({
      verified: true,
      privateKey: "e9873d79c6d87dc0fb6a5778633389f4453213303da61f20bd67fc233aa33262",
    });
  });

  it("keeps WIF compression when the same key is also recorded as hex", async () => {
    const key = wif("5Kb8kLf9zgWQnogidDA76MzPL6TsZZY36hWXMssSzNydYXYB9KF");
    const spec = { ...synthetic, address: p2pkh("1CC3X2gu58d6wXUWMffpuzN9JAfTUWu4Kj") };
    const original = await verify(puzzle({ ...spec, chain: "bitcoin", key }));
    const enriched = await verify(
      puzzle({
        ...spec,
        chain: "bitcoin",
        key: key.hex("E9873D79C6D87DC0FB6A5778633389F4453213303DA61F20BD67FC233AA33262"),
      }),
    );

    expect(original.verified).toBe(true);
    expect(enriched).toMatchObject({
      verified: true,
      derivedAddress: "1CC3X2gu58d6wXUWMffpuzN9JAfTUWu4Kj",
      privateKey: "E9873D79C6D87DC0FB6A5778633389F4453213303DA61F20BD67FC233AA33262",
    });
  });

  it("prefers the declared public key format over a matching WIF for hex", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("19GuvDvMMUZ8vq84wT79fvnvhMd5MnfTkR"),
        pubkey: compressed("02588d202afcc1ee4ab5254c7847ec25b9a135bbda0f2bc69ee1a714749fd77dc9"),
        key: hex("e9873d79c6d87dc0fb6a5778633389f4453213303da61f20bd67fc233aa33262").wif(
          "5Kb8kLf9zgWQnogidDA76MzPL6TsZZY36hWXMssSzNydYXYB9KF",
        ),
      }),
    );

    expect(result).toMatchObject({
      verified: true,
      derivedAddress: "19GuvDvMMUZ8vq84wT79fvnvhMd5MnfTkR",
    });
  });

  it.each(["invalid WIF", "5Kb8kLf9zgWQnogidDA76MzPL6TsZZY36hWXMssSzNydYXYB9KF"])(
    "ignores a WIF that cannot describe the hex key: %s",
    async (encoded) => {
      const result = await verify(
        puzzle({
          ...synthetic,
          chain: "bitcoin",
          address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
          key: hex("0000000000000000000000000000000000000000000000000000000000000001").wif(encoded),
        }),
      );

      expect(result).toMatchObject({
        verified: true,
        derivedAddress: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
        privateKey: "0000000000000000000000000000000000000000000000000000000000000001",
      });
    },
  );

  it("derives a Base key into the same Keccak address Ethereum would, in any case", async () => {
    const one = "0000000000000000000000000000000000000000000000000000000000000001";

    for (const address of [
      "0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf",
      "0x7e5f4552091a69125d5dfcb7b8c2659029395bdf",
    ]) {
      expect(
        await verify(
          puzzle({ ...synthetic, chain: "base", address: standard(address), key: hex(one) }),
        ),
      ).toMatchObject({ verified: true, privateKey: one });
    }
  });

  it("decodes a Litecoin WIF against Litecoin, not Bitcoin", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "litecoin",
        address: p2pkh("LTVsBSEBS8oCBdpE7b6SwwrguZzMUnjsWr"),
        key: wif("TAsve34b6yMQn1hBGTc472BfW8kvEoct5MhZrxADHEB7oZgBbky4"),
      }),
    );

    expect(result).toMatchObject({
      verified: true,
      derivedAddress: "LTVsBSEBS8oCBdpE7b6SwwrguZzMUnjsWr",
    });
  });

  it("derives Pepecoin addresses from the same WIFs as Dogecoin", async () => {
    for (const [key, address] of [
      [
        "QNcdLVw8fHkixm6NNyN6nVwxKek4u7qrioRbQmjxac5TVoTtZuot",
        "Pic3hEak8AopwazqbGmAysf3NMsNp76pUa",
      ],
      ["6J8csdv3eDrnJcpSEb4shfjMh2JTiG9MKzC1Yfge4Y4GyUsjdM6", "PmD9iB6C55yyie3ohYnxvFJ6xzxXmzx87f"],
    ] as const) {
      const record = puzzle({ ...synthetic, chain: "pepecoin", address, key: wif(key) });
      expect(record.address().kind).toBe("p2pkh");
      expect(await verify(record)).toMatchObject({ verified: true, derivedAddress: address });
    }
  });

  it("decodes a Dogecoin WIF against Dogecoin and keeps its compression", async () => {
    const one = "0000000000000000000000000000000000000000000000000000000000000001";

    for (const [key, address] of [
      [
        "QNcdLVw8fHkixm6NNyN6nVwxKek4u7qrioRbQmjxac5TVoTtZuot",
        "DFpN6QqFfUm3gKNaxN6tNcab1FArL9cZLE",
      ],
      ["6J8csdv3eDrnJcpSEb4shfjMh2JTiG9MKzC1Yfge4Y4GyUsjdM6", "DJRU7MLhcPwCTNRZ4e8gJzDebtG1H5M7pc"],
    ] as const) {
      expect(
        await verify(
          puzzle({ ...synthetic, chain: "dogecoin", address: p2pkh(address), key: wif(key) }),
        ),
      ).toMatchObject({ verified: true, derivedAddress: address, privateKey: one });
    }
    /* Bitcoin's WIF of the same key carries another version byte. */
    expect(
      await verify(
        puzzle({
          ...synthetic,
          chain: "dogecoin",
          address: p2pkh("DFpN6QqFfUm3gKNaxN6tNcab1FArL9cZLE"),
          key: wif("KwDiBf89QgGbjEhKnhXJuH7LrciVrZi3qYjgd9M7rFU73sVHnoWn"),
        }),
      ),
    ).toMatchObject({ verified: false });
  });

  it("derives a Bitcoin Cash key into CashAddr and reads its WIF the way Bitcoin writes it", async () => {
    /* Puzzle #130's key; the BCH side of its address is where RetiredCoder's mini-puzzle sat. */
    const key = "000000000000000000000000000000033e7665705359f04f28b88cf897c603c9";
    const address = p2pkh("bitcoincash:qz3yjg59ypg6jqpwhaxgvjj44jm4hdx0w5wsxw2qez");

    for (const material of [
      hex(key, 130),
      wif("KwDiBf89QgGbjEhKnhXJuH8DvUBxVmJ3761ahfZuohBr53Zh9M3t"),
    ]) {
      expect(
        await verify(puzzle({ ...synthetic, chain: "bitcoincash", address, key: material })),
      ).toMatchObject({
        verified: true,
        derivedAddress: "bitcoincash:qz3yjg59ypg6jqpwhaxgvjj44jm4hdx0w5wsxw2qez",
        privateKey: key,
      });
    }
  });

  it("derives an eCash seed at Cashtab's path into CashAddr", async () => {
    /* The Proof Of Writing seed, published once the prize was claimed. */
    const phrase = "matter key easily slot maple two visa swamp subject friend robust trip";
    const address = p2pkh("ecash:qq5r308v2mkh6x5mkqpr6wytszz6f9r7qcnfttev0z");

    expect(
      await verify(
        puzzle({ ...synthetic, chain: "ecash", address, key: seed(phrase, "m/44'/1899'/0'/0/0") }),
      ),
    ).toMatchObject({
      verified: true,
      derivedAddress: "ecash:qq5r308v2mkh6x5mkqpr6wytszz6f9r7qcnfttev0z",
    });
    /* The Bitcoin Cash spelling of the same hash is another chain's address. */
    expect(
      await verify(
        puzzle({
          ...synthetic,
          chain: "ecash",
          address: p2pkh("bitcoincash:qq5r308v2mkh6x5mkqpr6wytszz6f9r7qc2ylqzkf4"),
          key: seed(phrase, "m/44'/1899'/0'/0/0"),
        }),
      ),
    ).toMatchObject({ verified: false });
  });

  it("derives the address at a seed's path", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("1EHiMwCPzcvMdeGowsowVF2X2PgLo67Qj7"),
        key: seed(
          "since desk thrive carbon zone prison leaf depart hobby practice ivory luggage",
          "m/44'/0'/0'/0/0",
        ),
      }),
    );

    expect(result).toMatchObject({
      verified: true,
      derivedAddress: "1EHiMwCPzcvMdeGowsowVF2X2PgLo67Qj7",
    });
  });

  it("derives a seed behind its BIP39 passphrase, and misses without it", async () => {
    /* The Born to Be Wild phrase and password, from the winners' write-up. */
    const phrase = "fortune all man kind one giant step into digital tomorrow virtual moon";
    const address = p2wpkh("bc1qgtymp8q7hw2k9tewhdq74vdlpkqhflgju69n95");
    const path = "m/84'/0'/0'/0/0";

    expect(
      await verify(
        puzzle({ ...synthetic, chain: "bitcoin", address, key: seed(phrase, path, "supernova") }),
      ),
    ).toMatchObject({ verified: true, derivedAddress: address.value });
    expect(
      await verify(puzzle({ ...synthetic, chain: "bitcoin", address, key: seed(phrase, path) })),
    ).toMatchObject({ verified: false });
    /* The same passphrase opens the entropy the phrase encodes, so the recipe agrees with the key. */
    const withRecipe = seed(phrase, path, "supernova").entropy("5b80ce1b3d49aac3755bae3dfc87d1c7");
    expect(
      await verify(puzzle({ ...synthetic, chain: "bitcoin", address, key: withRecipe })),
    ).toMatchObject({
      verified: true,
      recipe: { recipe: "bip39-entropy", verified: true, derivedAddress: address.value },
    });
  });

  it("derives a seed whose BIP39 checksum fails, the way the Bitcoin Movie Enigma phrase does", async () => {
    /* The phrase, the address and the compressed key it spent with are all on chain. */
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2wpkh("bc1q94ecsn0qk8lap2gefrycnms3ruepy889z969a6"),
        key: seed(
          "path mad alien apology escape spare miss goddess leopard crime visit clock start first blade guard close barrel term screen matrix toy ghost shine",
          "m/84'/0'/0'/0/0",
        ),
      }),
    );

    expect(result).toMatchObject({
      verified: true,
      derivedAddress: "bc1q94ecsn0qk8lap2gefrycnms3ruepy889z969a6",
      privateKey: "c823cde62ae38f9c5c94ccd92c067d9687390d1c5fd148f9d81c67ec70851c3d",
    });
  });

  it("derives a French seed through its own word list, and fails it read as English", async () => {
    /* Pascal Boyart's mural phrase, which the author published after the claim. */
    const phrase =
      "banquier usure mensonge peuple combat espoir union citoyen conduire triomphe horizon jaune";
    const record = (key: Key) =>
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("1NqPwPp7hEXZ3Atj77Ue11xAEMmXqAXwrQ"),
        key,
      });

    expect(await verify(record(seed(phrase, "m/44'/0'/0'/0/0").language("french")))).toMatchObject({
      verified: true,
      derivedAddress: "1NqPwPp7hEXZ3Atj77Ue11xAEMmXqAXwrQ",
    });
    /* No source printed this entropy; it is the phrase's own, read back through the French list. */
    expect(
      await verify(
        record(
          seed(phrase, "m/44'/0'/0'/0/0")
            .language("french")
            .entropy("199e96675bf360b47cd99136be09eec3"),
        ),
      ),
    ).toMatchObject({ verified: true, recipe: { recipe: "bip39-entropy", verified: true } });
    expect(await verify(record(seed(phrase, "m/44'/0'/0'/0/0")))).toMatchObject({
      verified: false,
      unavailable: false,
      error: "Invalid BIP39 mnemonic: none of the words is in the English list",
    });
  });

  it("derives an Electrum seed the way Electrum does, and misses it read as BIP39", async () => {
    /* LuckyLurker's Vault #1: Electrum SegWit, with the prize on the second receive address. */
    const phrase =
      "visit kingdom unveil kangaroo deposit found great grid remind science umbrella spot";
    const address = p2wpkh("bc1q32e3dxcd0n2tlzdmchraf2057d0ax4xdwrk3jq");
    const record = (key: Key) => puzzle({ ...synthetic, chain: "bitcoin", address, key });

    expect(await verify(record(seed(phrase, "m/0'/0/1").electrum()))).toMatchObject({
      verified: true,
      derivedAddress: address.value,
      privateKey: "d82ce0eaffce690777d571b7943ca782a7c83f48a84269afd26148c3d5816a0a",
    });
    expect(await verify(record(seed(phrase, "m/0'/0/1")))).toMatchObject({
      verified: false,
      unavailable: false,
    });
    /* BIP39 entropy spells another phrase, so the recipe can't speak for an Electrum seed. */
    expect(
      await verify(
        record(seed(phrase, "m/0'/0/1").electrum().entropy("00000000000000000000000000000000")),
      ),
    ).toMatchObject({
      verified: true,
      recipe: {
        recipe: "bip39-entropy",
        verified: false,
        unavailable: true,
        error: "BIP39 entropy doesn't rebuild an Electrum seed",
      },
    });
    /* A BIP39 entropy passphrase is no Electrum seed extension, known or required. */
    for (const passphrase of [{ Known: "extension" }, "Required"] as const) {
      const withEntropy = seed(phrase, "m/0'/0/1")
        .electrum()
        .entropy("00000000000000000000000000000000", undefined, passphrase);
      expect(await verify(record(withEntropy))).toMatchObject({ verified: true });
    }
    /* An unpublished extension opens another wallet, so the passphrase reaches Electrum. */
    expect(await verify(record(seed(phrase, "m/0'/0/1", "extension").electrum()))).toMatchObject({
      verified: false,
      unavailable: false,
    });
    expect(
      await verify(
        record(
          seed(
            "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
            "m/0'/0/1",
          ).electrum(),
        ),
      ),
    ).toMatchObject({
      verified: false,
      unavailable: false,
      error: "Unsupported or unrecognized Electrum seed version",
    });
  });

  it("marks an Electrum seed unavailable where the chain has no HD wallet", async () => {
    const key = seed(
      "visit kingdom unveil kangaroo deposit found great grid remind science umbrella spot",
      "m/0'/0/1",
    ).electrum();
    /* Arweave has no wallet here, and Decred HD drops leading zeros where BIP32 keeps them. */
    for (const [chain, address] of [
      ["arweave", standard("Kz4n1kXGgWD_qLtiB8xJhFqrcVzy3QJ8AbOWmL58JTg")],
      ["decred", p2pkh("DsmcYVbP1Nmag2H4AS17UTvmWXmGeA7nLDx")],
    ] as const) {
      expect(await verify(puzzle({ ...synthetic, chain, address, key }))).toMatchObject({
        verified: false,
        unavailable: true,
        error: `Seed derivation is not supported for ${chain}`,
      });
    }
  });

  it("fails a seed with a word outside the BIP39 list", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("1EHiMwCPzcvMdeGowsowVF2X2PgLo67Qj7"),
        key: seed(
          "since desk thrive carbon zone prison leaf depart hobby practice ivory nope",
          "m/44'/0'/0'/0/0",
        ),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      error: "Invalid BIP39 mnemonic: word 12 is not in the English list",
    });
  });

  it("marks a Decred seed as unavailable, because keys derives no Decred HD wallet", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "decred",
        address: p2pkh("DsmcYVbP1Nmag2H4AS17UTvmWXmGeA7nLDx"),
        key: seed(
          "since desk thrive carbon zone prison leaf depart hobby practice ivory luggage",
          "m/44'/42'/0'/0/0",
        ),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: true,
      error: "Seed derivation is not supported for decred",
    });
  });

  it("marks encrypted key material as unavailable, not failed", async () => {
    const result = await ballet.verify("AA009926");

    expect(result).toMatchObject({ verified: false, unavailable: true, error: "WIF is encrypted" });
  });

  it("opens an Arweave keyfile with its answer and derives the address from the modulus", async () => {
    const result = await weave.verify(4);

    expect(result).toMatchObject({
      verified: true,
      derivedAddress: "2pwE_LEzD0z6m_ENCDIta9YTBKXW9FFCURrx1yJoO7w",
      error: null,
    });
    expect(result.verified && JSON.parse(result.privateKey)).toMatchObject({ kty: "RSA" });
  });

  it("leaves a keyfile without its answer unavailable", async () => {
    const result = await weave.verify(3);

    expect(result).toMatchObject({
      verified: false,
      unavailable: true,
      error: "Keyfile passphrase is unknown",
    });
  });

  it("fails a keyfile whose recorded answer doesn't open it", async () => {
    const sealed = weave.require(1).keyData()?.keyfile?.encrypted ?? "";
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "arweave",
        address: "PbdTDYikdddWfNFlDt2aZokALXKe1mJVSC9TALUBNv8",
        key: keyfile(sealed, { passphrase: "5710:011890Dead SeaBd6Apple039" }),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      privateKey: null,
      error: "The recorded passphrase doesn't open the keyfile",
    });
  });

  it("opens the keystore an Ethereum page seals and checks the hex key inside", async () => {
    const result = await weave.verify(7);

    expect(result).toMatchObject({ verified: true, error: null });
    expect(result.privateKey).toMatch(/^[\da-f]{64}$/u);
  });

  it("fails an Ethereum keyfile whose recorded answer doesn't open it", async () => {
    const sealed = weave.require(7).keyData()?.keyfile?.encrypted ?? "";
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "ethereum",
        address: "0x13f968d3bb996f39838ade86109b8150ba890d7e",
        key: keyfile(sealed, {
          passphrase: "Vivaldi227PermanentArnheimBulgakov1157Ulysses143176176208",
        }),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      privateKey: null,
      error: "The recorded passphrase doesn't open the keyfile",
    });
  });

  it("fails a keyfile that opens to another wallet", async () => {
    const sealed = weave.require(1).keyData()?.keyfile;
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "arweave",
        address: "2pwE_LEzD0z6m_ENCDIta9YTBKXW9FFCURrx1yJoO7w",
        key: keyfile(sealed?.encrypted ?? "", { passphrase: sealed?.passphrase ?? "" }),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      derivedAddress: "PbdTDYikdddWfNFlDt2aZokALXKe1mJVSC9TALUBNv8",
      error:
        "Verification mismatch: expected 2pwE_LEzD0z6m_ENCDIta9YTBKXW9FFCURrx1yJoO7w, got PbdTDYikdddWfNFlDt2aZokALXKe1mJVSC9TALUBNv8",
    });
  });

  it("rebuilds Genesis's 2-of-2 from one phrase at two PBKDF2 round counts", async () => {
    const result = await genesis.verify();

    expect(genesis.require().hasPrivateKey()).toBe(true);
    expect(result).toEqual({
      id: "genesis",
      verified: true,
      privateKey: `${GENESIS_KEYS[0]} ${GENESIS_KEYS[1]}`,
      expectedAddress: GENESIS_ADDRESS,
      derivedAddress: GENESIS_ADDRESS,
      error: null,
    });
  });

  it("fails cosigners whose rounds are back at BIP39's 2048", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2wsh(GENESIS_ADDRESS, GENESIS_SCRIPT),
        key: cosigners(
          seed(GENESIS_PHRASE, GENESIS_PATH, "Satoshi Nakamoto"),
          seed(GENESIS_PHRASE, GENESIS_PATH, "Satoshi Nakamoto").rounds(200_913),
        ),
      }),
    );

    expect(result).toMatchObject({ verified: false, unavailable: false, privateKey: null });
    expect(result.error).toMatch(/^Verification mismatch: expected bc1qfkhx/u);
  });

  it("takes the cosigners in either order when the script sorts them", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2wsh(GENESIS_ADDRESS, GENESIS_SCRIPT),
        key: cosigners(hex(GENESIS_KEYS[1]), hex(GENESIS_KEYS[0])),
      }),
    );

    expect(result).toMatchObject({ verified: true, derivedAddress: GENESIS_ADDRESS });
  });

  it("keeps the record's order when the script doesn't sort its keys", async () => {
    const unsorted = "bc1qj9k0f8h2kt8cwucnnzpy0fan2mcqzehfrux893k8jv5y8sy86mpqg0mxwk";
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2wsh(
          unsorted,
          "5221033614b02e8e3aeeed9e14ac67839f85d54b694eafd91ca07f1afeb06510832ec121027b497b1d82986ebe11bca71108ca43446c00edb069cc839638a0b7652913090652ae",
        ),
        key: cosigners(hex(GENESIS_KEYS[1]), hex(GENESIS_KEYS[0])),
      }),
    );

    expect(result).toMatchObject({ verified: true, derivedAddress: unsorted });
  });

  it.each([
    {
      name: "without the witness script",
      chain: "bitcoin",
      address: p2wsh(GENESIS_ADDRESS),
      error: "Cosigner keys need the witness script the address hashes",
    },
    {
      name: "on Litecoin",
      chain: "litecoin",
      address: p2wsh(
        "ltc1qfkhx02v89u2qyyyljeczw6hu9sr437y44t7ae5yf09thrdukfqesskx65h",
        GENESIS_SCRIPT,
      ),
      error: "Cannot derive a p2wsh address on litecoin",
    },
  ] as const)("skips cosigners $name", async ({ chain, address, error }) => {
    const key = cosigners(hex(GENESIS_KEYS[0]), hex(GENESIS_KEYS[1]));
    expect(await verify(puzzle({ ...synthetic, chain, address, key }))).toMatchObject({
      verified: false,
      unavailable: true,
      error,
    });
  });

  it("lands where the standard path does at 2048 rounds, on a French phrase too", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: "1NqPwPp7hEXZ3Atj77Ue11xAEMmXqAXwrQ",
        key: seed(
          "banquier usure mensonge peuple combat espoir union citoyen conduire triomphe horizon jaune",
          "m/44'/0'/0'/0/0",
        )
          .language("french")
          .rounds(2048),
      }),
    );

    expect(result).toMatchObject({ verified: true });
  });

  it("refuses a word off the list at any rounds, with keys' own message", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("1EHiMwCPzcvMdeGowsowVF2X2PgLo67Qj7"),
        key: seed(
          "since desk thrive carbon zone prison leaf depart hobby practice ivory nope",
          "m/44'/0'/0'/0/0",
        ).rounds(181_505),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      error: "Invalid BIP39 mnemonic: word 12 is not in the English list",
    });
  });

  it("reruns an entropy recipe at the record's rounds", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: "bc1q9svch6mtjq22qlzk4famj2hgw9rnsmwft2mkt5",
        key: derivation(GENESIS_PATH)
          .entropy("c020f55f60b8193bd5cac836769dbf76", undefined, { Known: "Satoshi Nakamoto" })
          .rounds(181_505),
      }),
    );

    expect(result.recipe).toMatchObject({ recipe: "bip39-entropy", verified: true });
  });

  it("reads each cosigner's own WIF for the format of its hex key", async () => {
    const mixed = "bc1q0surc6w5gen6236up5x3ecuyrt5tply8xnakdxaall6tvpjqk78skfrz4p";
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2wsh(
          mixed,
          "5221033614b02e8e3aeeed9e14ac67839f85d54b694eafd91ca07f1afeb06510832ec141047b497b1d82986ebe11bca71108ca43446c00edb069cc839638a0b7652913090639ccc0414b71b6f2784e600f5b05747d93a311a578fc71bd4a141e981e13830052ae",
        ),
        key: cosigners(
          hex(GENESIS_KEYS[0]).wif("5JYvaz62oUm84MkC7eUEJxHCuF5TfKcNF9bRR6wLDxtBpWvdoDk"),
          hex(GENESIS_KEYS[1]),
        ),
      }),
    );

    expect(result).toMatchObject({ verified: true, derivedAddress: mixed });
  });

  it("counts no key until every cosigner has one", async () => {
    const half = puzzle({
      ...synthetic,
      chain: "bitcoin",
      address: p2wsh(GENESIS_ADDRESS, GENESIS_SCRIPT),
      key: cosigners(hex(GENESIS_KEYS[0]), derivation(GENESIS_PATH)),
    });

    expect(half.hasPrivateKey()).toBe(false);
    expect(await verify(half)).toMatchObject({
      verified: false,
      unavailable: true,
      error: "Puzzle has no private key",
    });
  });

  it("refuses a keyfile as a cosigner", async () => {
    const sealed = weave.require(1).keyData()?.keyfile;
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2wsh(GENESIS_ADDRESS, GENESIS_SCRIPT),
        key: cosigners(
          hex(GENESIS_KEYS[0]),
          keyfile(sealed?.encrypted ?? "", { passphrase: sealed?.passphrase ?? "" }),
        ),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      error: "Each cosigner needs a key of its own, not a keyfile or another script",
    });
  });

  it.each([
    p2sh("3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy", "b472a266d0bd89c13706a4132ccfb16f7c3b9fcb"),
    standard("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
    p2wsh("bc1qfkhx02v89u2qyyyljeczw6hu9sr437y44t7ae5yf09thrdukfqesnjg2wj"),
  ])("marks unsupported $kind derivation as unavailable", async (address) => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address,
        key: hex("0000000000000000000000000000000000000000000000000000000000000001"),
      }),
    );

    expect(result).toEqual({
      id: "test/synthetic",
      verified: false,
      privateKey: null,
      expectedAddress: address.value,
      derivedAddress: null,
      unavailable: true,
      error: `Cannot derive a ${address.kind} address from a private key alone`,
    });
  });

  it("keeps invalid private keys as failures", async () => {
    const result = await verify(
      puzzle({
        ...synthetic,
        chain: "bitcoin",
        address: p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH"),
        key: hex("0000000000000000000000000000000000000000000000000000000000000000"),
      }),
    );

    expect(result).toMatchObject({
      verified: false,
      unavailable: false,
      derivedAddress: null,
      privateKey: null,
    });
  });

  it("marks a derivation mismatch as a real failure", async () => {
    class MismatchPuzzle extends BitcoinPuzzle {
      override id(): string {
        return "test/mismatch";
      }

      override address(): Address {
        return p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH");
      }

      override sourceUrl(): string {
        return "https://example.com";
      }

      override startedAt(): string {
        return "2020-01-01 00:00:00";
      }

      override key(): Key {
        return hex("0000000000000000000000000000000000000000000000000000000000000002");
      }
    }

    const result = await verify(new MismatchPuzzle());

    expect(result).toMatchObject({ verified: false, unavailable: false });
    expect(result.error).toContain("Verification mismatch");
  });
});

describe("recipe verification", () => {
  /** Quizchain block 74's published WIF, the MD5 entropy it came from, and its address. */
  const block74 = {
    wif: "L1myU8V1SzKbAvW51KcEaA6EvfpmffqNuTgMdmY45XpH99VyYMAm",
    entropy: "0a7c902815f9dc9d26057280592b2553",
    address: "1HbUcHKfpkUSssNtcfS3vKzdTMue3EByMQ",
  } as const;

  it("rebuilds an entropy key at the first receive address when the record holds no path", async () => {
    const result = await quizchain.verify(74);

    expect(result.verified).toBe(true);
    expect(result.recipe).toEqual({
      recipe: "bip39-entropy",
      path: "m/44'/0'/0'/0/0",
      verified: true,
      unavailable: false,
      privateKey: result.privateKey,
      derivedAddress: block74.address,
      error: null,
    });
  });

  it("verifies a puzzle through its recipe when no source printed the key", async () => {
    const result = await bitimage.verify("kitten");

    expect(result).toMatchObject({ verified: false, unavailable: true });
    expect(result.recipe).toMatchObject({
      recipe: "bip39-entropy",
      path: "m/84'/0'/0'/0/0",
      verified: true,
      derivedAddress: "bc1q57euh23y3qs2f9d5mtwpax5lqecfvrdkqce82a",
    });
  });

  it("marks an entropy seed with an unknown passphrase as unavailable", async () => {
    const result = await bitimage.verify("kitten-passphrase");

    expect(result.recipe).toMatchObject({ verified: false, unavailable: true });
    expect(result.recipe?.error).toContain("unknown passphrase");
  });

  it("reads WarpWallet off the collection's technique and leaves its scrypt to the data gate", async () => {
    const result = await warp.verify("challenge-1");

    expect(result.verified).toBe(true);
    expect(result.recipe).toMatchObject({
      recipe: "warpwallet",
      verified: false,
      unavailable: true,
    });
    expect(result.recipe?.error).toContain("256 MiB");
  });

  it("rebuilds an entropy key in the uncompressed form its WIF declares", async () => {
    const record = puzzle({
      ...synthetic,
      chain: "bitcoin",
      address: "1NoeGYFocYg2o7Tq5KKdjPwi9iUYB382G",
      key: wif("5JrAAmk3paNtF2ha5c2e4SAoChy8rYTNGxtWbcTyS3T7qAW6yaf").entropy(block74.entropy),
    });

    const result = await verify(record);

    expect(result.verified).toBe(true);
    expect(result.recipe).toMatchObject({
      verified: true,
      derivedAddress: "1NoeGYFocYg2o7Tq5KKdjPwi9iUYB382G",
    });
  });

  it("fails the recipe, not the key, when the entropy was copied wrong", async () => {
    const record = puzzle({
      ...synthetic,
      chain: "bitcoin",
      address: block74.address,
      key: wif(block74.wif).entropy(`${block74.entropy.slice(0, -1)}4`),
    });

    const result = await verify(record);

    expect(result.verified).toBe(true);
    expect(result.recipe).toMatchObject({
      recipe: "bip39-entropy",
      verified: false,
      unavailable: false,
      privateKey: null,
    });
    expect(result.recipe?.error).toContain("Verification mismatch");
  });

  it("fails a brainwallet whose passphrase misses the address", async () => {
    const record = puzzle({
      ...synthetic,
      chain: "bitcoin",
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      key: hex("0000000000000000000000000000000000000000000000000000000000000002").passphrase(
        "satoshi",
      ),
      techniques: [technique("sha256-brainwallet", "https://example.com")],
    });

    const result = await verify(record);

    expect(result).toMatchObject({ verified: false, unavailable: false });
    expect(result.recipe).toMatchObject({
      recipe: "sha256-brainwallet",
      verified: false,
      unavailable: false,
    });
    expect(result.recipe?.error).toContain("Verification mismatch");
  });

  it("holds a passphrase without a brainwallet technique to no recipe", async () => {
    const record = puzzle({
      ...synthetic,
      chain: "bitcoin",
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      key: hex("0000000000000000000000000000000000000000000000000000000000000001").passphrase(
        "satoshi",
      ),
    });

    const result = await verify(record);

    expect(result.verified).toBe(true);
    expect(result).not.toHaveProperty("recipe");
  });
});

describe("verifyTool over filters", () => {
  /* Registering a fixture mutates the registry, so it runs on a fresh module graph. */
  afterAll(() => {
    vi.resetModules();
  });

  it("replays a whole technique in one call, misses first and the rest folded", async () => {
    const { details } = await listTool({ technique: "md5-to-bip39-entropy", limit: 500 });
    const result = await verifyTool({ technique: "md5-to-bip39-entropy" });
    const [counts, ...rest] = result.content[0]?.text.split("\n") ?? [];
    const matched = details["matched"] as number;

    expect(counts).toBe(
      `${matched} puzzles: ${matched} verified, 0 not verified, 0 unverifiable; ${matched} recipes: ${matched} derive their address, 0 miss, 0 can't run`,
    );
    expect(rest).toEqual([`Verified: ${(details["ids"] as string[]).join(", ")}`]);
    expect(result.details).toMatchObject({ matched, misses: 0 });
  });

  it("prints a miss in full and folds the unverifiable by reason", async () => {
    vi.resetModules();
    const lib: typeof Library = await import("../../src/index.ts");
    const tools: typeof Tools = await import("../../src/tool-operations.ts");
    const wif = "L1myU8V1SzKbAvW51KcEaA6EvfpmffqNuTgMdmY45XpH99VyYMAm";
    const address = "1HbUcHKfpkUSssNtcfS3vKzdTMue3EByMQ";
    const base = {
      chain: "bitcoin",
      address,
      sourceUrl: "https://example.com",
      startedAt: "2020-01-01 00:00:00",
    } as const;
    lib.registerCollection(
      new lib.NamedCollection("fixture", lib.party("Fixture"), {
        puzzles: [
          lib.puzzle({ ...base, id: "fixture/good", key: lib.wif(wif) }),
          lib.puzzle({ ...base, id: "fixture/open" }),
          lib.puzzle({
            ...base,
            id: "fixture/typo",
            key: lib.wif(wif).entropy("0a7c902815f9dc9d26057280592b2554"),
          }),
          lib.puzzle({ ...base, id: "fixture/shut" }),
        ],
      }),
    );

    const result = await tools.verifyTool({ collection: "fixture" });
    const lines = result.content[0]?.text.split("\n") ?? [];

    expect(lines[0]).toBe(
      "4 puzzles: 2 verified, 0 not verified, 2 unverifiable; 1 recipe: 0 derive their address, 1 miss, 0 can't run",
    );
    expect(lines[1]).toBe(`fixture/typo: verified, derives ${address}`);
    expect(lines[2]).toMatch(
      /^Recipe bip39-entropy at m\/44'\/0'\/0'\/0\/0: misses, a data bug in the record \(Verification mismatch/u,
    );
    expect(lines.slice(3)).toEqual([
      "Unverifiable (Puzzle has no private key): fixture/open, fixture/shut",
      "Verified: fixture/good",
    ]);
    expect(result.details).toMatchObject({ matched: 4, misses: 1 });
  });

  it("answers an id the way it always has, as a string or in an object", async () => {
    const plain = await verifyTool("quizchain/74");

    expect(await verifyTool({ id: "quizchain/74" })).toEqual(plain);
    expect(plain.content[0]?.text).toBe(
      "quizchain/74: verified, derives 1HbUcHKfpkUSssNtcfS3vKzdTMue3EByMQ\nRecipe bip39-entropy at m/44'/0'/0'/0/0: derives 1HbUcHKfpkUSssNtcfS3vKzdTMue3EByMQ",
    );
  });

  it("refuses an id with filters, neither, filters that match nothing and a flag in text", async () => {
    const refusals = [
      verifyTool({ id: "bits/1", collection: "bits" }),
      verifyTool({}),
      verifyTool({ id: "bits/1", withPubkey: false }),
      verifyTool({ collection: "bits", chain: "ethereum" }),
      verifyTool({ withPubkey: "true" as unknown as boolean }),
    ];

    for (const refusal of refusals) {
      await expect(refusal).rejects.toBeInstanceOf(InvalidArgumentError);
    }
    await expect(refusals[3]).rejects.toThrow("no puzzle matches them, so nothing was verified");
  });
});
