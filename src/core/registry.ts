import { builtins } from "../collections/index.ts";
import { type Collection } from "./collection.ts";
import { UnknownCollectionError } from "./errors.ts";
import { inLine } from "./imports.ts";
import { closestKey, fold, missDetail } from "./suggest.ts";

/** Any concrete collection, regardless of its query type. */
export type AnyCollection =
  | Collection<number | string>
  | Collection<string>
  | Collection<string | void>;

/** One collection the registry knows: its key plus a loader for the canonical instance. */
export interface CollectionEntry {
  readonly key: string;
  /** Resolves the instance; for a built-in that's a literal `import()` of its module. */
  readonly load: () => Promise<AnyCollection>;
}

interface TableEntry extends CollectionEntry {
  /** Present when the entry was registered with an instance, so registering it again is a no-op. */
  readonly instance?: AnyCollection;
}

const aliasPairs = [
  ["peter_todd", "hash-collision"],
  ["warpwallet", "warp"],
  ["b1000", "bits"],
  ["book_quiz", "book-quiz"],
  ["brave_new_world", "brave-new-world"],
  ["coin_artist", "coin-artist"],
  ["hash_collision", "hash-collision"],
  ["ledger_donjon", "ledger-donjon"],
  ["movie_enigma", "movie-enigma"],
  ["picture_puzzle", "picture-puzzle"],
  ["satoshi_birthday_quiz", "satoshi-birthday-quiz"],
] as const;

const aliases: ReadonlyMap<string, string> = new Map(aliasPairs);

type QueryOf<C> = C extends Collection<infer Query> ? Query : never;

type Builtin = (typeof builtins)[number];

type Alias = (typeof aliasPairs)[number];

/**
 * The collection type behind every built-in key and historical alias, by the query it takes: `bits`
 * is a `Collection<number | string>`, `gsmg` a `Collection<string | void>`. The type stays when a
 * registration replaces a built-in key, so a fork should take the same queries.
 */
export type BuiltinCollections = {
  readonly [E in Builtin as E["key"]]: Collection<QueryOf<Awaited<ReturnType<E["load"]>>>>;
} & {
  readonly [A in Alias as A[0]]: Collection<
    QueryOf<Awaited<ReturnType<Extract<Builtin, { key: A[1] }>["load"]>>>
  >;
};

/** A built-in collection key or historical alias. */
export type BuiltinKey = keyof BuiltinCollections;

let entries: Map<string, TableEntry> | undefined;
let snapshot: Promise<readonly AnyCollection[]> | undefined;
const pending = new Map<string, Promise<AnyCollection>>();

/**
 * The registry table, seeded from the built-in manifest on first use rather than at module scope,
 * so a consumer that never resolves a collection lets a bundler drop the table too.
 *
 * @returns {Map<string, TableEntry>} The seeded table.
 */
function table(): Map<string, TableEntry> {
  const manifest: readonly CollectionEntry[] = builtins;
  entries ??= new Map(manifest.map((entry): [string, TableEntry] => [entry.key, entry]));
  return entries;
}

function canonical(name: string): string {
  return aliases.get(name) ?? name;
}

function isEntry(value: AnyCollection | CollectionEntry): value is CollectionEntry {
  return "load" in value && typeof value.load === "function";
}

/**
 * The one load of an entry, shared by every caller until the key is registered again. A custom
 * loader that builds an instance runs once, a rejected load is forgotten so the next call retries,
 * and a loader that replaces its own key while running leaves nothing cached for the old entry.
 *
 * Built-ins wait their turn in the import queue of `./imports.ts`; a custom loader starts at once.
 *
 * @param {TableEntry} entry - The entry to resolve.
 * @returns {Promise<AnyCollection>} The collection instance.
 */
function load(entry: TableEntry): Promise<AnyCollection> {
  if (entry.instance !== undefined) {
    return Promise.resolve(entry.instance);
  }
  const cached = pending.get(entry.key);
  if (cached !== undefined) {
    return cached;
  }
  const manifest: readonly CollectionEntry[] = builtins;
  const builtin = manifest.includes(entry);
  const promise = builtin ? inLine(() => entry.load()) : Promise.resolve().then(() => entry.load());
  if (table().get(entry.key) === entry) {
    pending.set(entry.key, promise);
    promise.catch(() => {
      if (pending.get(entry.key) === promise) {
        pending.delete(entry.key);
      }
    });
  }
  return promise;
}

/**
 * Registers a collection under its stable key, or replaces what the key held. Built-ins are listed
 * already. This is the door for collections outside the package.
 *
 * @param {AnyCollection | CollectionEntry} collection - Collection instance or lazy entry.
 */
