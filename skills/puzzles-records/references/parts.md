# Parts

The constructors in `src/core/parts.ts`, exported from the package root too. They keep optional fields absent instead of empty, so build every address, key, transaction, asset, stage, party and hint with them.

An address is a string the factory reads on the record's `chain`. The builders below are for what a string can't carry: a published redeem or witness script, or a CashAddr the factory doesn't decode.

```ts
p2pkh(value, hash160?);
p2wpkh(value, hash160?);
p2wsh(value, witnessScript?); // the script a spend revealed, in hex
p2sh(value, hash160, redeemScript(hash, script)?);
standard(value, hash160?); // Ethereum, Arweave

compressed(value);
uncompressed(value);

funding(txid, date, amount);
increase(txid, date, amount);
decrease(txid, date, amount);
pubkeyReveal(txid, date, amount);
claim(txid, date, amount);
sweep(txid, date, amount);

assets({ puzzle, solution, hints, sourceUrl, digests });
digest(file, sha256, { bytes, url?, archive? }); // the shipped file's size and hash, with its source and capture when known
stage(name, about, { artifacts, solution?, used? }); // one stage in the author's order; about describes it, solution holds the published answer, and used lists techniques
artifact(name, url, file?); // what the author published for a stage; file is its copy under assets/<collection>/
party(name, { key, kind, aliases, about, addresses, profiles, facts }); // an author; a solver takes name, addresses, profiles
profile(name, url);
fact(text, source, { date? }); // one sentence a public page states about a party
official(text, source, { confirmation?, date?, answer? }?); // from the author
community(text, source, { confirmation?, date?, answer? }?); // from anyone else, right or not
confirmation(url, description?); // optional, an archive or the author's republication of the same hint
answer(text, source, { date? }); // a published answer to that one hint
```

A hint's `source` is where it was published. The optional `confirmation` links to an archive of that page or to another place the author published the same hint, not to a solver's reconstruction or general context about the puzzle. An `answer` is a published response to that hint with its own source, not a verified solution, and it never goes into the hint text. None of them says the hint is right; `kind` says who gave it. A hint shared by a whole collection sits on the collection once, `super(key, author, { puzzles, hints })`, and a puzzle inherits it:

```ts
collection.hints; // readonly Hint[], the shared ones
collection.hintsFor(query); // the collection's, then the puzzle's own
collection.hintsById(id);
```

Key material chains from whichever starter fits, then adds what else is known:

```ts
hex("00…01", 1).wif("KwDi…"); // raw key plus its WIF, 1-bit search space
bits(135); // nothing published beyond the range
wif("5J34…").passphrase("HY4r0uWn").salt("a@b.c"); // WarpWallet
encryptedWif("6PnW…", { passphrase: "335Y-…" }); // BIP38
passphrase("594Y-…"); // passphrase known, key not published
seed("session cigar grape…", "m/84'/0'/0'/0/0").xpub("zpub…");
derivation("m/84'/0'/0'/0/0").shares(3, 5, [share(1, "…"), share(2, "…")]);
mini("S6c56bnX…");
keyfile("U2FsdGVkX1…", { passphrase: "…" }); // keyfile sealed on a Puzzle Weave page, Arweave or Ethereum
seed("…", "m/44'/0'/0'/0/0").entropy("1808d3…", source(url, "kitten tweet"), "Required");
wif("L2Z1…").entropy("8d00…", source(url, "recipe")).derived(); // nobody printed it, the record ran the recipe
seed("…", "m/44'/145'/0'/0/0").reproduced(); // solved again after someone else's claim, steps in the solution asset
seed("…", "m/48'/0'/1231006505'/2'/0/0", "…").rounds(181505); // PBKDF2 rounds other than 2048
cosigners(seed("…", path).rounds(181505), seed("…", path).rounds(200913)); // one key per cosigner of a p2wsh witness script
```
