import { BitcoinPuzzle, NamedCollection, p2pkh, party } from "../../../src/index.ts";
import type { Address, PuzzleData } from "../../../src/index.ts";

/** A record with its own `toJSON`, which a hint wrapper would drop. */
class SerializedPuzzle extends BitcoinPuzzle {
  override id(): string {
    return "serializer/one";
  }

  override address(): Address {
    return p2pkh("1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH");
  }

  override sourceUrl(): string {
    return "https://example.com/serializer";
  }

  override startedAt(): string {
    return "2026-01-01 00:00:00";
  }

  override toJSON(): PuzzleData {
    return { ...super.toJSON(), status: "solved" };
  }
}

export default new NamedCollection("serializer", party("Serializer"), {
  puzzles: [new SerializedPuzzle()],
});
