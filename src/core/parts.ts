import type { BIP39Language } from "@agntn/keys/bip39";
import { base58, bech32 } from "@scure/base";
import type { Chain } from "./chains.ts";
import type { Technique } from "./technique.ts";

/** Address encodings used by puzzle targets. */
export const AddressKind = {
  P2PKH: "p2pkh",
  P2SH: "p2sh",
  P2WPKH: "p2wpkh",
  P2WSH: "p2wsh",
  Standard: "standard",
} as const;

/** An address encoding. */
export type AddressKind = (typeof AddressKind)[keyof typeof AddressKind];

/** A P2SH redeem script and its HASH160. */
export interface RedeemScript {
  readonly hash: string;
  readonly script: string;
}

/** A puzzle target address. */
export interface Address {
  readonly hash160?: string;
  readonly kind: AddressKind;
  readonly redeem_script?: RedeemScript;
  readonly value: string;
  /** A P2WSH witness script in hex, as the spend that revealed it carries it. */
  readonly witness_script?: string;
}

/** Public key serializations. */
export const PubkeyFormat = {
  Compressed: "compressed",
  Uncompressed: "uncompressed",
} as const;

/** A public key serialization. */
export type PubkeyFormat = (typeof PubkeyFormat)[keyof typeof PubkeyFormat];

/** A public key exposed by a puzzle address. */
export interface Pubkey {
  readonly format: PubkeyFormat;
  readonly value: string;
}

/** Transaction roles recorded for a puzzle address. */
export const TransactionType = {
  Claim: "claim",
  Decrease: "decrease",
  Funding: "funding",
  Increase: "increase",
  PubkeyReveal: "pubkey_reveal",
  Sweep: "sweep",
  Transfer: "transfer",
} as const;

/** A transaction role. */
export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType];

/** A recorded on-chain transaction. */
export interface Transaction {
  readonly amount: number;
  readonly date: string;
  readonly tx_type: TransactionType;
  readonly txid: string;
}

/** A public profile link. */
export interface Profile {
  readonly name: string;
  readonly url: string;
}

/** What a party is: one person, or a company or team publishing under its name. */
export const PartyKind = {
  Organization: "organization",
  Person: "person",
} as const;

/** A party's kind. */
export type PartyKind = (typeof PartyKind)[keyof typeof PartyKind];

/** One thing a public source states about a party, with where it was published. */
export interface Fact {
  readonly date?: string;
  readonly source: string;
  readonly text: string;
}

/**
 * A puzzle author or solver. An author or a solver with a `key` has a page of its own, and a solver
 * credited on several puzzles carries the same key on each, so the registry joins the records.
 */
export interface Party {
  readonly about?: string;
  readonly addresses?: readonly string[];
  readonly aliases?: readonly string[];
  readonly facts?: readonly Fact[];
  readonly key?: string;
  readonly kind?: PartyKind;
  readonly name?: string;
  readonly profiles?: readonly Profile[];
}

/** Everything a party record takes beside its display name. */
export interface PartyOptions {
  readonly about?: string;
  readonly addresses?: readonly string[];
  readonly aliases?: readonly string[];
  readonly facts?: readonly Fact[];
  readonly key?: string;
  readonly kind?: PartyKind;
  readonly profiles?: readonly Profile[];
}

/** A shipped file's SHA-256 and size, and the author's URL and capture that served those bytes. */
export interface Digest {
  readonly archive?: string;
  readonly bytes: number;
  readonly file: string;
  readonly sha256: string;
  readonly url?: string;
}

/** Files shipped with a puzzle. */
export interface Assets {
  readonly digests?: readonly Digest[];
  readonly hints?: readonly string[];
  readonly puzzle?: string;
  readonly solution?: string;
  readonly source_url?: string;
}

/** One thing the author published for a stage: where it lives, and the repository's copy. */
export interface Artifact {
  readonly file?: string;
  readonly name: string;
  readonly url: string;
}

/** One stage of a puzzle that runs in several: what it is, and what its author published for it. */
export interface Stage {
  readonly about: string;
  readonly answer?: Answer;
  readonly artifacts: readonly Artifact[];
  readonly name: string;
  readonly techniques?: readonly TechniqueTag[];
}

/** A technique from the vocabulary and the page that says it was used. */
export interface TechniqueTag {
  readonly name: Technique;
  readonly source: string;
}

/** Who gave a hint: the puzzle's author, or someone else. */
export const HintKind = {
  Community: "community",
  Official: "official",
} as const;

/** A hint's origin. */
export type HintKind = (typeof HintKind)[keyof typeof HintKind];

/** An archive capture or another publication of the same hint by its author. */
export interface Confirmation {
  readonly description?: string;
  readonly url: string;
}

/** A published answer to one hint, not a verified solution of the puzzle. */
export interface Answer {
  readonly text: string;
  readonly source: string;
  readonly date?: string;
}