export function registerCollection(collection: AnyCollection | CollectionEntry): void {
  const entry: TableEntry = isEntry(collection)
    ? collection
    : { key: collection.key, instance: collection, load: () => Promise.resolve(collection) };
  if (entry.instance !== undefined && table().get(entry.key)?.instance === entry.instance) {
    return;
  }
  table().set(entry.key, entry);
  pending.delete(entry.key);
  snapshot = undefined;
}

/**
 * Every registered collection key in registration order, without loading anything.
 *
 * @returns {readonly string[]} The keys, nothing loaded.
 */
export function collectionKeys(): readonly string[] {
  return [...table().keys()];
}

/**
 * Whether a collection key or historical alias resolves, without loading anything.
 *
 * @param {string} name - Collection key or historical alias.
 * @returns {boolean} `true` for a known key or alias.
 */
export function hasCollection(name: string): boolean {
  return table().has(canonical(name));
}

/**
 * Loads a collection by canonical key or historical alias. A built-in's module is imported on the
 * first call for its key, and parallel callers share that one import. A built-in key comes back typed
 * with its query, so `(await getCollection("bits")).get(71)` compiles.
 *
 * @param {string} name - Collection key or historical alias.
 * @returns {Promise<AnyCollection | undefined>} The collection, or `undefined` when no entry has that key.
 */
export function getCollection<K extends BuiltinKey>(name: K): Promise<BuiltinCollections[K]>;
export function getCollection(name: string): Promise<AnyCollection | undefined>;
export async function getCollection(name: string): Promise<AnyCollection | undefined> {
  const entry = table().get(canonical(name));
  return entry === undefined ? undefined : load(entry);
}

/**
 * Loads a collection or throws a typed error. A built-in key comes back typed with its query, as in
 * `getCollection`.
 *
 * @param {string} name - Collection key or historical alias.
 * @returns {Promise<AnyCollection>} The collection.
 */
export function requireCollection<K extends BuiltinKey>(name: K): Promise<BuiltinCollections[K]>;
export function requireCollection(name: string): Promise<AnyCollection>;
export async function requireCollection(name: string): Promise<AnyCollection> {
  const collection = await getCollection(name);
  if (collection === undefined) {
    throw new UnknownCollectionError(name, knownCollections(name));
  }
  return collection;
}

/**
 * An old spelling can point to a key, but it doesn't get a vote on typos.
 *
 * @param {string} miss - The collection name that missed.
 * @param {readonly string[]} keys - Registered keys, including custom collections.
 * @returns {string | undefined} The current key to suggest, if any.
 */
export function closestCollectionKey(miss: string, keys: readonly string[]): string | undefined {
  const wanted = fold(miss);
  const alias = aliasPairs.find(([name]) => fold(name) === wanted);
  if (alias !== undefined && !keys.some((key) => fold(key) === wanted)) {
    return alias[1];
  }
  return closestKey(miss, keys);
}

/**
 * The tail of a collection miss, read off the manifest so nothing loads. The root entry doesn't
 * re-export it.
 *
 * @param {string} [miss] - The collection key that missed, when there is one to correct.
 * @returns {string} `Did you mean bits?`, or `Known collections: 80-bit, ballet, ...`.
 */
export function knownCollections(miss?: string): string {
  const keys = collectionKeys();
  return missDetail(
    typeof miss === "string" ? closestCollectionKey(miss, keys) : undefined,
    "collections",
    keys,
  );
}

/**
 * Loads every registered collection, in registration order, one module after another. The frozen
 * array is shared until the next registration, so callers can memoize on it.
 *
 * The loads are serial on purpose. Every collection module imports the same core modules, and a
 * host loader that re-evaluates a module per importer, such as the jiti loader Pi runs extensions
 * under, re-enters those shared modules when the imports overlap and hands the second importer a
 * half-initialized namespace. Twenty-four local modules cost nothing to load in order.
 *
 * @returns {Promise<readonly AnyCollection[]>} Every collection, loaded once and frozen.
 */
export async function collections(): Promise<readonly AnyCollection[]> {
  const pending = (snapshot ??= (async (): Promise<readonly AnyCollection[]> => {
    const queued = [...table().values()];
    const loaded: AnyCollection[] = [];
    for (const entry of queued) {
      loaded.push(await load(entry));
    }
    return Object.freeze(loaded);
  })());
  try {
    return await pending;
  } catch (error) {
    if (snapshot === pending) {
      snapshot = undefined;
    }
    throw error;
  }
}
