import { hex, NamedCollection, party, puzzle } from "../../../src/index.ts";

/** A collection no package ships, keyed by the private key 1 so verify has something to derive. */
export default new NamedCollection("outside", party("Outside"), {
  puzzles: [
    puzzle({
      id: "outside/first",
      chain: "bitcoin",
      address: "1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH",
      sourceUrl: "https://example.com/outside",
      startedAt: "2026-01-01 00:00:00",
      key: hex("0000000000000000000000000000000000000000000000000000000000000001", 1),
    }),
  ],
});