/** Optional hint metadata; an answer has its own source and publication date. */
export interface HintOptions {
  readonly confirmation?: Confirmation;
  readonly date?: string;
  readonly answer?: Answer;
}

/**
 * A hint with its publication source and optional corroborating link, not a verdict on its truth.
 */
export interface Hint {
  readonly answer?: Answer;
  readonly confirmation?: Confirmation;
  readonly date?: string;
  readonly kind: HintKind;
  readonly source: string;
  readonly text: string;
}

/** Where external entropy came from. */
export interface EntropySource {
  readonly description?: string;
  readonly url?: string;
}

/** A known or required-but-unknown BIP39 passphrase. */
export type Passphrase = "Required" | { readonly Known: string };

/** External entropy used to derive a seed. */
export interface Entropy {
  readonly hash: string;
  readonly passphrase?: Passphrase;
  readonly source?: EntropySource;
}

/** Seed material and its derivation path, BIP39 unless `scheme` names another. */
export interface Seed {
  readonly entropy?: Entropy;
  /** The BIP39 word list the phrase comes from, when it isn't English. */
  readonly language?: BIP39Language;
  /** The passphrase published with the phrase, BIP39's or Electrum's seed extension. */
  readonly passphrase?: string;
  readonly path?: string;
  readonly phrase?: string;
  /** PBKDF2 rounds of the BIP39 seed, set only when the author moved them off 2048. */
  readonly rounds?: number;
  /** An Electrum seed, whose words BIP39 would turn into a different wallet. */
  readonly scheme?: "electrum";
  readonly xpub?: string;
}

/** Wallet Import Format material. */
export interface Wif {
  readonly decrypted?: string;
  readonly encrypted?: string;
  readonly passphrase?: string;
  readonly salt?: string;
}

/**
 * A wallet file sealed the Puzzle Weave way: CryptoJS AES under the answer. An Arweave JWK on
 * Arweave, a version 3 keystore under the same answer on Ethereum.
 */
export interface Keyfile {
  /** The page's `var msg`, base64 starting `U2FsdGVkX1`. */
  readonly encrypted: string;
  /** The answer exactly as the page hashes it, once a source prints it. */
  readonly passphrase?: string;
}

/** One published secret sharing share. */
export interface Share {
  readonly data: string;
  readonly index: number;
}

/** Secret-sharing scheme metadata. */
export interface Shares {
  readonly shares: readonly Share[];
  readonly threshold: number;
  readonly total: number;
}

/** Serialized private key material. */
export interface KeyData {
  readonly bits?: number;
  /** One key per cosigner of a multisig witness script, each a record of its own. */
  readonly cosigners?: readonly KeyData[];
  /** No source printed the secret; the record rebuilt it from a published recipe. */
  readonly derived?: true;
  /** The secret was worked out again from the puzzle itself after someone else had claimed it. */
  readonly reproduced?: true;
  readonly hex?: string;
  readonly keyfile?: Keyfile;
  readonly mini?: string;
  readonly seed?: Seed;
  readonly shares?: Shares;
  readonly wif?: Wif;
}

/** The one private key representation a key record exposes, in precedence order. */
export type Secret =
  | { readonly kind: "hex"; readonly hex: string }
  | { readonly kind: "wif"; readonly wif: string }
  | { readonly kind: "encrypted"; readonly encrypted: string }
  | {
      readonly kind: "seed";
      readonly phrase: string;
      readonly path?: string | undefined;
      readonly passphrase?: Passphrase | undefined;
      readonly language?: BIP39Language | undefined;
      readonly rounds?: number | undefined;
      readonly scheme?: "electrum" | undefined;
    }
  | { readonly kind: "mini"; readonly mini: string }
  | {
      readonly kind: "keyfile";
      readonly encrypted: string;
      readonly passphrase?: string | undefined;
    }
  | { readonly kind: "cosigners"; readonly cosigners: readonly Secret[] };

/**
 * The private key representation a key record exposes. `hasPrivateKey()` and verification read the
 * same answer, so a path or an xpub alone counts as no key for both.
 *
 * @param {KeyData | undefined} key - Serialized key material.
 * @returns {Secret | undefined} The secret, or `undefined` when the record has none.
 */
export function secretOf(key: KeyData | undefined): Secret | undefined {
  if (key === undefined) {
    return undefined;
  }
  return (
    hexSecret(key) ??
    wifSecret(key) ??
    seedSecret(key) ??
    miniSecret(key) ??
    keyfileSecret(key) ??
    cosignersSecret(key)
  );
}

/**
 * Whether a secret signs as recorded, with no passphrase still missing.
 *
 * @param {Secret | undefined} secret - The secret a key record exposes.
 * @returns {boolean} Whether no unpublished passphrase locks it.
 */
