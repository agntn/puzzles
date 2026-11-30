/** Collections from outside the package. Node only, since it reads paths. */

import { delimiter, resolve } from "node:path";
import { pathToFileURL } from "node:url";

/** Re-exported, so a caller importing this file by URL catches the class its graph throws. */
export { OutsideCollectionError } from "./core/errors.ts";

/**
 * Registers the modules `PUZZLES_COLLECTIONS` lists, in order. Without it nothing loads.
 *
 * @param {string | undefined} [list] - Module paths joined by the path delimiter.
 * @returns {Promise<void>} Once every module is registered.
 * @throws {OutsideCollectionError} Naming the first module that failed to load or extend.
 */
export async function loadOutsideCollections(
  list: string | undefined = process.env["PUZZLES_COLLECTIONS"],
): Promise<void> {
  const paths = (list ?? "")
    .split(delimiter)
    .map((path) => path.trim())
    .filter((path) => path !== "")
    .map((path) => resolve(path));
  if (paths.length === 0) {
    return;
  }
  const { addOutsideCollections } = await import("./core/extension.ts");
  await addOutsideCollections(paths.map((path) => [path, pathToFileURL(path).href] as const));
}
