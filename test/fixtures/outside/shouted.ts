import { funding } from "../../../src/index.ts";

/** The funding cipher-in-circles records, with its hex shouted in capitals. */
export default {
  extends: "cipher-in-circles",
  records: {
    "cipher-in-circles": {
      transactions: [
        funding(
          "0xE5A180447ACFDA5DBCC212FC37B062382D2D63DC8D17445B463F6633B23E2EFE",
          "2021-09-25 14:37:12",
          0.02,
        ),
      ],
    },
  },
};