export function usableSecret(secret: Secret | undefined): boolean {
  switch (secret?.kind) {
    case undefined:
    case "encrypted":
      return false;
    case "keyfile":
      return secret.passphrase !== undefined;
    case "seed":
      return secret.passphrase !== "Required";
    case "cosigners":
      return secret.cosigners.every(usableSecret);
    default:
      return true;
  }
}

function hexSecret(key: KeyData): Secret | undefined {
  return key.hex === undefined ? undefined : { kind: "hex", hex: key.hex };
}

function wifSecret(key: KeyData): Secret | undefined {
  if (key.wif?.decrypted !== undefined) {
    return { kind: "wif", wif: key.wif.decrypted };
  }
  if (key.wif?.encrypted !== undefined) {
    return { kind: "encrypted", encrypted: key.wif.encrypted };
  }
  return undefined;
}

function seedSecret(key: KeyData): Secret | undefined {
  if (key.seed?.phrase === undefined) {
    return undefined;
  }
  return {
    kind: "seed",
    phrase: key.seed.phrase,
    path: key.seed.path,
    passphrase: seedPassphrase(key.seed),
    language: key.seed.language,
    rounds: key.seed.rounds,
    scheme: key.seed.scheme,
  };
}

/**
 * The passphrase a seed derives under: its own, else its entropy's, which only a BIP39 seed takes.
 *
 * @param {Seed} seed - The seed record.
 * @returns {Passphrase | undefined} The passphrase, or `undefined` when the seed has none.
 */
export function seedPassphrase(seed: Seed): Passphrase | undefined {
  if (seed.passphrase !== undefined) {
    return { Known: seed.passphrase };
  }
  return seed.scheme === "electrum" ? undefined : seed.entropy?.passphrase;
}

function miniSecret(key: KeyData): Secret | undefined {
  return key.mini === undefined ? undefined : { kind: "mini", mini: key.mini };
}

function keyfileSecret(key: KeyData): Secret | undefined {
  return key.keyfile === undefined ? undefined : { kind: "keyfile", ...key.keyfile };
}

/**
 * Every cosigner's secret, or none while one is missing. Half a multisig spends nothing.
 *
 * @param {KeyData} key - Serialized key material.
 * @returns {Secret | undefined} Every cosigner's secret in record order, or `undefined`.
 */
function cosignersSecret(key: KeyData): Secret | undefined {
  const secrets = (key.cosigners ?? []).map((cosigner) => secretOf(cosigner));
  const known = secrets.filter((secret) => secret !== undefined);
  return known.length === 0 || known.length < secrets.length
    ? undefined
    : { kind: "cosigners", cosigners: known };
}

/**
 * Drops the keys whose value is `undefined`, so a record never carries a key it has no value for
 * and nothing serializes as null.
 *
 * @param {Readonly<Record<string, unknown>>} value - Record whose `undefined` entries are dropped.
 * @returns {T} The same record without its `undefined` entries.
 */
export function defined<T>(value: Readonly<Record<string, unknown>>): T {
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)) as T;
}

/**
 * Freezes a record and everything nested in it, so the data a factory took stays as written. A
 * frozen object refuses a new value in strict mode, and every module here is strict. The walk
 * goes on below an object that is frozen already, because a shallow `Object.freeze` by the caller
 * leaves the parts under it open, and it visits each object once, so a shared or circular part
 * ends it.
 *
 * @param {T} value - Record, array or primitive to freeze.
 * @returns {T} The same value, frozen through.
 */
export function frozen<T>(value: T): T {
  const seen = new WeakSet<object>();
  const walk = (item: unknown): void => {
    if (typeof item !== "object" || item === null || seen.has(item)) {
      return;
    }
    seen.add(item);
    Object.freeze(item);
    for (const nested of Object.values(item)) {
      walk(nested);
    }
  };
  walk(value);
  return value;
}

function address(kind: AddressKind, value: string, hash160?: string): Address {
  return defined({ value, kind, hash160 });
}

/** Kinds behind the version byte of a base58 address, on chains that spend one byte on it. */
const BASE58_KINDS: Readonly<Partial<Record<Chain, Readonly<Record<number, AddressKind>>>>> = {
  bitcoin: { 0x00: AddressKind.P2PKH, 0x05: AddressKind.P2SH },
  bitcoincash: { 0x00: AddressKind.P2PKH, 0x05: AddressKind.P2SH },
  dogecoin: { 0x1e: AddressKind.P2PKH, 0x16: AddressKind.P2SH },
  ecash: { 0x00: AddressKind.P2PKH, 0x05: AddressKind.P2SH },
  litecoin: { 0x30: AddressKind.P2PKH, 0x32: AddressKind.P2SH, 0x05: AddressKind.P2SH },
  pepecoin: { 0x38: AddressKind.P2PKH, 0x16: AddressKind.P2SH },
};

/** Human-readable parts of the segwit addresses, per chain. */
const SEGWIT_PREFIXES: Readonly<Partial<Record<Chain, string>>> = {
  bitcoin: "bc",
  litecoin: "ltc",
};

