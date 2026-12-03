/** A handwritten transaction on a day the calendar doesn't have. */
export default {
  extends: "bits",
  records: {
    "bits/1": {
      transactions: [
        {
          tx_type: "increase",
          txid: "00000000000000000000000000000000000000000000000000000000000000cc",
          date: "2014-02-30 12:00:00",
          amount: 0.001,
        },
      ],
    },
  },
};
