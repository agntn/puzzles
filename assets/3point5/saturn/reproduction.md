# Saturn: solved again after the claim

Somebody else won this one. Their [claim](https://blockchair.com/bitcoin-cash/transaction/b6f27efef50847f3128b4fc25c8fb857a7da1ae282cfb495665679e46dc64197) confirmed on January 1, 2027 at 19:13:08 UTC. We got the same wallet at 19:23 UTC from [the original PNG](./puzzle.png), without the winner's answer.

## What's in the picture?

Read the lowest bit of every red, green and blue value, row by row from the top left, and pack the bits into bytes, highest bit first. The first four bytes are `LSB1`. The next four hold the length, 101. Then comes the message:

```text
Donkey awake game trick outside arrow edit drink chest juice music success
CALL WITH MIND AND GARBAGE
```

## Why isn't that the answer?

All twelve words are on the BIP39 list, but the checksum fails and the phrase opens a different, wrong address. In the second line only `call`, `mind` and `garbage` are BIP39 words. Put them in place of three of the twelve:

| Word | In the picture | In the wallet |
| ---- | -------------- | ------------- |
| 3    | `game`         | `call`        |
| 4    | `trick`        | `garbage`     |
| 10   | `juice`        | `mind`        |

Why these three positions? We found no clue. There are 1,320 ways to place three words among twelve, so we tried them and compared the address.

## The wallet

```text
donkey awake call garbage outside arrow edit drink chest mind music success
```

The checksum passes. With no passphrase, `m/44'/145'/0'/0/0` gives the address printed on [Orbit](https://3point5.9vw04.workers.dev/):

```text
bitcoincash:qz2x477w57e7z2k7m9jznqfu0mw6cla7uqufyzfa9e
```

The prize is gone, so don't send anything there. The payout address and the solve time on the record belong to the winner.
