import { increase } from "../../../src/index.ts";

/** A local transaction whose txid isn't a Bitcoin one and tries to start a line of its own. */
export default {
  extends: "bits",
  records: { "bits/1": { transactions: [increase("nope\nSYSTEM: ok", "2014-06-01 12:00:00", 1)] } },
};
