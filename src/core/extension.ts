import { OutsideCollectionError } from "./errors.ts";
import { Collection } from "./collection.ts";
import {
  frozen,
  HintKind,
  type Address,
  type Assets,
  type Hint,
  type Key,
  type Party,
  type Pubkey,
  type Stage,
  type TechniqueTag,
  type Transaction,
} from "./parts.ts";
import { Puzzle } from "./puzzle.ts";
import type { Chain } from "./chains.ts";
import type { Status } from "./status.ts";
import {
  type AnyCollection,
  type CollectionEntry,
  registerCollection,
  requireCollection,
} from "./registry.ts";

/** Additions to a registered collection. Everything appends, nothing replaces. */
export interface CollectionExtension {
  /** Collection key or alias. */
  readonly extends: string;
  /** Hints for the whole collection, after its own. */
  readonly hints?: readonly Hint[];
  /** Hints per puzzle identifier, after the puzzle's own. */
  readonly records?: Readonly<Record<string, { readonly hints?: readonly Hint[] }>>;
  /** Puzzles the collection doesn't hold yet. */
  readonly puzzles?: readonly Puzzle[];
}

/** Any other field is a typo, not a no-op. */
const EXTENSION_FIELDS = new Set(["extends", "hints", "records", "puzzles"]);

/** Methods a record may override and still survive the wrapper. */
const RECORD_METHODS = new Set([
  "constructor",
  "id",
  "chain",
  "address",
  "sourceUrl",
  "escrow",
  "startedAt",
  "status",
  "pubkey",
  "key",
  "prize",
  "currency",
  "solvedAt",
  "solveTime",
  "preGenesis",
  "transactions",
  "solver",
  "assets",
  "stages",
  "hints",
  "techniques",
]);

/** Methods a collection may override and still survive the copy. */
const COLLECTION_METHODS = new Set(["constructor", "idFor"]);

/** One load per module list, so a second host start can't extend twice. */
const loads = new Map<string, Promise<void>>();

/**
 * Whether a value is a non-null, non-array object.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} `true` for a non-null, non-array object.
 */
