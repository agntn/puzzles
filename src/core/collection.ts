import type { BalanceOptions } from "./balance.ts";
import { PuzzleNotFoundError } from "./errors.ts";
import { countOf } from "./format.ts";
import { frozen, type Hint, type Party, type TechniqueTag } from "./parts.ts";
import { filterPuzzles, inherit, Puzzle, Status } from "./puzzle.ts";
import { closestPuzzle } from "./suggest.ts";
import { type Balance } from "./types.ts";
import { verify, type VerifyResult } from "./verify.ts";

/** The puzzles in a collection, with any hints and techniques they share. */
export interface CollectionOptions {
  readonly puzzles: readonly Puzzle[];
  readonly hints?: readonly Hint[];
  readonly techniques?: readonly TechniqueTag[];
}

/**
 * A named set of puzzles. The subclass supplies identity, author, the list and the hints and
 * techniques every puzzle in it inherits. Everything a caller does with them lives here, once.
 */
export abstract class Collection<Query> {
  /** Collection author. */
  readonly author: Party;

  /** Hints that hold for every puzzle in the collection, ahead of a puzzle's own. */
  readonly hints: readonly Hint[];

  /** Stable collection key used in puzzle identifiers. */
  readonly key: string;

  /** Techniques every puzzle in the collection was built with, ahead of a puzzle's own. */
  readonly techniques: readonly TechniqueTag[];

  readonly #byId: ReadonlyMap<string, Puzzle>;
  readonly #puzzles: readonly Puzzle[];

  /**
   * Freezes the author, the hints, the techniques and the puzzle list, then indexes the list.
   *
   * @param {string} key - The collection key.
   * @param {Party} author - The collection author.
   * @param {CollectionOptions} options - Puzzles, shared hints and shared techniques.
   */
  constructor(key: string, author: Party, options: CollectionOptions) {
    const { puzzles, hints = [], techniques = [] } = options;
    this.key = key;
    this.author = frozen(author);
    this.hints = frozen(hints);
    this.techniques = frozen(techniques);
    this.#puzzles = Object.freeze([...puzzles]);
    this.#byId = new Map(this.#puzzles.map((puzzle) => [puzzle.id(), puzzle]));
  }

  /** Turns a collection-specific query into a universal puzzle identifier. */
  protected abstract idFor(query: Query): string | undefined;

