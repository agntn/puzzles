import { pathToFileURL } from "node:url";

/* OMP's module loader played by Node's `import()`, listing each path in a stubbed `ompLoads`. */
export async function loadLegacyPiModule(path: string): Promise<unknown> {
  (globalThis as { readonly ompLoads?: string[] }).ompLoads?.push(path);
  return import(pathToFileURL(path).href);
}
