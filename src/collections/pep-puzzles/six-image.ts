import { assets, digest } from "../../core/parts.ts";

const url = "https://peppuzzles.com/wp-content/uploads/2025/03/puzzle6-final.png";
const file = "puzzle6-final.png";

export const sixImage = assets({
  puzzle: file,
  sourceUrl: url,
  digests: [
    digest(file, "6dc9e1400c138d6a3233a0726281584e41deb468af328e4741e8da29c722f1b5", {
      bytes: 2198,
      url,
    }),
  ],
});
