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
  TransactionType,
} from "./parts.ts";
import { Puzzle } from "./puzzle.ts";
import { oneLine } from "./text.ts";
import { isValidTransactionId, type Chain } from "./chains.ts";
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
  /** Hints and transactions per puzzle identifier, on top of the puzzle's own. */
  readonly records?: Readonly<Record<string, RecordExtension>>;
  /** Puzzles the collection doesn't hold yet. */
  readonly puzzles?: readonly Puzzle[];
}

/** What an extension adds to one record. */
export interface RecordExtension {
  /** Hints after the puzzle's own. */
  readonly hints?: readonly Hint[];
  /** Transactions slotted into the puzzle's own by date. */
  readonly transactions?: readonly Transaction[];
}

/** Any other field is a typo, not a no-op. */
const EXTENSION_FIELDS = new Set(["extends", "hints", "records", "puzzles"]);

/** The fields one record patch may carry. */
const RECORD_FIELDS = new Set(["hints", "transactions"]);

/** Transaction roles the builders produce. */
const TRANSACTION_TYPES = new Set<unknown>(Object.values(TransactionType));

/** A hex txid, where letter case means nothing. */
const HEX_TXID = /^(?:0x)?[0-9a-f]+$/iu;

/** A transaction date as the records spell it. */
const TRANSACTION_DATE = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/u;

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
 * `every()` skips holes. The spread that appends a list to a record doesn't.
 *
 * @param {unknown} value - The extension field.
 * @param {(item: unknown) => item is T} accepts - The check for one item.
 * @returns {boolean} Whether every slot holds a valid item.
 */
function isList<T>(value: unknown, accepts: (item: unknown) => item is T): value is readonly T[] {
  if (!Array.isArray(value)) {
    return false;
  }
  for (const item of value) {
    if (!accepts(item)) {
      return false;
    }
  }
  return true;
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
  if (!isList(value, isHint)) {
    throw new TypeError(`${field} must be a list of hints built with official() or community()`);
  }
  return value;
}

/**
 * Whether a date is a real `YYYY-MM-DD HH:MM:SS`, so `2014-02-30` can't sort in.
 *
 * @param {unknown} value - The date field.
 * @returns {boolean} `true` for a calendar date.
 */
function isTransactionDate(value: unknown): value is string {
  if (typeof value !== "string" || !TRANSACTION_DATE.test(value)) {
    return false;
  }
  const iso = `${value.replace(" ", "T")}.000Z`;
  const time = new Date(iso);
  return !Number.isNaN(time.getTime()) && time.toISOString() === iso;
}

/**
 * Whether a value is a transaction as `funding()`, `claim()` and the other builders make it.
 *
 * @param {unknown} value - One item of a `transactions` list.
 * @returns {boolean} `true` for a transaction.
 */
function isTransaction(value: unknown): value is Transaction {
  return (
    isObject(value) &&
    TRANSACTION_TYPES.has(value["tx_type"]) &&
    typeof value["txid"] === "string" &&
    isTransactionDate(value["date"]) &&
    typeof value["amount"] === "number" &&
    Number.isFinite(value["amount"]) &&
    value["amount"] >= 0
  );
}

/**
 * One txid as a duplicate check compares it: hex folds case, base64url doesn't.
 *
 * @param {string} txid - Transaction identifier.
 * @returns {string} The comparison key.
 */
function txidKey(txid: string): string {
  return HEX_TXID.test(txid) ? txid.toLowerCase() : txid;
}

/**
 * Reads local transactions, refusing a bad txid or one the record already has.
 *
 * @param {Puzzle} puzzle - The record being extended.
 * @param {unknown} value - The patch's `transactions` field.
 * @returns {readonly Transaction[]} The transactions, empty when the field is absent.
 */
function transactionList(puzzle: Puzzle, value: unknown): readonly Transaction[] {
  const field = `records.${puzzle.id()}.transactions`;
  if (value === undefined) {
    return [];
  }
  if (!isList(value, isTransaction)) {
    throw new TypeError(
      `${field} must be a list of transactions built with funding(), claim() and the like`,
    );
  }
  const seen = new Set(puzzle.transactions().map((item) => txidKey(item.txid)));
  for (const { txid } of value) {
    if (!isValidTransactionId(puzzle.chain(), txid)) {
      const shown = oneLine(JSON.stringify(txid));
      throw new TypeError(`${field} has ${shown}, which isn't a ${puzzle.chain()} transaction id`);
    }
    if (seen.has(txidKey(txid))) {
      throw new TypeError(`${field} has ${txid}, which ${puzzle.id()} already records`);
    }
    seen.add(txidKey(txid));
  }
  return value;
}