/** Decred keys its kinds by the two leading characters, and its hash is not a HASH160. */
const DECRED_KINDS: Readonly<Record<string, AddressKind>> = {
  Dc: AddressKind.P2SH,
  Ds: AddressKind.P2PKH,
};

/** Chains whose addresses carry no Bitcoin script kind. */
const STANDARD_CHAINS: ReadonlySet<Chain> = new Set(["arweave", "base", "ethereum", "monero"]);

function segwitAddress(value: string): Address | undefined {
  const { words } = bech32.decode(value as `${string}1${string}`);
  const program = bech32.fromWords(words.slice(1));
  if (words[0] !== 0) {
    return undefined;
  }
  if (program.length === 20) {
    return address(AddressKind.P2WPKH, value, program.toHex());
  }
  return program.length === 32 ? address(AddressKind.P2WSH, value) : undefined;
}

function base58Address(chain: Chain, value: string): Address | undefined {
  const kinds = BASE58_KINDS[chain];
  if (kinds === undefined) {
    return undefined;
  }
  const payload = base58.decode(value);
  const kind = kinds[payload[0] ?? -1];
  if (kind === undefined || payload.length !== 25) {
    return undefined;
  }
  return defined({ value, kind, hash160: payload.subarray(1, 21).toHex() });
}

/**
 * Reads an encoded address on a chain into its kind and, where the encoding has one, its HASH160.
 *
 * @param {Chain} chain - Chain the address lives on.
 * @param {string} value - Encoded address.
 * @returns {Address} The address record.
 * @throws {TypeError} When the address has no kind this dataset records on that chain.
 */
export function addressOn(chain: Chain, value: string): Address {
  if (STANDARD_CHAINS.has(chain)) {
    return standard(value);
  }
  const decred = chain === "decred" ? DECRED_KINDS[value.slice(0, 2)] : undefined;
  if (decred !== undefined) {
    return address(decred, value);
  }
  const prefix = SEGWIT_PREFIXES[chain];
  let read: Address | undefined;
  try {
    read =
      prefix !== undefined && value.toLowerCase().startsWith(`${prefix}1`)
        ? segwitAddress(value)
        : base58Address(chain, value);
  } catch {
    read = undefined;
  }
  if (read === undefined) {
    throw new TypeError(`${value} is not a ${chain} address kind a record can hold`);
  }
  return read;
}

/**
 * Builds a legacy pay-to-public key-hash address.
 *
 * @param {string} value - Encoded address.
 * @param {string} [hash160] - HASH160 of the public key, in hex.
 * @returns {Address} The legacy pay-to-public key-hash address.
 */
export function p2pkh(value: string, hash160?: string): Address {
  return address(AddressKind.P2PKH, value, hash160);
}

/**
 * Builds a pay-to-witness-public key-hash address.
 *
 * @param {string} value - Encoded address.
 * @param {string} [hash160] - HASH160 of the public key, in hex.
 * @returns {Address} The pay-to-witness-public key-hash address.
 */
export function p2wpkh(value: string, hash160?: string): Address {
  return address(AddressKind.P2WPKH, value, hash160);
}

/**
 * Records a P2WSH address, with its witness script once a spend has shown it.
 *
 * @param {string} value - Encoded address.
 * @param {string} [witnessScript] - Witness script in hex, from the spend that revealed it.
 * @returns {Address} The P2WSH address record.
 */
export function p2wsh(value: string, witnessScript?: string): Address {
  return defined({ value, kind: AddressKind.P2WSH, witness_script: witnessScript });
}

/**
 * Builds a pay-to-script-hash address with its redeem script.
 *
 * @param {string} value - Encoded address.
 * @param {string} hash160 - HASH160 of the redeem script, in hex.
 * @param {RedeemScript} [redeemScript] - Redeem script, when the puzzle publishes it.
 * @returns {Address} The pay-to-script-hash address.
 */
export function p2sh(value: string, hash160: string, redeemScript?: RedeemScript): Address {
  return defined({ value, kind: AddressKind.P2SH, hash160, redeem_script: redeemScript });
}

/**
 * Builds an address for chains without Bitcoin script kinds.
 *
 * @param {string} value - Encoded address.
 * @param {string} [hash160] - HASH160 of the public key, in hex.
 * @returns {Address} The address record.
 */
export function standard(value: string, hash160?: string): Address {
  return address(AddressKind.Standard, value, hash160);
}

/**
 * Builds a redeem script record.
 *
 * @param {string} hash - HASH160 of the script, in hex.
 * @param {string} script - Redeem script in hex.
 * @returns {RedeemScript} The redeem script record.
 */
export function redeemScript(hash: string, script: string): RedeemScript {
  return { hash, script };
}

/**
 * Marks a public key as compressed.
 *
 * @param {string} value - Public key in hex.
 * @returns {Pubkey} The public key.
 */