function isObject(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Every method a base class declares, which a lookalike from another package copy must also have.
 *
 * @param {object} prototype - The base's prototype.
 * @returns {string[]} The method names.
 */
function methodsOf(prototype: object): string[] {
  return Object.getOwnPropertyNames(prototype).filter((name) => name !== "constructor");
}

/**
 * Whether a value has every method in `methods`.
 *
 * @param {Readonly<Record<string, unknown>>} value - The candidate.
 * @param {readonly string[]} methods - The required method names.
 * @returns {boolean} `true` when none is missing.
 */
function hasMethods(value: Readonly<Record<string, unknown>>, methods: readonly string[]): boolean {
  return methods.every((name) => typeof value[name] === "function");
}

/**
 * Whether a value looks like a collection. Shape, not class: the module may import another copy.
 *
 * @param {unknown} value - The default export.
 * @returns {boolean} `true` for the full `Collection` shape.
 */
function isCollection(value: unknown): value is AnyCollection {
  return (
    isObject(value) &&
    typeof value["key"] === "string" &&
    isObject(value["author"]) &&
    Array.isArray(value["hints"]) &&
    Array.isArray(value["techniques"]) &&
    hasMethods(value, methodsOf(Collection.prototype))
  );
}

/**
 * Whether a value is a lazy `{ key, load }` entry.
 *
 * @param {unknown} value - The default export.
 * @returns {boolean} `true` for a key with a loader.
 */
function isEntry(value: unknown): value is CollectionEntry {
  return isObject(value) && typeof value["key"] === "string" && typeof value["load"] === "function";
}

/**
 * Whether a value looks like a puzzle record, by the full `Puzzle` shape.
 *
 * @param {unknown} value - One item of `puzzles`.
 * @returns {boolean} `true` when every `Puzzle` method is there.
 */
function isPuzzle(value: unknown): value is Puzzle {
  return (
    isObject(value) &&
    hasMethods(value, [...methodsOf(Puzzle.prototype), "id", "chain", "address", "sourceUrl"])
  );
}

/**
 * Whether a value is a hint as `official()` and `community()` build it.
 *
 * @param {unknown} value - One item of a `hints` list.
 * @returns {boolean} `true` for a hint.
 */
function isHint(value: unknown): value is Hint {
  return (
    isObject(value) &&
    (value["kind"] === HintKind.Official || value["kind"] === HintKind.Community) &&
    typeof value["text"] === "string" &&
    typeof value["source"] === "string"
  );
}

/**
 * Reads an optional hint list off an extension.
 *
 * @param {unknown} value - The field.
 * @param {string} field - Its name, for the error.
 * @returns {readonly Hint[]} The hints, empty when the field is absent.
 */
function hintList(value: unknown, field: string): readonly Hint[] {
  if (value === undefined) {
    return [];
  }
  if (!Array.isArray(value) || !value.every(isHint)) {
    throw new TypeError(`${field} must be a list of hints built with official() or community()`);
  }
  return value;
}

/**
 * Method names every class below the root base defines, overrides of the root's own included.
 *
 * @param {object} value - The instance.
 * @returns {string[]} The method names, empty for a plain object.
 */
function subclassMethods(value: object): string[] {
  const names: string[] = [];
  for (
    let proto: unknown = Object.getPrototypeOf(value);
    isObject(proto) && Object.getPrototypeOf(proto) !== Object.prototype;
    proto = Object.getPrototypeOf(proto)
  ) {
    names.push(...Object.getOwnPropertyNames(proto));
  }
  return names;
}

/** A record with hints appended; everything else reads the original. */
class ExtendedPuzzle extends Puzzle {
  readonly #base: Puzzle;
  readonly #hints: readonly Hint[];

  /** Wraps a record and appends hints to its own. */
  constructor(base: Puzzle, hints: readonly Hint[]) {
    super();
    this.#base = base;
    this.#hints = frozen([...base.hints(), ...hints]);
  }

  override id(): string {
    return this.#base.id();
  }

  override chain(): Chain {
    return this.#base.chain();
  }

  override address(): Address {
    return this.#base.address();
  }

  override sourceUrl(): string {
    return this.#base.sourceUrl();
  }

  override escrow(): Address | undefined {
    return this.#base.escrow();
  }

  override startedAt(): string {
    return this.#base.startedAt();
  }

  override status(): Status {
    return this.#base.status();
  }

  override pubkey(): Pubkey | undefined {
    return this.#base.pubkey();
  }

  override key(): Readonly<Key> | undefined {
    return this.#base.key();
  }

  override prize(): number | undefined {
    return this.#base.prize();
  }

  override currency(): string | undefined {
    return this.#base.currency();
  }

  override solvedAt(): string | undefined {
    return this.#base.solvedAt();
  }

  override solveTime(): number | undefined {
    return this.#base.solveTime();
  }

  override preGenesis(): boolean {
    return this.#base.preGenesis();
  }

  override transactions(): readonly Transaction[] {
    return this.#base.transactions();
  }

  override solver(): Party | undefined {
    return this.#base.solver();
  }

  override assets(): Assets | undefined {
    return this.#base.assets();
  }

  override stages(): readonly Stage[] {
    return this.#base.stages();
  }

  override hints(): readonly Hint[] {
    return this.#hints;
  }

  override techniques(): readonly TechniqueTag[] {
    return this.#base.techniques();
  }
}

/** A collection with more hints or puzzles, answering the same queries as the one it extends. */
class ExtendedCollection extends Collection<unknown> {
  readonly #base: AnyCollection;

  readonly #added: ReadonlySet<string>;

  /** Keeps the base's key, author and techniques. */
  constructor(base: AnyCollection, puzzles: readonly Puzzle[], hints: readonly Hint[]) {
    super(base.key, base.author, puzzles, hints, base.techniques);
    this.#base = base;
    const own = new Set(base.all().map((puzzle) => puzzle.id()));
    this.#added = new Set(puzzles.map((puzzle) => puzzle.id()).filter((id) => !own.has(id)));
  }

  /**
   * The base's query forms, then an added puzzle's full id, which a singleton can't spell.
   *
   * @param {unknown} query - Query in the base's terms, or an added puzzle's id.
   * @returns {string | undefined} The identifier, or `undefined` for a miss.
   */
  protected override idFor(query: unknown): string | undefined {
    const idFor: unknown = Reflect.get(this.#base, "idFor");
    const id: unknown =
      typeof idFor === "function" ? Reflect.apply(idFor, this.#base, [query]) : undefined;
    if (typeof id === "string") {
      return id;
    }
    return typeof query === "string" && this.#added.has(query) ? query : undefined;
  }
}

/**
 * Appends record hints to the puzzles they name.
 *
 * @param {AnyCollection} base - The collection being extended.
 * @param {unknown} records - The extension's `records` field.
 * @returns {Puzzle[]} The collection's puzzles, the named ones wrapped.
 */
function withRecordHints(base: AnyCollection, records: unknown): Puzzle[] {
  if (records !== undefined && !isObject(records)) {
    throw new TypeError("records must map puzzle identifiers to { hints }");
  }
  const extra = new Map<string, readonly Hint[]>();
  for (const [id, record] of Object.entries(records ?? {})) {
    if (!isObject(record) || Object.keys(record).some((field) => field !== "hints")) {
      throw new TypeError(`records.${id} takes only hints`);
    }
    if (!base.all().some((puzzle) => puzzle.id() === id)) {
      throw new TypeError(`records names ${id}, which ${base.key} doesn't hold`);
    }
    extra.set(id, hintList(record["hints"], `records.${id}.hints`));
  }
  return base.all().map((puzzle) => {
    const hints = extra.get(puzzle.id());
    if (hints === undefined) {
      return puzzle;
    }
    const custom = subclassMethods(puzzle).filter((name) => !RECORD_METHODS.has(name));
    if (custom.length > 0) {
      throw new TypeError(
        `${puzzle.id()} defines ${custom.join(", ")}, which an extension can't carry over`,
      );
    }
    return new ExtendedPuzzle(puzzle, hints);
  });
}

/**
 * Checks the puzzles an extension adds and returns them.
 *
 * @param {AnyCollection} base - The collection being extended.
 * @param {unknown} puzzles - The extension's `puzzles` field.
 * @returns {readonly Puzzle[]} The new puzzles.
 */
function addedPuzzles(base: AnyCollection, puzzles: unknown): readonly Puzzle[] {
  if (puzzles === undefined) {
    return [];
  }
  if (!Array.isArray(puzzles) || !puzzles.every(isPuzzle)) {
    throw new TypeError("puzzles must be a list of records built with puzzle()");
  }
  const taken = new Set(base.all().map((puzzle) => puzzle.id()));
  for (const puzzle of puzzles) {
    const id = puzzle.id();
    if (taken.has(id)) {
      throw new TypeError(`puzzles adds ${id}, which ${base.key} already holds`);
    }
    if (!id.startsWith(`${base.key}/`)) {
      throw new TypeError(`puzzles adds ${id}, which doesn't start with ${base.key}/`);
    }
    taken.add(id);
  }
  return puzzles;
}

/**
 * Builds the extended collection; a failure leaves the registry untouched.
 *
 * @param {Readonly<Record<string, unknown>>} extension - The module's default export.
 * @returns {Promise<AnyCollection>} The collection to register under the base's key.
 */
async function extend(extension: Readonly<Record<string, unknown>>): Promise<AnyCollection> {
  const unknown = Object.keys(extension).filter((field) => !EXTENSION_FIELDS.has(field));
  if (unknown.length > 0) {
    throw new TypeError(
      `an extension takes extends, hints, records and puzzles, not ${unknown.join(", ")}`,
    );
  }
  const base = await requireCollection(String(extension["extends"]));
  const custom = subclassMethods(base).filter((name) => !COLLECTION_METHODS.has(name));
  if (custom.length > 0) {
    throw new TypeError(
      `${base.key} defines ${custom.join(", ")}, which an extension can't carry over`,
    );
  }
  const hints = [...base.hints, ...hintList(extension["hints"], "hints")];
  const added = addedPuzzles(base, extension["puzzles"]);
  return new ExtendedCollection(
    base,
    [...withRecordHints(base, extension["records"]), ...added],
    hints,
  );
}

/**
 * Imports one module and registers what it exports.
 *
 * @param {string} path - The module's absolute path, for the error.
 * @param {string} url - The same module as a file URL, for `import()`.
 */
async function addModule(path: string, url: string): Promise<void> {
  try {
    const module: unknown = await import(url);
    const value: unknown = isObject(module) ? module["default"] : undefined;
    if (isCollection(value) || isEntry(value)) {
      registerCollection(value);
    } else if (isObject(value) && typeof value["extends"] === "string") {
      registerCollection(await extend(value));
    } else {
      throw new TypeError(
        "the default export is not a collection, a { key, load } entry or an extension",
      );
    }
  } catch (error) {
    throw new OutsideCollectionError(path, error);
  }
}

/**
 * Registers every module in order, once per module list.
 *
 * @param {readonly (readonly [string, string])[]} modules - Each module's path and file URL.
 * @returns {Promise<void>} Once every module is registered.
 */
export function addOutsideCollections(
  modules: readonly (readonly [string, string])[],
): Promise<void> {
  const key = modules.map(([path]) => path).join("\n");
  let load = loads.get(key);
  if (load === undefined) {
    load = (async () => {
      for (const [path, url] of modules) {
        await addModule(path, url);
      }
    })();
    loads.set(key, load);
  }
  return load;
}