/**
 * Walk both histories once after sorting the local rows. The published row wins a tie.
 *
 * @param {readonly Transaction[]} own - The record's transactions, in its order.
 * @param {readonly Transaction[]} local - The extension's transactions.
 * @returns {readonly Transaction[]} The merged list.
 */
function mergeTransactions(
  own: readonly Transaction[],
  local: readonly Transaction[],
): readonly Transaction[] {
  if (local.length === 0) {
    return own;
  }
  const pending = local.toSorted((left, right) => left.date.localeCompare(right.date));
  const merged: Transaction[] = [];
  let index = 0;
  let row = own[index];
  for (const item of pending) {
    while (row !== undefined && row.date <= item.date) {
      merged.push(row);
      index += 1;
      row = own[index];
    }
    merged.push(item);
  }
  while (row !== undefined) {
    merged.push(row);
    index += 1;
    row = own[index];
  }
  return frozen(merged);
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

/** A record with hints and transactions added; everything else reads the original. */
class ExtendedPuzzle extends Puzzle {
  readonly #base: Puzzle;
  readonly #hints: readonly Hint[];
  readonly #transactions: readonly Transaction[];

  /** Wraps a record and adds the patch's hints and transactions to its own. */
  constructor(base: Puzzle, patch: Required<RecordExtension>) {
    super();
    this.#base = base;
    this.#hints = frozen([...base.hints(), ...patch.hints]);
    this.#transactions = mergeTransactions(base.transactions(), patch.transactions);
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
    return this.#transactions;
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
    super(base.key, base.author, { puzzles, hints, techniques: base.techniques });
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
 * Reads one record patch against the puzzle it names.
 *
 * @param {Puzzle} puzzle - The record being extended.
 * @param {unknown} record - The patch under its id in `records`.
 * @returns {Required<RecordExtension>} The hints and transactions to add.
 */
function recordPatch(puzzle: Puzzle, record: unknown): Required<RecordExtension> {
  const id = puzzle.id();
  if (!isObject(record) || Object.keys(record).some((field) => !RECORD_FIELDS.has(field))) {
    throw new TypeError(`records.${id} takes only hints and transactions`);
  }
  return {
    hints: hintList(record["hints"], `records.${id}.hints`),
    transactions: transactionList(puzzle, record["transactions"]),
  };
}

/**
 * Adds record hints and transactions to the puzzles they name.
 *
 * @param {AnyCollection} base - The collection being extended.
 * @param {unknown} records - The extension's `records` field.
 * @returns {Puzzle[]} The collection's puzzles, the named ones wrapped.
 */
function withRecordPatches(base: AnyCollection, records: unknown): Puzzle[] {
  if (records !== undefined && !isObject(records)) {
    throw new TypeError("records must map puzzle identifiers to { hints, transactions }");
  }
  const puzzles = new Map(base.all().map((puzzle) => [puzzle.id(), puzzle]));
  const patches = new Map<string, Required<RecordExtension>>();
  for (const [id, record] of Object.entries(records ?? {})) {
    const puzzle = puzzles.get(id);
    if (puzzle === undefined) {
      throw new TypeError(`records names ${id}, which ${base.key} doesn't hold`);
    }
    patches.set(id, recordPatch(puzzle, record));
  }
  return base.all().map((puzzle) => {
    const patch = patches.get(puzzle.id());
    if (patch === undefined) {
      return puzzle;
    }
    const custom = subclassMethods(puzzle).filter((name) => !RECORD_METHODS.has(name));
    if (custom.length > 0) {
      throw new TypeError(
        `${puzzle.id()} defines ${custom.join(", ")}, which an extension can't carry over`,
      );
    }
    return new ExtendedPuzzle(puzzle, patch);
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
  if (!isList(puzzles, isPuzzle)) {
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
    [...withRecordPatches(base, extension["records"]), ...added],
    hints,
  );
}

/**
 * Imports one module and registers what it exports.
 *
 * @param {string} path - The module's absolute path.
 * @param {(path: string) => Promise<unknown>} importModule - The host's import.
 */
async function addModule(
  path: string,
  importModule: (path: string) => Promise<unknown>,
): Promise<void> {
  try {
    const module: unknown = await importModule(path);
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
 * @param {readonly string[]} paths - Each module's absolute path.
 * @param {(path: string) => Promise<unknown>} importModule - The host's import.
 * @returns {Promise<void>} Once every module is registered.
 */
export function addOutsideCollections(
  paths: readonly string[],
  importModule: (path: string) => Promise<unknown>,
): Promise<void> {
  const key = paths.join("\n");
  let load = loads.get(key);
  if (load === undefined) {
    load = (async () => {
      for (const path of paths) {
        await addModule(path, importModule);
      }
    })();
    loads.set(key, load);
  }
  return load;
}