export function compressed(value: string): Pubkey {
  return { value, format: PubkeyFormat.Compressed };
}

/**
 * Marks a public key as uncompressed.
 *
 * @param {string} value - Public key in hex.
 * @returns {Pubkey} The public key.
 */
export function uncompressed(value: string): Pubkey {
  return { value, format: PubkeyFormat.Uncompressed };
}

/**
 * Private key material assembled through chained calls. Each call returns a new builder and every
 * record is frozen, so what a puzzle hands back through `key()` and `keyData()` stays as written.
 */
export class Key {
  readonly #data: KeyData;

  /** Starts an empty key record, or freezes the one it is given. */
  constructor(data: KeyData = {}) {
    this.#data = frozen(data);
  }

  #with(patch: KeyData): Key {
    return new Key({ ...this.#data, ...patch });
  }

  /**
   * Records the raw private key in hex, with an optional bit length.
   *
   * @param {string} value - Private key in hex.
   * @param {number} [bits] - Search space width in bits.
   * @returns {Key} A new builder with the value recorded.
   */
  hex(value: string, bits?: number): Key {
    return this.#with(defined({ hex: value, bits }));
  }

  /**
   * Records the search space width in bits.
   *
   * @param {number} value - Search space width in bits.
   * @returns {Key} A new builder with the value recorded.
   */
  bits(value: number): Key {
    return this.#with({ bits: value });
  }

  /**
   * Records a decrypted Wallet Import Format key.
   *
   * @param {string} decrypted - Decrypted Wallet Import Format key.
   * @returns {Key} A new builder with the value recorded.
   */
  wif(decrypted: string): Key {
    return this.#with({ wif: { ...this.#data.wif, decrypted } });
  }

  /**
   * Records an encrypted BIP38 payload and, when known, its passphrase.
   *
   * @param {string} payload - Encrypted BIP38 payload.
   * @param {Readonly<{ passphrase?: string; salt?: string }>} [options] - Passphrase and salt, when known.
   * @returns {Key} A new builder with the value recorded.
   */
  encrypted(payload: string, options: Readonly<{ passphrase?: string; salt?: string }> = {}): Key {
    return this.#with({ wif: defined({ ...this.#data.wif, encrypted: payload, ...options }) });
  }

  /**
   * Records the passphrase that produced the key.
   *
   * @param {string} value - Passphrase in clear text.
   * @returns {Key} A new builder with the value recorded.
   */
  passphrase(value: string): Key {
    return this.#with({ wif: { ...this.#data.wif, passphrase: value } });
  }

  /**
   * Records the salt the key derivation used, for example a WarpWallet email.
   *
   * @param {string} value - Salt string.
   * @returns {Key} A new builder with the value recorded.
   */
  salt(value: string): Key {
    return this.#with({ wif: { ...this.#data.wif, salt: value } });
  }

  /**
   * Records a seed phrase, its path and its passphrase, BIP39 unless `.electrum()` follows.
   *
   * @param {string} phrase - Mnemonic phrase as published.
   * @param {string} [path] - BIP32 derivation path.
   * @param {string} [passphrase] - BIP39 passphrase or Electrum seed extension, when published.
   * @returns {Key} A new builder with the value recorded.
   */
  seed(phrase: string, path?: string, passphrase?: string): Key {
    return this.#with({ seed: defined({ ...this.#data.seed, phrase, path, passphrase }) });
  }

  /**
   * Records the BIP39 word list a phrase comes from, for a phrase that isn't English.
   *
   * @param {BIP39Language} value - Word list name, such as `french`.
   * @returns {Key} A new builder with the value recorded.
   */
  language(value: BIP39Language): Key {
    return this.#with({ seed: { ...this.#data.seed, language: value } });
  }

  /**
   * Records the PBKDF2 rounds of a BIP39 seed that doesn't run the standard 2048.
   *
   * @param {number} value - Rounds the author ran, such as 181505.
   * @returns {Key} A new builder with the value recorded.
   */
  rounds(value: number): Key {
    return this.#with({ seed: { ...this.#data.seed, rounds: value } });
  }

  /**
   * Marks the phrase as an Electrum seed, so verification salts it the way Electrum does.
   *
   * @returns {Key} A new builder with the scheme recorded.
   */
  electrum(): Key {
    return this.#with({ seed: { ...this.#data.seed, scheme: "electrum" } });
  }

  /**
   * Records a derivation path without a known phrase.
   *
   * @param {string} value - BIP32 derivation path.
   * @returns {Key} A new builder with the value recorded.
   */
  path(value: string): Key {
    return this.#with({ seed: { ...this.#data.seed, path: value } });
  }

  /**
   * Records the extended public key of a seed.
   *
   * @param {string} value - Extended public key.
   * @returns {Key} A new builder with the value recorded.
   */
  xpub(value: string): Key {
    return this.#with({ seed: { ...this.#data.seed, xpub: value } });
  }

  /**
   * Records external entropy that seeds the key.
   *
   * @param {string} hash - Hash of the entropy, in hex.
   * @param {EntropySource} [source] - Where the entropy came from.
   * @param {Passphrase} [passphrase] - BIP39 passphrase, known or marked required.
   * @returns {Key} A new builder with the value recorded.
   */
  entropy(hash: string, source?: EntropySource, passphrase?: Passphrase): Key {
    return this.#with({
      seed: { ...this.#data.seed, entropy: defined({ hash, source, passphrase }) },
    });
  }

