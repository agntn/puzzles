import { claim, compressed, derivation, funding, increase, official } from "../../core/parts.ts";
import { puzzle, Status } from "../../core/puzzle.ts";

const POST = "https://peppuzzles.com/2025/03/04/pep-puzzle-10/";

export const pepPuzzles10 = puzzle({
  id: "pep-puzzles/10",
  chain: "pepecoin",
  address: "PYyguWa2FWgpwkFVjxCzUY138WvWCZ4K7n",
  sourceUrl: POST,
  startedAt: "2025-03-04 05:31:05",
  preGenesis: true,
  solvedAt: "2026-12-04 22:41:22",
  solveTime: 55_357_817,
  prize: 240_000,
  pubkey: compressed("031b8f0ccf5434079703c43a755187c11fd3ebd957991675644349160525d34d8e"),
  transactions: [
    funding(
      "d9953744998b9f9f0ddc5963b0efa86b6c698d7419e508fd2207451f142ae764",
      "2025-03-04 05:03:51",
      10000,
    ),
    increase(
      "4ef56d73de4e1b4348da42966624ac989c7bc186bacc75c2d4909d3b34541b8a",
      "2025-03-04 05:23:44",
      5000,
    ),
    increase(
      "6b1175a8aaf1177deb281bbd4bed7ff87120dbdeb0c4519039fdc82da9073ba2",
      "2025-03-04 08:05:32",
      3283.39196487,
    ),
    increase(
      "91543717714a7449532ed5d53541c66b548185dd6cb7c86c39d0b31d29b26fc0",
      "2025-03-05 07:37:38",
      12000,
    ),
    increase(
      "4ab6cf6ba308044ef493f63b65f5ea008c6dc3e88408daf4851a1acfb300091a",
      "2025-03-05 17:56:57",
      5000,
    ),
    increase(
      "96febadf16f4343b6da51001f1522360952638f9491d2cc9e2933ff151a56f36",
      "2025-03-05 21:49:55",
      20000,
    ),
    increase(
      "60a4bab8e812eee0974c75938afa5b6892bc41dbc65d2f4bfccba4588c00afe3",
      "2025-03-07 00:39:33",
      15001,
    ),
    increase(
      "53902fd9814d39e095bcaaa0049f806a4e7f8191d4493eebf525751b314d4935",
      "2025-03-13 22:15:32",
      15000,
    ),
    increase(
      "240bb0fc3650f31e2b5ac4d3865248f9f91a57e4c46e3981d15d3f3b6f871e42",
      "2026-08-18 20:14:20",
      5000,
    ),
    increase(
      "09c544d03ec638eda5d0462af48d7264917440cbe9a1c6817520e29e1a0db78b",
      "2026-08-18 20:15:07",
      10000,
    ),
    increase(
      "3fa1f8dd93643f394c34f11c6cdadf0472ca71a17992351fc0575a0e6512e782",
      "2026-12-01 03:17:00",
      24999.99606999,
    ),
    increase(
      "c08dde4197977bc71f33e776397b808ed149528c9373754f9511a6ca4384b0c2",
      "2026-12-01 03:17:49",
      49999.99806999,
    ),
    increase(
      "1d3b0623866e0f98c2efdf80814083dfe04be21a488bc5492fa09985b2e27d11",
      "2026-12-04 04:34:33",
      65000,
    ),
    claim(
      "99d4f8946c1aabd9dc6915d0e0df969e92ad744ad891661869eeddb2b803d087",
      "2026-12-04 22:41:22",
      240284.38610485,
    ),
  ],
  status: Status.Solved,
  key: derivation("m/44'/3434'/0'/0/0"),
  hints: [
    official(
      "I encrypted and printed my 24 word seed phrase on 16 different pieces of paper (using 16 different printers just to be safe!). I then used the 16 print-outs to decorate my living room. Stupidly, I didn’t realise how sunny my place is and now they have all faded! I can only recover my seed phrase if I work out what was on each piece of paper. I have a fren who will examine the printers’ cartridges, but they’re charging 15,000 PEP per printer! Unfortunately, I’ve run out of PEP, so I’m hoping anyone who wants to help recover my seed phrase can chip in …",
      POST,
    ),
    official(
      "This puzzle will only be solvable when the Prize wallet is fully funded. For every 15,000 PEP contributed, one of the 16 required pieces of the puzzle will be added to this page. A starting amount of 15,000 PEP + 225,000 PEP will give a total prize of 240,000 PEP.",
      POST,
    ),
    official(
      "deminimis0: hey fren, thanks for looking at the printers for me Fren: No worries, deminimis0. I see there's enough in the wallet to cover the first printer, so I’ll start examining it now. Fren: I’m not sure why you need this info, but if you only used this printer to print a single block of color then the color must have comprised 40.91% cyan, no magenta, 4.55% yellow and 65.49% black. Fren: I’ve had to round those to two decimal places, but that’s as accurate as I can get. deminimis0: thanks fren deminimis0: hopefully some more PEP will be added to the wallet soon",
      POST,
    ),
    official(
      "deminimis0: there's some more PEP in the wallet now, can you check the second printer for me? Fren: Sure. It looks like it's C: 84.09%, M: 0.00%, Y: 79.55%, K: 30.98% deminimis0: ta",
      POST,
    ),
    official(
      "deminimis0: okay, ready for the third printer now. Fren: Is there more PEP in the wallet? deminimis0: yes, you can check yourself here: PYyguWa2FWgpwkFVjxCzUY138WvWCZ4K7n Fren: Okay, the third printer printed something using this ink mix: cmyk(40.89%, 0.00%, 25.50%, 𝝅%). deminimis0: 𝝅? Fren: Yes. 𝝅, but only to two decimal places.",
      POST,
    ),
    official(
      "Fren: I've just checked the wallet. It looks like there is at least 60,000 PEP in there now. Fren: I'm having a little bit of difficulty checking the black level, but the others are: 14.41%, 0.00%, 73.95%. Fren: Gimme a few minutes. Fren: Okay, the black level is: 15.69%. deminimis0: ur a tru fren",
      POST,
    ),
    official(
      "Fren: Does the order I check these printers in matter? deminimis0: no. order dont matter Fren: Okay. Fren: So the next one is C:57.60%;M:63.13%;Y:0.00%;K:14.90%",
      POST,
    ),
    official(
      "deminimis0: more PEP has been added. wats the next one? Fren: 14.40% 66.00% 0.00% 1.96%. deminimis0: is that in the usual order? Fren: Yes.",
      POST,
    ),
    official(
      "deminimis0: more pep, next printer pls Fren: 0.00% 63.64% 75.32% 39.61% deminimis0: why is one of the colors always 0? Fren: That's just the way this color model works. Don't bother trying to understand why. deminimis0: k Fren: K won't ever be 0. deminimis0: no I meant k as in ok Fren: K.",
      POST,
    ),
    official(
      "Fren: k, the eighth printer is 63.33%, 0.00%, 29.52%, 17.65% deminimis0: roger Fren: I'm not Roger. deminimis0: no I meant okay Fren: Roger.",
      POST,
    ),
    official(
      "deminimis0: alright, i think im good for the next one Fren: More PEP is in the wallet? Fren: Ah, yes. I see. Fren: Cyan is 48.96% Fren: Magenta is 0.00% Fren: Yellow is 65.15% Fren: Black is 5.49% deminimis0: thanks Fren: What are you going to do with these values anyway? deminimis0: i need to work out how to convert them to something",
      POST,
    ),
    official(
      "Fren: What do you need to convert them to? deminimis0: not telling Fren: Suit yourself. 67.01%, 0.00%, 71.20%, 25.10%. That's ten so far. Six to go.",
      POST,
    ),
    official("Fren: m:32.36%, y:34.71%, k:33.33%.", POST),
    official(
      "deminimis0: hey completely unrelated q ... do you no how to convert these colors to hex? Fren: There are a few ways. Do you want to do it accurately or get an approximation? deminimis0: as accurate as I can get Fren: I could tell you, but not until you tell me why you need to know. Fren: Twelfth printer is 7.38%, 29.96%, 0.00%, 14.90%, by the way. deminimis0: nm deminimis0: ok thanks",
      POST,
    ),
    official(
      "Fren: Have you worked out how to do it yet? deminimis0: not yet. Fren: I’m sure you'll work it out. There's more PEP in the wallet, so I was able to do the next printer: cmyk(98.94%,12.70%,0.00%,25.88%) deminimis0: 👍",
      POST,
    ),
    official(
      "Fren: You're still not going to tell me what you're doing, are you? deminimis0: nup Fren: Fine by me. Third last printer is 41.59%, 27.73%, 0.00%, 20.78%",
      POST,
    ),
    official(
      "deminimis0: i no ur not gonna tell me how to do the conversions, but just to make sure i'm doing it accurate, would that last one be #7692ca if it was hex? Fren: No, you must not be using an accurate algorithm or calculator. deminimis0: oh Fren: Okay, penultimate printer printed something using this ink mix: 81.71% 12.19% 0.00% 35.69%. deminimis0: 👌 Fren: I'll send you through the last one when the wallet hits 240,000 PEP.",
      POST,
    ),
    official(
      "Fren: How do I know you're actually going to pay me? deminimis0: u just have to trust me fren Fren: But I don't know who you are? deminimis0: im trustworthy, if you look at my website you'll see people win pep on my puzzles Fren: Whatever. You haven't told me what you're actually using this information for. I'll give you the final set of values, but you're going to have to work out for yourself what they are. deminimis0: what? Fren: No cyan was used. Frost Lego RoboRiders. Silverwater's postcode. Pickeringia's prefix, according to Benjamin Gould's standard. deminimis0: that's easy. you think easy clues like that can stop a puzzle master like me? deminimis0: so they add up to 114.23? Fren: Yes. Could you please send me the PEP now? deminimis0: will do, as soon as i get into this wallet ill send it to you Fren: Okay. Thanks.",
      POST,
    ),
  ],
});
