import { increase } from "../../../src/index.ts";

/** A base64url txid that differs from a recorded weave/1 one only in letter case. */
export default {
  extends: "weave",
  records: {
    "weave/1": {
      transactions: [
        increase("yD0DrtrEzTg3K9HCxQY5fKgnng4S9ShH2WYmObFTLmo", "2019-05-22 10:27:24", 1),
      ],
    },
  },
};