  /**
   * Marks the secret as derived: no source printed it, and the record rebuilt it from a recipe
   * the author published or confirmed. The recipe itself stays in the entropy source or a hint.
   *
   * @returns {Key} A new builder with the mark recorded.
   */
  derived(): Key {
    return this.#with({ derived: true });
  }

  /**
   * Marks the secret as reproduced: someone else claimed the prize without printing the answer, and
   * the same secret was later worked out from the puzzle alone. It says nothing about who won.
   *
   * @returns {Key} A new builder with the mark recorded.
   */
  reproduced(): Key {
    return this.#with({ reproduced: true });
  }

  /**
   * Records a mini private key.
   *
   * @param {string} value - Mini private key.
   * @returns {Key} A new builder with the value recorded.
   */
  mini(value: string): Key {
    return this.#with({ mini: value });
  }

  /**
   * Records a sealed Puzzle Weave keyfile and, once a source prints it, the answer that opens it.
   *
   * @param {string} encrypted - The page's `var msg`, base64 starting `U2FsdGVkX1`.
   * @param {Readonly<{ passphrase?: string }>} [options] - The answer exactly as the page hashes it.
   * @returns {Key} A new builder with the value recorded.
   */
  keyfile(encrypted: string, options: Readonly<{ passphrase?: string }> = {}): Key {
    return this.#with({ keyfile: defined({ encrypted, ...options }) });
  }

  /**
   * Records a secret sharing scheme and its published shares.
   *
   * @param {number} threshold - Shares needed to recover the key.
   * @param {number} total - Shares issued in total.
   * @param {readonly Share[]} published - Shares the author published.
   * @returns {Key} A new builder with the value recorded.
   */
  shares(threshold: number, total: number, published: readonly Share[]): Key {
    return this.#with({ shares: { threshold, total, shares: published } });
  }

  /**
   * Returns the serializable key record.
   *
   * @returns {KeyData} The serializable key record.
   */
  data(): KeyData {
    return this.#data;
  }
}

/**
 * Starts key material from a raw hex private key.
 *
 * @param {string} value - Private key in hex.
 * @param {number} [bits] - Search space width in bits.
 * @returns {Key} The builder, for chaining.
 */
export function hex(value: string, bits?: number): Key {
  return new Key().hex(value, bits);
}

/**
 * Starts key material from a search space width.
 *
 * @param {number} value - Search space width in bits.
 * @returns {Key} The builder, for chaining.
 */
export function bits(value: number): Key {
  return new Key().bits(value);
}

/**
 * Starts key material from a decrypted Wallet Import Format key.
 *
 * @param {string} decrypted - Decrypted Wallet Import Format key.
 * @returns {Key} The builder, for chaining.
 */
export function wif(decrypted: string): Key {
  return new Key().wif(decrypted);
}

/**
 * Starts key material from an encrypted BIP38 payload.
 *
 * @param {string} payload - Encrypted BIP38 payload.
 * @param {Readonly<{ passphrase?: string; salt?: string }>} [options] - Passphrase and salt, when known.
 * @returns {Key} The builder, for chaining.
 */
export function encryptedWif(
  payload: string,
  options: Readonly<{ passphrase?: string; salt?: string }> = {},
): Key {
  return new Key().encrypted(payload, options);
}

/**
 * Starts key material from a known passphrase, with the key itself still unpublished.
 *
 * @param {string} value - Passphrase in clear text.
 * @returns {Key} The builder, for chaining.
 */
export function passphrase(value: string): Key {
  return new Key().passphrase(value);
}

/**
 * Starts key material from a seed phrase, BIP39 unless `.electrum()` follows.
 *
 * @param {string} phrase - Mnemonic phrase as published.
 * @param {string} [path] - BIP32 derivation path.
 * @param {string} [passphrase] - BIP39 passphrase or Electrum seed extension, when published.
 * @returns {Key} The builder, for chaining.
 */
export function seed(phrase: string, path?: string, passphrase?: string): Key {
  return new Key().seed(phrase, path, passphrase);
}

/**
 * Starts key material from the cosigners of a multisig witness script, one key each.
 *
 * @param {readonly Key[]} keys - Each cosigner's key, in the script's order unless it sorts them.
 * @returns {Key} The builder, for chaining.
 */
export function cosigners(...keys: readonly Key[]): Key {
  return new Key({ cosigners: keys.map((key) => key.data()) });
}

