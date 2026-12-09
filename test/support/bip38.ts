import { createDecipheriv, scryptSync } from "node:crypto";
import { multiplyGenerator, secp256k1 } from "@agntn/curves/secp256k1";
import { sha256 } from "@agntn/hashes";
import { createBase58check } from "@scure/base";
import { Chain } from "../../src/core/chains.ts";
import { addressFromPrivateKey } from "../../src/core/crypto.ts";
import { AddressKind, PubkeyFormat } from "../../src/core/parts.ts";

/**
 * BIP-38 decryption on Node's native scrypt.
 *
 * The `bip38` package runs scrypt in pure JavaScript, which made one EC-multiplied
 * record cost more than half of the test suite. This follows the decryption steps
 * of BIP-0038 and is pinned to the test vectors of that document.
 */

const base58check = createBase58check(sha256);

/** A decrypted BIP-38 payload. */
export interface DecryptedBip38 {
  readonly compressed: boolean;
  /** Private key as 64 hex characters. */
  readonly privateKey: string;
}

function concatBytes(...parts: readonly Uint8Array[]): Uint8Array {
  const joined = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    joined.set(part, offset);
    offset += part.length;
  }
  return joined;
}

function sha256d(data: Uint8Array): Uint8Array {
  return sha256(sha256(data));
}

interface ScryptOptions {
  readonly length: number;
  readonly N: number;
  readonly r: number;
  readonly p: number;
}

function scrypt(password: Uint8Array, salt: Uint8Array, options: ScryptOptions): Uint8Array {
  const { length, N, r, p } = options;
  return new Uint8Array(scryptSync(password, salt, length, { N, r, p, maxmem: 256 * N * r }));
}

function aesDecrypt(key: Uint8Array, data: Uint8Array): Uint8Array {
  const decipher = createDecipheriv("aes-256-ecb", key, null).setAutoPadding(false);
  return concatBytes(new Uint8Array(decipher.update(data)), new Uint8Array(decipher.final()));
}

function xor(left: Uint8Array, right: Uint8Array): Uint8Array {
  if (left.length !== right.length) {
    throw new RangeError("XOR operands must have the same length");
  }
  return left.map((byte, index) => byte ^ (right[index] ?? 0));
}

function bytesToBigInt(bytes: Uint8Array): bigint {
  return BigInt(`0x${bytes.toHex()}`);
}

function decode(encrypted: string): Uint8Array | undefined {
  try {
    const payload = base58check.decode(encrypted);
    return payload.length === 39 &&
      payload[0] === 0x01 &&
      (payload[1] === 0x42 || payload[1] === 0x43)
      ? payload
      : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Whether the string is a well-formed BIP-38 payload with a valid checksum.
 *
 * @param {string} encrypted - Base58Check string to test.
 * @returns {boolean} Whether the string is a well-formed BIP-38 payload with a valid checksum.
 */
export function isBip38(encrypted: string): boolean {
  return decode(encrypted) !== undefined;
}

function decryptDirect(payload: Uint8Array, password: Uint8Array): Uint8Array {
  const derived = scrypt(password, payload.subarray(3, 7), { length: 64, N: 16_384, r: 8, p: 8 });
  return xor(
    aesDecrypt(derived.subarray(32, 64), payload.subarray(7, 39)),
    derived.subarray(0, 32),
  );
}

function decryptMultiplied(payload: Uint8Array, password: Uint8Array, flag: number): Uint8Array {
  const hasLotSequence = (flag & 0x04) !== 0;
  const addressHash = payload.subarray(3, 7);
  const ownerEntropy = payload.subarray(7, 15);
  const ownerSalt = hasLotSequence ? ownerEntropy.subarray(0, 4) : ownerEntropy;
  const prefactor = scrypt(password, ownerSalt, { length: 32, N: 16_384, r: 8, p: 8 });
  const passFactor = hasLotSequence ? sha256d(concatBytes(prefactor, ownerEntropy)) : prefactor;
  const passPoint = Uint8Array.fromHex(multiplyGenerator(passFactor.toHex()));
  const derived = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), {
    length: 64,
    N: 1024,
    r: 1,
    p: 1,
  });
  const half1 = derived.subarray(0, 32);
  const half2 = derived.subarray(32, 64);
  const tail = xor(aesDecrypt(half2, payload.subarray(23, 39)), half1.subarray(16, 32));
  const encryptedPart1 = concatBytes(payload.subarray(15, 23), tail.subarray(0, 8));
  const seedB = concatBytes(
    xor(aesDecrypt(half2, encryptedPart1), half1.subarray(0, 16)),
    tail.subarray(8, 16),
  );
  const scalar = (bytesToBigInt(passFactor) * bytesToBigInt(sha256d(seedB))) % secp256k1.n;
  return Uint8Array.fromHex(scalar.toString(16).padStart(64, "0"));
}

/**
 * Decrypts a BIP-38 payload and checks its address hash, throwing on a wrong passphrase.
 *
 * @param {string} encrypted - BIP-38 payload to decrypt.
 * @param {string} passphrase - Passphrase that unlocks the payload.
 * @returns {DecryptedBip38} The private key and its compression flag.
 */
export function decryptBip38(encrypted: string, passphrase: string): DecryptedBip38 {
  const payload = decode(encrypted);
  if (payload === undefined) {
    throw new TypeError("Not a BIP-38 payload");
  }
  const flag = payload[2] ?? 0;
  const compressed = (flag & 0x20) !== 0;
  const password = new TextEncoder().encode(passphrase.normalize("NFC"));
  const privateKey =
    payload[1] === 0x42
      ? decryptDirect(payload, password)
      : decryptMultiplied(payload, password, flag);
  const hex = privateKey.toHex();
  const address = addressFromPrivateKey(hex, {
    chain: Chain.Bitcoin,
    format: compressed ? PubkeyFormat.Compressed : PubkeyFormat.Uncompressed,
    kind: AddressKind.P2PKH,
  });
  const expectedHash = payload.subarray(3, 7).toHex();
  if (
    address === undefined ||
    sha256d(new TextEncoder().encode(address)).subarray(0, 4).toHex() !== expectedHash
  ) {
    throw new Error("BIP-38 address hash mismatch: wrong passphrase or corrupt payload");
  }
  return { privateKey: hex, compressed };
}