  /**
   * The identifier a query names, or the query itself for the error a miss will carry.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @returns {string} The universal identifier, or the query spelled out.
   */
  #resolveId(query: Query): string {
    return this.idFor(query) ?? String(query);
  }

  /**
   * Every puzzle, in list order.
   *
   * @returns {readonly Puzzle[]} Every puzzle, in list order.
   */
  all(): readonly Puzzle[] {
    return this.#puzzles;
  }

  /**
   * Looks up a puzzle, returning `undefined` when a miss is expected.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @returns {Puzzle | undefined} The puzzle, or `undefined` when the collection has no such query.
   */
  get(query: Query): Puzzle | undefined {
    const id = this.idFor(query);
    return id === undefined ? undefined : this.#byId.get(id);
  }

  /**
   * Looks up a puzzle or throws.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @returns {Puzzle} The matching puzzle.
   */
  require(query: Query): Puzzle {
    return this.requireId(this.#resolveId(query));
  }

  /**
   * Looks up a puzzle by its universal identifier.
   *
   * @param {string} id - Universal puzzle identifier.
   * @returns {Puzzle} The matching puzzle.
   */
  requireId(id: string): Puzzle {
    const puzzle = this.#byId.get(id);
    if (puzzle === undefined) {
      throw new PuzzleNotFoundError(id, this.#shape(id));
    }
    return puzzle;
  }

  /**
   * What the collection does answer to, so a caller that guessed the identifier wrong can fix it
   * from the error instead of listing the collection first. A name that differs from one of its
   * puzzles only in case or separators, such as `zden/level5`, is named first.
   *
   * @param {string} id - The identifier that missed.
   * @returns {string} The puzzle it most likely meant, how many puzzles it holds and one identifier it resolves.
   */
  #shape(id: string): string {
    const example = this.#puzzles[0];
    if (example === undefined) {
      return `Collection ${this.key} holds no puzzles`;
    }
    const shape = `Collection ${this.key} holds ${countOf(this.#puzzles.length, "puzzle")}, for example ${example.id()}`;
    const slash = id.indexOf("/");
    const guess = closestPuzzle(slash === -1 ? id : id.slice(slash + 1), this.#puzzles);
    return guess === undefined ? shape : `Did you mean ${guess}? ${shape}`;
  }

  /**
   * Fetches the selected puzzle's current native token balance.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @param {BalanceOptions} [options] - Lookup options.
   * @returns {Promise<Balance>} The selected puzzle's current native token balance.
   */
  async balance(query: Query, options: BalanceOptions = {}): Promise<Balance> {
    return this.require(query).balance(options);
  }

  /**
   * Fetches a balance through the universal identifier.
   *
   * @param {string} id - Universal puzzle identifier.
   * @param {BalanceOptions} [options] - Lookup options.
   * @returns {Promise<Balance>} The on-chain balance of the puzzle address.
   */
  async balanceById(id: string, options: BalanceOptions = {}): Promise<Balance> {
    return this.requireId(id).balance(options);
  }

  /**
   * Checks the selected puzzle's known key material against its address.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @returns {Promise<VerifyResult>} The verification outcome.
   */
  async verify(query: Query): Promise<VerifyResult> {
    return this.verifyById(this.#resolveId(query));
  }

  /**
   * Checks key material through the universal identifier.
   *
   * @param {string} id - Universal puzzle identifier.
   * @returns {Promise<VerifyResult>} The verification outcome.
   */
  async verifyById(id: string): Promise<VerifyResult> {
    return verify(this.requireId(id));
  }

  /**
   * Every hint that holds for the selected puzzle: the collection's, then the puzzle's own.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @returns {readonly Hint[]} The hints, or an empty list when neither recorded any.
   */
  hintsFor(query: Query): readonly Hint[] {
    return this.hintsById(this.#resolveId(query));
  }

  /**
   * Every hint that holds for a puzzle, through the universal identifier.
   *
   * @param {string} id - Universal puzzle identifier.
   * @returns {readonly Hint[]} The collection's hints, then the puzzle's own.
   */
  hintsById(id: string): readonly Hint[] {
    const puzzle = this.requireId(id);
    return inherit(puzzle, this.hints, puzzle.hints());
  }

  /**
   * Every technique the selected puzzle was built with: collection, record, then stages.
   *
   * @param {Query} query - Query in the collection's own terms.
   * @returns {readonly TechniqueTag[]} The techniques, or an empty list when none is recorded.
   */
  techniquesFor(query: Query): readonly TechniqueTag[] {
    return this.techniquesById(this.#resolveId(query));
  }

  /**
   * Every technique a puzzle was built with, through the universal identifier.
   *
   * @param {string} id - Universal puzzle identifier.
   * @returns {readonly TechniqueTag[]} The collection's, the puzzle's own, then its stages'.
   */
  techniquesById(id: string): readonly TechniqueTag[] {
    const puzzle = this.requireId(id);
    const own = puzzle.techniques();
    const stages = puzzle.stages();
    if (!stages.some((stage) => stage.techniques?.length)) {
      return inherit(puzzle, this.techniques, own);
    }
    return frozen([
      ...this.techniques,
      ...own,
      ...stages.flatMap((stage) => stage.techniques ?? []),
    ]);
  }

  /**
   * Solved puzzles.
   *
   * @returns {readonly Puzzle[]} Solved puzzles.
   */
  solved(): readonly Puzzle[] {
    return filterPuzzles(this.#puzzles, { status: Status.Solved });
  }

  /**
   * Puzzles still open.
   *
   * @returns {readonly Puzzle[]} Puzzles still open.
   */
  unsolved(): readonly Puzzle[] {
    return filterPuzzles(this.#puzzles, { status: Status.Unsolved });
  }

  /**
   * Puzzles whose public key is known.
   *
   * @returns {readonly Puzzle[]} Puzzles whose public key is known.
   */
  withPubkey(): readonly Puzzle[] {
    return filterPuzzles(this.#puzzles, { withPubkey: true });
  }

  /**
   * How many puzzles the collection holds.
   *
   * @returns {number} How many puzzles the collection holds.
   */
  count(): number {
    return this.#puzzles.length;
  }

  /**
   * How many are solved.
   *
   * @returns {number} How many are solved.
   */
  solvedCount(): number {
    return this.solved().length;
  }

  /**
   * How many are still open.
   *
   * @returns {number} How many are still open.
   */
  unsolvedCount(): number {
    return this.unsolved().length;
  }
}

/** The digits of a puzzle number as its identifier spells them: no sign, no leading zero. */
const PUZZLE_NUMBER = /^(?:0|[1-9]\d*)$/;

/**
 * A collection addressed by string names, `decred-janus` or `zden/decred-janus`. A query of
 * another type is a miss, not a `TypeError`.
 */
export class NamedCollection extends Collection<string> {
  protected override idFor(query: string): string | undefined {
    if (typeof query !== "string") {
      return undefined;
    }
    return query.includes("/") ? query : `${this.key}/${query}`;
  }
}

/**
 * A collection addressed by puzzle numbers, `71`, `"71"` or `"bits/71"`. Only that spelling
 * resolves: `Number()` would read `"0x47"`, `" 71 "` and `"71.0"` as 71 and `"7e1"` as 70.
 */
export class NumericCollection extends Collection<number | string> {
  protected override idFor(query: number | string): string | undefined {
    const number = typeof query === "string" ? this.#numberOf(query) : query;
    return typeof number === "number" && Number.isSafeInteger(number) && number >= 0
      ? `${this.key}/${number}`
      : undefined;
  }

  /**
   * Reads the number off `71` or `bits/71`, and nothing off any other spelling.
   *
   * @param {string} query - Query in the collection's own terms.
   * @returns {number | undefined} The puzzle number, or `undefined` for any other spelling.
   */
  #numberOf(query: string): number | undefined {
    const prefix = `${this.key}/`;
    const digits = query.startsWith(prefix) ? query.slice(prefix.length) : query;
    return PUZZLE_NUMBER.test(digits) ? Number(digits) : undefined;
  }
}

/** A collection holding one puzzle whose ID equals the collection key. */
export class SingletonCollection extends Collection<void | string> {
  /**
   * Builds a singleton collection and rejects anything that isn't one.
   *
   * @param {string} key - The collection key.
   * @param {Party} author - The collection author.
   * @param {CollectionOptions} options - The singleton puzzle, shared hints and shared techniques.
   */
  constructor(key: string, author: Party, options: CollectionOptions) {
    super(key, author, options);
    const only = this.all()[0];
    if (this.count() !== 1 || only?.id() !== key) {
      throw new TypeError(`Singleton collection ${key} must contain exactly its canonical puzzle`);
    }
  }

  protected override idFor(query: void | string): string | undefined {
    return query === undefined || query === "" || query === this.key ? this.key : undefined;
  }
}