/**
 * Starts key material from a derivation path alone.
 *
 * @param {string} path - BIP32 derivation path.
 * @returns {Key} The builder, for chaining.
 */
export function derivation(path: string): Key {
  return new Key().path(path);
}

/**
 * Starts key material from a mini private key.
 *
 * @param {string} value - Mini private key.
 * @returns {Key} The builder, for chaining.
 */
export function mini(value: string): Key {
  return new Key().mini(value);
}

/**
 * Starts key material from a keyfile sealed on a Puzzle Weave page, Arweave or Ethereum.
 *
 * @param {string} encrypted - The page's `var msg`, base64 starting `U2FsdGVkX1`.
 * @param {Readonly<{ passphrase?: string }>} [options] - The answer exactly as the page hashes it.
 * @returns {Key} The builder, for chaining.
 */
export function keyfile(encrypted: string, options: Readonly<{ passphrase?: string }> = {}): Key {
  return new Key().keyfile(encrypted, options);
}

/**
 * Starts key material from a secret sharing scheme.
 *
 * @param {number} threshold - Shares needed to recover the key.
 * @param {number} total - Shares issued in total.
 * @param {readonly Share[]} published - Shares the author published.
 * @returns {Key} The builder, for chaining.
 */
export function shares(threshold: number, total: number, published: readonly Share[]): Key {
  return new Key().shares(threshold, total, published);
}

/**
 * One published secret sharing share.
 *
 * @param {number} index - Share index.
 * @param {string} data - Share payload as published.
 * @returns {Share} The share.
 */
export function share(index: number, data: string): Share {
  return { index, data };
}

/**
 * Builds an external entropy source.
 *
 * @param {string} url - Link target.
 * @param {string} [description] - Human-readable description.
 * @returns {EntropySource} The external entropy source.
 */
export function source(url: string, description?: string): EntropySource {
  return defined({ url, description });
}

function transaction(tx_type: TransactionType, details: Omit<Transaction, "tx_type">): Transaction {
  return { tx_type, ...details };
}

/**
 * Records the transaction that funded the puzzle address.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The funding transaction.
 */
export function funding(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.Funding, { txid, date, amount });
}

/**
 * Records a top-up of the prize.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The top-up transaction.
 */
export function increase(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.Increase, { txid, date, amount });
}

/**
 * Records a partial withdrawal by the author.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The withdrawal transaction.
 */
export function decrease(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.Decrease, { txid, date, amount });
}

/**
 * Records the transaction that exposed the public key.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The public key reveal transaction.
 */
export function pubkeyReveal(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.PubkeyReveal, { txid, date, amount });
}

/**
 * Records the transaction that collected the prize.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The claim transaction.
 */
export function claim(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.Claim, { txid, date, amount });
}

/**
 * Records a sweep of the address by a third party.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The sweep transaction.
 */
export function sweep(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.Sweep, { txid, date, amount });
}

/**
 * Records a move between two addresses of one prize, which leaves the prize as it was.
 *
 * @param {string} txid - Transaction identifier.
 * @param {string} date - Transaction time as `YYYY-MM-DD HH:MM:SS`.
 * @param {number} amount - Amount moved, in whole native units.
 * @returns {Transaction} The transfer transaction.
 */
export function transfer(txid: string, date: string, amount: number): Transaction {
  return transaction(TransactionType.Transfer, { txid, date, amount });
}

/**
 * Builds a public profile link.
 *
 * @param {string} name - Profile label, such as `website` or `twitter`.
 * @param {string} url - Link target.
 * @returns {Profile} The public profile link.
 */
export function profile(name: string, url: string): Profile {
  return { name, url };
}

/**
 * Records one thing a public source states about a party. It is the source's claim, not a verdict.
 *
 * @param {string} text - The statement, on one line.
 * @param {string} source - Where it was published.
 * @param {Readonly<{ date?: string }>} [options] - The publication date, when known.
 * @returns {Fact} The fact with absent metadata omitted.
 */
export function fact(
  text: string,
  source: string,
  options: Readonly<{ date?: string }> = {},
): Fact {
  return defined({ text, source, date: options.date });
}

/**
 * Builds an author or solver record. An author gets a `key` and a `kind`, and so does a named
 * solver; what research found goes in `facts`, each with the page that states it.
 *
 * @param {string} [name] - Display name, when known.
 * @param {PartyOptions} [options] - Key, kind, aliases, addresses, profile links and sourced facts.
 * @returns {Party} The author or solver record.
 */
export function party(name?: string, options: PartyOptions = {}): Party {
  return defined({
    key: options.key,
    kind: options.kind,
    name,
    aliases: options.aliases,
    about: options.about,
    addresses: options.addresses,
    profiles: options.profiles,
    facts: options.facts,
  });
}

