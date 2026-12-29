import { Collection } from "./collection.ts";
import type { AnyCollection } from "./registry.ts";

/**
 * Whether a value is a non-null, non-array object.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} `true` for a non-null, non-array object.
 */
export function isObject(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Every method a base class declares, which a lookalike from another package copy must also have.
 *
 * @param {object} prototype - The base's prototype.
 * @returns {string[]} The method names.
 */
export function methodsOf(prototype: object): string[] {
  return Object.getOwnPropertyNames(prototype).filter((name) => name !== "constructor");
}

/**
 * Whether a value has every method in `methods`.
 *
 * @param {Readonly<Record<string, unknown>>} value - The candidate.
 * @param {readonly string[]} methods - The required method names.
 * @returns {boolean} `true` when none is missing.
 */
export function hasMethods(
  value: Readonly<Record<string, unknown>>,
  methods: readonly string[],
): boolean {
  return methods.every((name) => typeof value[name] === "function");
}

/**
 * Whether a value looks like a collection. Shape, not class: the module may import another copy.
 *
 * @param {unknown} value - The candidate.
 * @returns {boolean} `true` for the full `Collection` shape.
 */
export function isCollection(value: unknown): value is AnyCollection {
  return (
    isObject(value) &&
    typeof value["key"] === "string" &&
    isObject(value["author"]) &&
    Array.isArray(value["hints"]) &&
    Array.isArray(value["techniques"]) &&
    hasMethods(value, methodsOf(Collection.prototype))
  );
}
