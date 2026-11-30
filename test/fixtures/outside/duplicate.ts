import { puzzle } from "../../../src/index.ts";

/** Adds a puzzle bits already holds. */
export default {
  extends: "bits",
  puzzles: [
    puzzle({
      id: "bits/1",
      chain: "bitcoin",
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      sourceUrl: "https://example.com/1",
      startedAt: "2026-01-01 00:00:00",
    }),
  ],
};