/**
 * The asset record of a puzzle.
 *
 * @param {Readonly<{ digests?: readonly Digest[]; hints?: readonly string[]; puzzle?: string; solution?: string; sourceUrl?: string }>} options - File names under the collection's asset directory, their digests and their source.
 * @returns {Assets} The asset record.
 */
export function assets(
  options: Readonly<{
    digests?: readonly Digest[];
    hints?: readonly string[];
    puzzle?: string;
    solution?: string;
    sourceUrl?: string;
  }>,
): Assets {
  return defined({
    puzzle: options.puzzle,
    solution: options.solution,
    hints: options.hints,
    source_url: options.sourceUrl,
    digests: options.digests,
  });
}

/**
 * Pins the bytes of one file the record ships, a stage artifact's copy included.
 *
 * @param {string} file - The file name under the collection's asset directory.
 * @param {string} sha256 - Its SHA-256 in lowercase hex.
 * @param {Readonly<{ archive?: string; bytes: number; url?: string }>} options - Its size in `bytes`, the author's `url` that served these bytes, and an `archive` capture of them.
 * @returns {Digest} The digest.
 */
export function digest(
  file: string,
  sha256: string,
  options: Readonly<{ archive?: string; bytes: number; url?: string }>,
): Digest {
  return defined({
    file,
    sha256,
    bytes: options.bytes,
    url: options.url,
    archive: options.archive,
  });
}

/**
 * Records one thing the author published for a stage.
 *
 * @param {string} name - What it is, as the stage shows it.
 * @param {string} url - Where the author published it.
 * @param {string} [file] - Its copy under the collection's asset directory, if the repo keeps one.
 * @returns {Artifact} The artifact.
 */
export function artifact(name: string, url: string, file?: string): Artifact {
  return defined({ name, url, file });
}

/**
 * Records one stage of a puzzle, in the order its author runs them.
 *
 * @param {string} name - The stage's name, in the author's words when the author gives one.
 * @param {string} about - What the stage puts in front of you, on one line, without its answer.
 * @param {Readonly<{ artifacts: readonly Artifact[]; solution?: Answer; used?: readonly TechniqueTag[] }>} options - What the author published for it, the published `solution` that gets you past it with its own source, and the techniques the stage was `used` with.
 * @returns {Stage} The stage.
 */
export function stage(
  name: string,
  about: string,
  options: Readonly<{
    artifacts: readonly Artifact[];
    solution?: Answer;
    used?: readonly TechniqueTag[];
  }>,
): Stage {
  const used = options.used ?? [];
  return defined({
    name,
    about,
    artifacts: options.artifacts,
    answer: options.solution,
    techniques: used.length === 0 ? undefined : used,
  });
}

/**
 * Records that a puzzle or a stage was built with a technique.
 *
 * @param {Technique} name - The technique, from the vocabulary.
 * @param {string} source - The author's recipe or a published solution that says so.
 * @returns {TechniqueTag} The tag.
 */
export function technique(name: Technique, source: string): TechniqueTag {
  return { name, source };
}

/**
 * What confirms where a hint came from.
 *
 * @param {string} url - An archive or another page where the author published the same hint.
 * @param {string} [description] - What the link shows.
 * @returns {Confirmation} The confirmation.
 */
export function confirmation(url: string, description?: string): Confirmation {
  return defined({ url, description });
}

/**
 * Records a published answer without changing the original hint.
 *
 * @param {string} text - The published answer, on one line.
 * @param {string} source - Where the answer was published.
 * @param {Readonly<{ date?: string }>} [options] - Its publication date, when known.
 * @returns {Answer} The answer with absent metadata omitted.
 */
export function answer(
  text: string,
  source: string,
  options: Readonly<{ date?: string }> = {},
): Answer {
  return defined({ text, source, date: options.date });
}

function hint(
  kind: HintKind,
  hint: HintOptions & Readonly<{ text: string; source: string }>,
): Hint {
  return defined({
    kind,
    text: hint.text,
    source: hint.source,
    confirmation: hint.confirmation,
    date: hint.date,
    answer: hint.answer,
  });
}

/**
 * Records a hint the puzzle's author published.
 *
 * @param {string} text - The hint as the source states it, on one line.
 * @param {string} source - Where the author published it.
 * @param {HintOptions} [options] - An archive or republication of this hint, its publication date and any separately published answer.
 * @returns {Hint} The hint.
 */
export function official(text: string, source: string, options: HintOptions = {}): Hint {
  return hint(HintKind.Official, { ...options, text, source });
}

/**
 * Records a hint someone other than the author gave, right or not.
 *
 * @param {string} text - The hint as the source states it, on one line.
 * @param {string} source - Where it was published.
 * @param {HintOptions} [options] - An archive or republication of this hint, its publication date and any separately published answer.
 * @returns {Hint} The hint.
 */
export function community(text: string, source: string, options: HintOptions = {}): Hint {
  return hint(HintKind.Community, { ...options, text, source });
}
