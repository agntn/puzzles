import { afterEach, beforeEach, vi } from "vite-plus/test";
import { forgetFailedHosts } from "../../src/core/providers.ts";

/* Tests count the package's collections, not whatever this machine happens to load. */
Reflect.deleteProperty(process.env, "PUZZLES_COLLECTIONS");

/* Unit tests never reach the network. A provider call without a stub fails here. Live roundtrips live in test/live. */
beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => {
      throw new Error("Unexpected network request in unit test");
    }),
  );
});

/* A test that sent mempool.space to the bench would hand Blockstream the next test's first read. */
afterEach(() => {
  vi.unstubAllGlobals();
  forgetFailedHosts();
});

/* An extension factory in a checkout pins the asset commit for the whole worker, so the next file would link to it. */
afterEach(() => {
  Reflect.deleteProperty(globalThis, "__PUZZLES_COMMIT__");
});
