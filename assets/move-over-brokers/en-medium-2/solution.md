# en-medium-2: the key in Figure 9

Somebody emptied this lot on January 10, 2021 and never said how. The [claim](https://mempool.space/tx/1c6720389ded6f3d94d717a7630e6d518ee35840fefea135b48e60217605493c) is all they left.

## Who worked it out?

[floflo777](https://github.com/floflo777/open-crypto-puzzles/tree/main/2-mid-prizes/keir-finlow-bates-blockchain-book-600ksats) published the method on August 16, 2026: a 16 by 16 black and white bitmap in the book, read row by row, white cells as 1. The key wasn't printed. We followed that method the next day and tried every value for the column missing from our copy. On September 1 floflo777 published the same missing bits.

## The grid

It's Figure 9, "Grid representation of a SHA-256 hash output". 256 cells, 256 bits, one private key. Our copy of the figure stops after 15 columns:

```text
011011100100101
011001001010110
001110001111101
010000011111001
110011101000110
111111000001000
100011011101101
010000100011000
100001111001010
010000101100100
100110101010100
010000011101111
110110100100011
110101110111111
110101011111001
110110011101100
```

## What about the last column?

Sixteen missing bits leave 65,536 keys. Too many? Not for a computer. Build each one and compare its uncompressed address with the lot. One matches, with this last column from top to bottom:

```text
1011100101101000
```

That's `0xb968`.

## The key

```text
6e4b64ac38fb41f3ce8dfc108dda4231879442c99aa941deda47d77ed5f2d9d8
```

Its uncompressed public key is the one the 2021 claim revealed, and it gives the address of the lot:

```text
1QFafw3weoWTRQhiLafRw2eyWbVmES6wfJ
```

The prize is gone, so don't send anything there. The payout address and the solve time on the record belong to the winner.
