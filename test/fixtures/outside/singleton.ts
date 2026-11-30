import { puzzle } from "../../../src/index.ts";

/** Adds a second puzzle to a singleton, which can only answer it by its full id. */
export default {
  extends: "gsmg",
  puzzles: [
    puzzle({
      id: "gsmg/extra",
      chain: "bitcoin",
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      sourceUrl: "https://example.com/gsmg-extra",
      startedAt: "2026-01-01 00:00:00",
    }),
  ],
};
