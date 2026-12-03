import { claim } from "../../../src/index.ts";

/** Repeats the claim bits/1 already records. */
export default {
  extends: "bits",
  records: {
    "bits/1": {
      transactions: [
        claim(
          "3da9b8e4a9c056b22d4fd09784402fd1caab1ecf621ba074efc20dc03ff04277",
          "2013-01-10 02:54:44",
          0.03,
        ),
      ],
    },
  },
};
