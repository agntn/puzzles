import { community } from "../../../src/index.ts";

/** Adds a hint to the record that serializes itself. */
export default {
  extends: "serializer",
  records: { "serializer/one": { hints: [community("Made up", "https://example.com/s")] } },
};
