---
url: https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/
author: "u/AggressiveRip2915"
date: "2025-02-24"
archived: "2026-12-28"
archive_url: https://web.archive.org/web/20250301122211/https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/
archive_date: "2025-03-01T12:22:11Z"
archive_content: unverified
screenshot_sha256: 641552c8316648cc058e3dfda077b3a90e6d572f667e72b2f2b32d1ae12f427c
---

# WRITEUP: ⱣEP Puzzle 2 by deminimis0 [SPOILERS]

[Original post](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/) by u/AggressiveRip2915 on r/pepecoin, 2025-02-24 16:27:39 UTC.

## Historical provenance

On December 28, 2026 the Wayback Machine's availability service listed a [March 1, 2025 capture at 12:22:11 UTC](https://web.archive.org/web/20250301122211/https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/) and an [old Reddit capture from March 2 at 10:33:09 UTC](https://web.archive.org/web/20250302103309/https://old.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/). Both replays timed out. The index confirms the dates only.

The post comes from an [Arctic Shift lookup](https://arctic-shift.photon-reddit.com/api/posts/ids?ids=1ix62uk,1j0kq8t) saved on December 3, 2026. The comments come from [PullPush](https://api.pullpush.io/reddit/search/comment/?link_id=t3_1ix62uk&size=100), read on December 28, 2026. The 17 comments include one marked `[removed]`. The transcript expands the spoilers.

## Transcript

> Henlo frens, this is my writeup for PEP Puzzle 2 by u/deminimis0 on [https://peppuzzle.tiiny.site/](https://peppuzzle.tiiny.site/) . I'd like to preface that this was my experience of solving the puzzle; This is not the only way, so feel free to use whatever tools/methods you like.
>
> Walkthrough portions of this post are spoiler blocked in case anyone wants to attempt the challenge themselves using only the hints I provide.
>
> **Step 1 - Decrypting the first layer**
>
> Hint: I've been fiddling with _**Morse Code since the Apr-May 1960 edition of ACA's The Cryptogram**_. _**Perseverance**_ is the KEY.
>
> The description of the challenge reveals 2 key details required to decrypt:
>
> 1. The type of encryption - Fractionated Morse
> 2. The decryption key - Perseverance
>
> Using this information alongside [https://www.dcode.fr/fractionated-morse](https://www.dcode.fr/fractionated-morse), I was able to decrypt the **first layer** of the ciphertext which gave me the following output:
>
> CURIOCESAREVENNEEVIDEEVINSEUSETHEIDESNDJGQAPXHXCVIWGDJVWIWXHJHTETEHDCUXGTXAIRHANLLTMKTSDACPVKSHJVIYIOQEJKUXGIEVOACZWUJUPNRZWXRMRKJLLLYIBJUOFTTBPRGNVFAQSFOVWDVZZJMVWPWMBIODSVWPWMFISFSACLDNOJCPCYSLDGGHQMDYEPJCSKWMDHEPJDQHSEEFMNKXPHSEEVWPWBLNBIWJPZJZCEMRMVWNKKQKFTTQJFKFVBKCIIBHAMRUTWJYAYSZCTKFVLGLDGGHQPILDVWBJAMVUPJPREIOATLOTBTMRUTWJYUACJRRRCGVWPWEIOANRZJLDZJOANRZJLDXORAFVLGLDDIXJNRZJLDYTKJPILDPJCSAMWWSWZSOXKJMDTKPJDQHWMDYRZYNPUTOWBTZCNNAMWHJPZJZCIFEOLALGZCYZSVRWSUMBIODSPJOTJTIODSLDKUPPIODSVVYSZCIFEOLAYSZCOCRMJXZYNPUTPMFKJPNIUTWJYUACPPJSPFZPAMZZRRLGFMNKXPHWDEEQBPDQBMDUAYAY
>
> **Step 2 - Decrypting the second layer**
>
> Hint: This one is a bit tricky, try to see if you can recognize any legible text from the output of the first step (it is not in English).
>
> (There's probably a better way of doing this) The first 37 characters of the decrypted text from Step 1 looks like something that can be understood:
>
> CURIOCESAREVENNEEVIDEEVINSEUSETHEIDES
>
> Split up:
>
> CURIO CESAR EVEN NE EVIDEEVINSE USE THE IDES
>
> Translating this from Latin to English gives: "**COURT CESAR EVEN IF IT WAS EVIDENCE TO USE THE IDS**". The translation is not perfect but it is referring to "The Ides of March" which was the day where Julius Caesar was assassinated (March **15**, 44 BCE).
>
> This hints to the fact that this ciphertext is encoded using a **Caesar Cipher** where the letters were **shifted by 15 places from its original value.** Therefore, to decode, shift the ciphertext back by 15 letters.
>
> example: A (1st letter) + 15 (letters) = P (16th letter)
>
> [https://cryptii.com/pipes/caesar-cipher](https://cryptii.com/pipes/caesar-cipher) was used to decode this ciphertext. The output from this step is
>
> NFCTZNPDLCPGPYYPPGTOPPGTYDPFDPESPTOPDYOURBLAISINGTHROUGHTHISUSEPEPSONFIREILTCSLYWWEXVEDOLNAGVDSUGTJTZBPUVFIRTPGZLNKHFUFAYCKHICXCVUWWWJTMUFZQEEMACRYGQLBDQZGHOGKKUXGHAHXMTZODGHAHXQTDQDLNWOYZUNANJDWORRSBXOJPAUNDVHXOSPAUOBSDPPQXYVIASDPPGHAHMWYMTHUAKUKNPXCXGHYVVBVQEEBUQVQGMVNTTMSLXCFEHUJLJDKNEVQGWRWORRSBATWOGHMULXGFAUACPTZLEWZEMEXCFEHUJFLNUCCCNRGHAHPTZLYCKUWOKUZLYCKUWOIZCLQGWRWOOTIUYCKUWOJEVUATWOAUNDLXHHDHKDZIVUXOEVAUOBSHXOJCKJYAFEZHMEKNYYLXHSUAKUKNTQPZWLWRKNJKDGCHDFXMTZODAUZEUETZODWOVFAATZODGGJDKNTQPZWLJDKNZNCXUIKJYAFEAXQVUAYTFEHUJFLNAAUDAQKALXKKCCWRQXYVIASHOPPBMAOBMXOFLJLJ
>
> Remove the first 37 characters since we want only the private key info, not any hints from the puzzle:
>
> YOURBLAISINGTHROUGHTHISUSEPEPSONFIREILTCSLYWWEXVEDOLNAGVDSUGTJTZBPUVFIRTPGZLNKHFUFAYCKHICXCVUWWWJTMUFZQEEMACRYGQLBDQZGHOGKKUXGHAHXMTZODGHAHXQTDQDLNWOYZUNANJDWORRSBXOJPAUNDVHXOSPAUOBSDPPQXYVIASDPPGHAHMWYMTHUAKUKNPXCXGHYVVBVQEEBUQVQGMVNTTMSLXCFEHUJLJDKNEVQGWRWORRSBATWOGHMULXGFAUACPTZLEWZEMEXCFEHUJFLNUCCCNRGHAHPTZLYCKUWOKUZLYCKUWOIZCLQGWRWOOTIUYCKUWOJEVUATWOAUNDLXHHDHKDZIVUXOEVAUOBSHXOJCKJYAFEZHMEKNYYLXHSUAKUKNTQPZWLWRKNJKDGCHDFXMTZODAUZEUETZODWOVFAATZODGGJDKNTQPZWLJDKNZNCXUIKJYAFEAXQVUAYTFEHUJFLNAAUDAQKALXKKCCWRQXYVIASHOPPBMAOBMXOFLJLJ
>
> **Step 3 - Decrypting the third layer**
>
> Hint: The decryption key is in plaintext in the output from the previous step.
>
> Notice the first sentence from the previous output: **YOURBLAISINGTHROUGHTHISUSEPEPSONFIRE.** The key to decrypt this next layer is **PEPSONFIRE** but what is the encryption? Remove the string YOURBLAISINGTHROUGHTHISUSEPEPSONFIRE to be able to correctly identify the ciphertext that follows.
>
> [https://www.boxentriq.com/code-breaking/cipher-identifier](https://www.boxentriq.com/code-breaking/cipher-identifier) This tool will help identify unknown ciphers.
>
> After inputting the output from the last step into the tool above, the cipher identifier determined that the most likely cipher used to encrypt the private key was a **Vignère Cipher** (a type of substitution cipher).
>
> [https://cryptii.com/pipes/vigenere-cipher](https://cryptii.com/pipes/vigenere-cipher) This tool will help decode Vignère Ciphers
>
> The output after decrypting:
>
> THEKEYTOFAIRPLAYISPROOFOFWORKLFRQQDGKYIHYGSNGSVQLGSENFOIPOFSUPXCRMLWNILYCGSDGTMMKCSWSXFMGCSWSFYGUGMCSWSFCGYIMHYSZGLHISWFOSZZDFWPXFAWFVPICPXOAWFWNFYHYMIUGQMFYHYCSWSUILHLQQLGFSZCSUGCSUGDNILWNXFMGYSZQFCPXOWFOSZZDFWFOSZRQIPSCSZZDFWSCSZCSUGYSYOWFWNXFMGWFVPIPFOSZZDFQHYCOPXFACSWSXFMGQLGFSZSGMGQLGFSZQLPGIPSCSZWFVPQLGFSZRQIPSCSZWFVPYSZQZSGOHUIPPXAGWFWNFCPXFNGUGMSZRQIPGYGKYSZBQLGFSZGLHISWSCSZWFVPYSZQFYGUGMWFVPCQGUGMSZRQIMGUGMCRFOSZGLHISWFOSZMIUGQTGUGMSZSGMGQLGFSZZDFQHYIMHYSZGLHISWPXOAMIUGQMFCGYLMILWNZSGOHUHU
>
> **Step 4 - Decrypting the fourth layer**
>
> Hint: The decryption key is once again written in plaintext from the output from last step.
>
> The first sentence from the output contains the hint to the key and cipher used: **THEKEYTOFAIRPLAYISPROOFOFWORK**
>
> The key is **PROOFOFWORK**
>
> The cipher is the **PlayFair Cipher** (you can determine this by removing the plaintext from the ciphertext and then reanalyzing it using the Cipher Identifier)
>
> [https://www.boxentriq.com/code-breaking/playfair-cipher](https://www.boxentriq.com/code-breaking/playfair-cipher) This tool will help decode Playfair Ciphers
>
> Decrypting the ciphertext using the decryption tool and the key yields:
>
> IWONTBEASCIXINGANYTHINGMOREFROMYOUAFTERTHISFINALSTEPFIFTYONEFIFTYSEVENFIFTYFIVESIXTYEIGHTFORTYTWOFOURCFOURCFOURBFORTYSIXSEVENTYSIXFIFTYEIGHTTHIRTYFIVEFIVEATHIRTYONESIXTYFOURFORTYTWOFORTYONEFIFTYTWOFIFTYFIVESIXFFORTYONEFOUREFORTYTWOSIXBFOURCFIFTYONETHIRTYNINETHIRTYTHREEFIFTYFOURTHIRTYONEFIFTYFOURSIXTYTHREXEFOURAFORTYFOURSEVENTYONEFIVEASIXDTHIRTYEIGHTFIFTYFOURSIXTYSEVENFOURBSEVENTYONESEVENAFORTYEIGHTFORTYSEVENSEVENTYNINETHIRTYTWOSIXESIXTYEIGHTFOURBSEVENTYFIVETHIRTYTHREXEX
>
> **Step 5 - The Private Key**
>
> Hint: The output the last step is entirely in plaintext. One portion is the instructions, the other is the private key.
>
> The output of the previous step begins with: **IWONTBEASCIXINGANYTHINGMOREFROMYOUAFTERTHISFINALSTEP**
>
> "I Wont be **ASCI-ing** anything more from you after this final step". This is hinting to encode the rest of the message using ASCII format. The rest of the message spells out a series of hexadecimal numbers which need to be converted to ASCII format before revealing the final private key.
>
> Typing out the hexadecimal numbers gives:
>
> 51 57 55 68 42 4C 4C 4B 46 76 58 35 5A 31 64 42 41 52 55 6F 41 4E 42 6B 4C 51 39 33 54 31 54 63 4A 44 71 5A 6D 38 54 67 4B 71 7A 48 47 79 32 6E 68 4B 75 33
>
> [https://www.binaryhexconverter.com/hex-to-ascii-text-converter](https://www.binaryhexconverter.com/hex-to-ascii-text-converter) Use this tool to convert Hex to ASCII. The output:
>
> QWUhBLLKFvX5Z1dBARUoANBkLQ93T1TcJDqZm8TgKqzHGy2nhKu3
>
> That is the private key which is required to import into Pepecoin Core wallet.
>
> Huge thanks to u/deminimis0 for creating this awesome challenge!
>
> **Resources used:**
>
> - [https://www.boxentriq.com/code-breaking/cipher-identifier](https://www.boxentriq.com/code-breaking/cipher-identifier) \- Cipher identifier tool
> - [https://www.dcode.fr/fractionated-morse](https://www.dcode.fr/fractionated-morse) \- Fractionated morse decoder
> - [https://cryptii.com/pipes/caesar-cipher](https://cryptii.com/pipes/caesar-cipher) \- Caesar cipher decoder
> - [https://cryptii.com/pipes/vigenere-cipher](https://cryptii.com/pipes/vigenere-cipher) \- Vignere cipher decoder
> - [https://www.boxentriq.com/code-breaking/playfair-cipher](https://www.boxentriq.com/code-breaking/playfair-cipher) \- Playfair cipher decoder
> - [https://www.binaryhexconverter.com/hex-to-ascii-text-converter](https://www.binaryhexconverter.com/hex-to-ascii-text-converter) \- Hex to ASCII converter

## Comments

**u/AutoModerator**, 2025-02-24 16:27:39 UTC, [mejg9x8](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejg9x8/):

> Hi, welcome to r/Pepecoin! You may have joined this subreddit thinking it was for the [PEPE](https://coinmarketcap.com/currencies/pepe/) token on Ethereum. This subreddit is for the new fairly-launched Pepecoin blockchain, launched Jan. 30th, 2024. The official website for Pepecoin is [Pepecoin.org](https://pepecoin.org)
>
> To understand what Pepecoin is and why we created it, we highly recommend reading the official [announcement](https://www.reddit.com/r/pepecoin/comments/1aeph8c/announcing_pepecoin/). We welcome
> all holders of all other Pepe cryptocurrencies with open arms. You are free to enjoy the PEPE token pump and also join our community and watch the Pepecoin project grow. All that we ask are that
> posts on this subreddit be about the layer 1 blockchain Pepecoin.
>
> _I am a bot, and this action was performed automatically. Please [contact the moderators of this subreddit](https://www.reddit.com/message/compose/?to=/r/pepecoin) if you have any questions or concerns._

**u/elPepeLeCrepe**, 2025-02-24 16:31:00 UTC, [mejgz3a](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejgz3a/):

> Nice work!

**u/The_Scorpion15**, 2025-02-24 16:35:20 UTC, [mejhvt1](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejhvt1/):

> I literally had this idea in my head /s
>
> Good job!

**u/Alternative_Cut2421**, 2025-02-24 16:45:40 UTC, [mejk2fq](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejk2fq/):

> I got as far as pepsonfire. Lol

**u/SuperLions**, 2025-02-24 17:06:28 UTC, [mejokrq](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejokrq/):

> all very cool but I'm pretty sure it's not:
> CURIO CESAR EVEN NE EVIDEEVINSE USE THE IDES
>
> but:
> CURIO CESARE VENNE E VIDE E VINSE - [https://global.oup.com/us/companion.websites/9780197651346/res/ex/ch4/1/](https://global.oup.com/us/companion.websites/9780197651346/res/ex/ch4/1/)
>
> which is part of the Handel's opera piece linked above and latin for "Curio Cesar came, saw and won".
> It's based on Caesar quote "Venni, Vidi e Vici" as recorded by Plutarch when announcing his swift victory against Pharnaces II of Pontus at the Battle of Zela.
>
> very cool nonetheless!

**u/AggressiveRip2915**, 2025-02-24 17:23:26 UTC, reply to [mejokrq](https://www.reddit.com/r/pepecoin/comments/1ix62uk/comment/mejokrq/), [mejs7r5](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejs7r5/):

> Oh i seeeee. yeah that part of the puzzle was still a bit iffy for me lol. I'm glad you pointed this out :)

**u/Capybara_lvl1**, 2025-02-24 17:17:40 UTC, [mejqz9p](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejqz9p/):

> Nice congrats!

**u/Accomplished_Dig6097**, 2025-02-24 17:21:59 UTC, [mejrwjp](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejrwjp/):

> I was way off! 😅 Congrats!

**u/trynnafinnagetrich**, 2025-02-24 17:38:18 UTC, [mejvf2y](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mejvf2y/):

> Great job! 🐸🙏

**u/Schijtebrij**, 2025-02-24 21:35:30 UTC, [mela4i7](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mela4i7/):

> Thats very cool, congrats and thanks for sharing.

**u/vdubbin74**, 2025-02-25 00:11:21 UTC, [mem56oe](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mem56oe/):

> Wow

**u/MountainIcy8084**, 2025-02-25 02:23:47 UTC, [memt8h2](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/memt8h2/):

> Aw snap I was JUST going to write this!

**u/noyesfuck000**, 2025-02-25 04:56:39 UTC, [menhvie](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/menhvie/):

> Damn wtf!? You got a cyber or maths background?

**u/AggressiveRip2915**, 2025-02-25 15:53:58 UTC, reply to [menhvie](https://www.reddit.com/r/pepecoin/comments/1ix62uk/comment/menhvie/), [mepvp6w](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mepvp6w/):

> Cyber background fren

**u/noyesfuck000**, 2025-02-25 23:43:52 UTC, reply to [mepvp6w](https://www.reddit.com/r/pepecoin/comments/1ix62uk/comment/mepvp6w/), [meslwsl](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/meslwsl/):

> Yeah this entire post brought me back to my uni days

**[deleted]**, 2025-02-25 15:31:50 UTC, [mepr6mo](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/mepr6mo/):

> [removed]

**u/ravenravener**, 2025-02-25 18:57:16 UTC, [meqyfmv](https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/meqyfmv/):

> Damn, I took the fractionated morse layer, as a programmer I didn't even think of googling an online converter and went hunting for a script instead. managed to decode it but it gave that long string and I was like nope that's not a private key, decryption failed, I give up. Didn't realize there were multiple layers like that, great job

## Screenshot

![Archived post and comments](aggressiverip2915-2025-02-24.png)

Chromium rendered the [archived text](../README.md#reddit-captures) offline, not the Reddit page.
