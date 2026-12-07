import { pathToFileURL } from "node:url";

/* OMP's module loader, stood in for by Node's own `import()`. */
export async function loadLegacyPiModule(path: string): Promise<unknown> {
  return import(pathToFileURL(path).href);
}
