import { assets, digest, answer, claim, compressed, funding, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/09/pep-puzzle-17/";
const SOLUTION = "https://peppuzzles.com/solutions/";

export const pepPuzzles17 = puzzle({
  id: "pep-puzzles/17",
  chain: "pepecoin",
  address: "PuEtL6dpuRgk29Zya2Q1LNX1RzD9LFrGWw",
  sourceUrl: POST,
  startedAt: "2025-03-09 11:44:59",
  preGenesis: true,
  solvedAt: "2025-03-21 01:04:49",
  solveTime: 998_390,
  prize: 50_000,
  pubkey: compressed("0329ba3797c4839d151ce373f843afb02d989c84e3edcf8febbdaf577bbdb4929f"),
  transactions: [
    funding(
      "a33da5ccb63b44835a499485c43800d221b0ac0cc83c92ff51bfea13c8a42a5b",
      "2025-03-09 11:42:25",
      50000,
    ),
    claim(
      "450c8b4a665177123f9f5b4bdcc7a515c8452aafd53fd5e884e2cd68ac566c4b",
      "2025-03-21 01:04:49",
      50000,
    ),
  ],
  status: Status.Solved,
  assets: assets({
    hints: [
      "aflkjhaldfkjhalkj.jpg",
      "aflkjhlakjhdf.jpg",
      "gsdlkjhlkjh.jpg",
      "adflkjhlkjh.jpg",
      "adflkjhajkgh.jpg",
      "img_39a3f41b6636-1.jpeg",
      "alfkjhaldkjfh.jpg",
      "sdglkjhdafkljh.jpg",
      "gfjkhadlkfjhasd.jpg",
      "adsflkjhladfkjh.jpg",
      "flgkjhadflkj.jpg",
      "sfgljkhadlkjhf.jpg",
    ],
    digests: [
      digest(
        "aflkjhaldfkjhalkj.jpg",
        "e6690793d80ebc3365022955586a7b5d2273084922ede50fd5b93322ef7fe68f",
        {
          bytes: 177885,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/aflkjhaldfkjhalkj.jpg",
        },
      ),
      digest(
        "aflkjhlakjhdf.jpg",
        "1a418dd18e8dccc753a7f9754d1206b70d143429a856e2dbc4a927563908f695",
        {
          bytes: 271938,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/aflkjhlakjhdf.jpg",
        },
      ),
      digest(
        "gsdlkjhlkjh.jpg",
        "c41879664b983107013f5be6e4c6779cacdc2e682e52af1f9a52ffeb814f08ba",
        { bytes: 138029, url: "https://peppuzzles.com/wp-content/uploads/2025/03/gsdlkjhlkjh.jpg" },
      ),
      digest(
        "adflkjhlkjh.jpg",
        "6a5dc730eae5eb78f282852f0a7b8181549a02a6e53bf31e4865ce809231a97a",
        { bytes: 221333, url: "https://peppuzzles.com/wp-content/uploads/2025/03/adflkjhlkjh.jpg" },
      ),
      digest(
        "adflkjhajkgh.jpg",
        "285587a6f23deefe991037d2db2ccdbbdd793b279d95bd689d613fcce2152078",
        {
          bytes: 271257,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/adflkjhajkgh.jpg",
        },
      ),
      digest(
        "img_39a3f41b6636-1.jpeg",
        "073cc0bd718c34c6e910b6215f2a509ae302797876a7bdd7986948647b476285",
        {
          bytes: 711645,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/img_39a3f41b6636-1.jpeg",
        },
      ),
      digest(
        "alfkjhaldkjfh.jpg",
        "effd17681250acedef53d9a5a6c737f28364b4b65588863dfbb5cafc3d17de03",
        {
          bytes: 170421,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/alfkjhaldkjfh.jpg",
        },
      ),
      digest(
        "sdglkjhdafkljh.jpg",
        "519c3be16a81f45f3b10390a7ba1a0129f967be36ac0fa43af3794c2fca2f639",
        {
          bytes: 206193,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/sdglkjhdafkljh.jpg",
        },
      ),
      digest(
        "gfjkhadlkfjhasd.jpg",
        "f05e2fc5a3c48914c96f1d27664b78fee0664db2842afb1cda11a936a9bb00b1",
        {
          bytes: 200406,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/gfjkhadlkfjhasd.jpg",
        },
      ),
      digest(
        "adsflkjhladfkjh.jpg",
        "dc112b03940712d6124202372279e36b8f64c7c71859593fbc487ca1a4f83c26",
        {
          bytes: 196823,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/adsflkjhladfkjh.jpg",
        },
      ),
      digest(
        "flgkjhadflkj.jpg",
        "3de73835d37a95ebc69c722cc14ead3aa2c430b6bdd9f065da45eb7c5c133517",
        {
          bytes: 192249,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/flgkjhadflkj.jpg",
        },
      ),
      digest(
        "sfgljkhadlkjhf.jpg",
        "95abac127df6704a58e384d33e9b678a97a39b4434f1eee5c99e84871a0ff25d",
        {
          bytes: 164596,
          url: "https://peppuzzles.com/wp-content/uploads/2025/03/sfgljkhadlkjhf.jpg",
        },
      ),
    ],
  }),
  hints: [
    official(
      "Solve to harvest entire Pepe coin crypto balance with deminimis0’s helpful clues.",
      POST,
      {
        answer: answer(
          "The opening letters give S, T, H, E, P, CO, CR, B, W, D, H, CL. The author suggests sword, toddler, coffee and cross for positions 1, 2, 6 and 7.",
          SOLUTION,
        ),
      },
    ),
    official(
      "this Puzzle been amended. There was previously an image of Pepe on a train. This image was incorrect. It has been replaced with the correct image – Pepe with a child.",
      POST,
    ),
  ],
});
