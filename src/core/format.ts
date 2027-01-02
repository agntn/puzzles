import type { AuthorEntry, SolverEntry } from "./dataset.ts";
import { coinAmount, decimal, exactSum } from "./decimal.ts";
import type { CollectionSummary, Stats, TechniqueCounts } from "./dataset.ts";
import {
  type Answer,
  type Confirmation,
  type Entropy,
  type EntropySource,
  type Hint,
  type KeyData,
  type Party,
  type Passphrase,
  type Pubkey,
  type RedeemScript,
  type Secret,
  type Seed,
  secretOf,
  type Shares,
  type TechniqueTag,
  type Transaction,
  type Wif,
} from "./parts.ts";
import { type AssetLink, type Puzzle, Status } from "./puzzle.ts";
import { type Technique, techniques } from "./technique.ts";
import type { AnyCollection } from "./registry.ts";
import type { Balance } from "./types.ts";

/**
 * Serializes a value as JSON, rendering `bigint` balances as decimal strings.
 *
 * @param {unknown} value - Value to serialize.
 * @param {unknown} [compact] - Whether to omit indentation.
 * @returns {string} JSON text.
 */
export function toJson(value: unknown, compact = false): string {
  return JSON.stringify(
    value,
    (_key, item: unknown) => (typeof item === "bigint" ? item.toString() : item),
    compact ? undefined : 2,
  );
}

/**
 * Formats a prize for display: `0.001 BTC`, or a dash when none is recorded.
 *
 * @param {number | undefined} prize - The prize amount, when the record has one.
 * @param {string} currency - The prize currency.
 * @returns {string} The amount and currency, or `-`.
 */
export function formatPrize(prize: number | undefined, currency: string): string {
  return prize === undefined ? "-" : `${decimal(prize)} ${currency}`;
}

/**
 * Formats a balance with the chain's native symbol, `7.1002257 BTC`. The symbol says which coin it
 * counts, because a prize in another currency (`100 DAI`) is not part of it.
 *
 * @param {Balance} balance - The balance to format.
 * @returns {string} Every digit of the total and the native symbol.
 */
export function formatBalance(balance: Balance): string {
  return coinAmount(balance.total(), balance.chain);
}

/**
 * Formats per currency totals: `1008.52911 BTC` or `1000 AR, 1 ETH`, a dash when empty.
 *
 * @param {Readonly<Record<string, number>>} totals - Amounts per currency.
 * @returns {string} The amounts joined for display.
 */
export function formatPrizeTotals(totals: Readonly<Record<string, number>>): string {
  const entries = Object.entries(totals);
  return entries.length === 0
    ? "-"
    : entries.map(([currency, amount]) => `${decimal(amount)} ${currency}`).join(", ");
}

/**
 * Formats a puzzle as one tab-separated summary line.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @returns {string} Identifier, status, prize and address separated by tabs.
 */
export function formatPuzzle(puzzle: Puzzle): string {
  return `${puzzle.id()}\t${puzzle.status()}\t${formatPrize(puzzle.prize(), puzzle.prizeCurrency())}\t${puzzle.address().value}`;
}

/**
 * `label: value` as one line, or no line when the record has no value for it.
 *
 * @param {string} label - The field name.
 * @param {T | undefined} value - The field value, when the record has one.
 * @param {(value: T) => string} [format] - Renders the value; `String` by default.
 * @returns {string[]} The line, or nothing.
 */
function field<T>(
  label: string,
  value: T | undefined,
  format: (value: T) => string = String,
): string[] {
  return value === undefined ? [] : [`${label}: ${format(value)}`];
}

/**
 * How the record got a secret no source printed, or nothing when one did.
 *
 * @param {KeyData | undefined} key - The serialized key material.
 * @returns {string} The note with its leading comma, or an empty string.
 */
function originNote(key: KeyData | undefined): string {
  if (key?.reproduced === true) {
    return ", reproduced after the claim";
  }
  return key?.derived === true ? ", derived from the published recipe" : "";
}

/**
 * The secret with its kind in parentheses, and a note when the record didn't read it from a source.
 *
 * @param {Secret | undefined} secret - The secret the record exposes.
 * @param {string} note - Where a secret no source printed came from.
 * @returns {string} The private key line's value.
 */
function formatSecret(secret: Secret | undefined, note: string): string {
  if (secret === undefined) {
    return "unknown";
  }
  const [value, kind] = secretParts(secret);
  return `${value} (${kind}${note})`;
}

function secretParts(secret: Secret): readonly [value: string, kind: string] {
  switch (secret.kind) {
    case "hex":
      return [secret.hex, "hex"];
    case "wif":
      return [secret.wif, "wif"];
    case "encrypted":
      return [secret.encrypted, "bip38"];
    case "seed":
      return [secret.phrase, "seed phrase"];
    case "mini":
      return [secret.mini, "mini"];
    case "keyfile":
      return [sealed(secret.encrypted), `encrypted keyfile, ${secret.encrypted.length} characters`];
    case "cosigners":
      return [`${secret.cosigners.length} keys`, "cosigners, one per key below"];
  }
}

/** How much of a sealed keyfile the text shows; the full blob stays in the record and its JSON. */
const SEALED_PREFIX = 24;

/**
 * The head of a sealed keyfile, enough to tell one page's blob from another's.
 *
 * @param {string} encrypted - The keyfile as the page publishes it.
 * @returns {string} Its first characters and an ellipsis.
 */
function sealed(encrypted: string): string {
  return `${encrypted.slice(0, SEALED_PREFIX)}…`;
}

/**
 * The WIF forms and the mini key, minus the one the private key line already printed.
 *
 * @param {KeyData} key - The serialized key material.
 * @param {Secret["kind"] | undefined} secret - The kind the private key line printed.
 * @returns {string[]} One line per remaining form.
 */
function wifLines(key: KeyData, secret: Secret["kind"] | undefined): string[] {
  const wif: Partial<Wif> = key.wif ?? {};
  return [
    ...field("wif", secret === "wif" ? undefined : wif.decrypted),
    ...field("encrypted wif", secret === "encrypted" ? undefined : wif.encrypted, bip38),
    ...field("passphrase", wif.passphrase),
    ...field("salt", wif.salt),
    ...field("mini key", secret === "mini" ? undefined : key.mini),
  ];
}

function bip38(payload: string): string {
  return `${payload} (bip38)`;
}

/**
 * `value (note)`, or the value alone when there is no note.
 *
 * @param {string} value - The value.
 * @param {string | undefined} note - The note, when the record has one.
 * @returns {string} The value with the note in parentheses.
 */
function withNote(value: string, note: string | undefined): string {
  return note === undefined ? value : `${value} (${note})`;
}

function formatEntropy(entropy: Entropy): string {
  const source: Partial<EntropySource> = entropy.source ?? {};
  const from = source.url === undefined ? "" : ` from ${source.url}`;
  return withNote(`${entropy.hash}${from}`, source.description);
}

function formatPassphrase(passphrase: Passphrase): string {
  return passphrase === "Required" ? "required" : passphrase.Known;
}

function formatShares(shares: Shares): string {
  const published = shares.shares.map((share) => `${share.index} "${share.data}"`);
  return `${published.length} of ${shares.total} published, ${shares.threshold} needed: ${published.join("; ")}`;
}

function seedLines(key: KeyData, secret: Secret["kind"] | undefined): string[] {
  const seed: Partial<Seed> = key.seed ?? {};
  const entropy = seed.entropy;
  return [
    ...field("seed phrase", secret === "seed" ? undefined : seed.phrase),
    ...field("seed scheme", seed.scheme),
    ...field("seed word list", seed.language),
    ...field("derivation path", seed.path),
    ...field("pbkdf2 rounds", seed.rounds),
    ...field("xpub", seed.xpub),
    ...field("entropy", entropy, formatEntropy),
    ...field("seed passphrase", seed.passphrase),
    ...field("seed passphrase", entropy?.passphrase, formatPassphrase),
    ...field("shares", key.shares, formatShares),
  ];
}

/**
 * The private key line always prints, so an unknown key says so, and the other forms follow.
 *
 * @param {KeyData | undefined} key - The serialized key material, when the record has any.
 * @returns {string[]} The key lines.
 */
function keyLines(key: KeyData | undefined): string[] {
  const secret = secretOf(key);
  const lines = [`private key: ${formatSecret(secret, originNote(key))}`];
  const kind = secret?.kind;
  return key === undefined
    ? lines
    : [
        ...lines,
        ...wifLines(key, kind),
        ...seedLines(key, kind),
        ...field("keyfile passphrase", key.keyfile?.passphrase),
        ...cosignerLines(key.cosigners ?? []),
      ];
}

/**
 * Each cosigner's key lines under its number, the same lines a single key record prints.
 *
 * @param {readonly KeyData[]} cosigners - The cosigners' key records.
 * @returns {string[]} The lines, `cosigner 1 private key: ...` first.
 */
function cosignerLines(cosigners: readonly KeyData[]): string[] {
  return cosigners.flatMap((cosigner, index) =>
    keyLines(cosigner).map((line) => `cosigner ${index + 1} ${line}`),
  );
}

function formatPubkey(pubkey: Pubkey | undefined): string {
  return pubkey === undefined ? "unknown" : `${pubkey.value} (${pubkey.format})`;
}

function formatRedeemScript(script: RedeemScript): string {
  return `${script.script} (hash ${script.hash})`;
}

function formatParty(party: Party): string {
  const profiles = (party.profiles ?? []).map((item) => `${item.name} ${item.url}`);
  const name = party.key === undefined ? party.name : `${party.name ?? party.key} (${party.key})`;
  return [name, ...profiles, ...(party.addresses ?? [])]
    .filter((item) => item !== undefined)
    .join(", ");
}

function formatSolved(date: string, duration: string | undefined): string {
  return withNote(date, duration);
}

/**
 * A count with its noun, singular for one: `1 puzzle`, `0 puzzles`, `2 puzzles`.
 *
 * @param {number} count - How many.
 * @param {string} noun - The singular noun, which takes an `s` for any other count.
 * @returns {string} The count and the noun.
 */
export function countOf(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

function formatRange(range: readonly [bigint, bigint], bits: number | undefined): string {
  const width = bits === undefined ? "" : `, ${countOf(bits, "bit")}`;
  return `${range[0].toString(16)}..${range[1].toString(16)} (hex${width})`;
}

/** The most small increases in a row that still print one line each. */
const LISTED_INCREASES = 3;

/** An increase is small below this share of the record's largest transaction. */
const SMALL_SHARE = 0.01;

/** A run of small increases long enough to fold into one line. */
type IncreaseRun = readonly [Transaction, ...Transaction[]];

/**
 * Folds each run of more than `LISTED_INCREASES` small increases, so a top up keeps its line.
 *
 * @param {readonly Transaction[]} transactions - The transactions in record order.
 * @returns {(Transaction | IncreaseRun)[]} Transactions and folded runs, in record order.
 */
function foldIncreases(transactions: readonly Transaction[]): (Transaction | IncreaseRun)[] {
  const small = SMALL_SHARE * transactions.reduce((top, item) => Math.max(top, item.amount), 0);
  const lines: (Transaction | IncreaseRun)[] = [];
  let run: Transaction[] = [];
  const flush = (): void => {
    const [head, ...tail] = run;
    if (head !== undefined && run.length > LISTED_INCREASES) lines.push([head, ...tail]);
    else lines.push(...run);
    run = [];
  };
  for (const item of transactions) {
    if (item.tx_type === "increase" && item.amount < small) {
      run.push(item);
      continue;
    }
    flush();
    lines.push(item);
  }
  flush();
  return lines;
}

/**
 * One transaction, or a folded run as its count, first and last date, and total.
 *
 * @param {Transaction | IncreaseRun} line - A transaction or a folded run.
 * @param {string} currency - The prize currency.
 * @returns {string} The tab-separated line.
 */
function formatTransactionLine(line: Transaction | IncreaseRun, currency: string): string {
  if ("txid" in line) {
    return `\t${line.tx_type}\t${line.date}\t${decimal(line.amount)} ${currency}\t${line.txid}`;
  }
  const total = exactSum(line.map((item) => item.amount));
  const dates = `${line[0].date} to ${(line.at(-1) ?? line[0]).date}`;
  return `\t${line.length} small increases\t${dates}\t${decimal(total)} ${currency}`;
}

/**
 * The count line, then one line per transaction or folded run of dust, in record order.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {boolean} every - Whether to list every transaction on its own line.
 * @returns {string[]} The count line and the transaction lines.
 */
function formatTransactions(puzzle: Puzzle, every: boolean): string[] {
  const currency = puzzle.prizeCurrency();
  const transactions = puzzle.transactions();
  const lines = every ? transactions : foldIncreases(transactions);
  const folded = lines.reduce((count, line) => ("txid" in line ? count : count + line.length), 0);
  return [
    `transactions: ${transactions.length}${folded === 0 ? "" : `, ${folded} small increases folded`}`,
    ...lines.map((line) => formatTransactionLine(line, currency)),
  ];
}

/** Links and commands for a person, or paths and tool names for a model. */
export type FileReference = "url" | "path";

/**
 * One file as the reader takes it.
 *
 * @param {AssetLink} link - The file.
 * @param {FileReference} files - URL or repository path.
 * @returns {string} The URL or the path.
 */
function fileOf(link: AssetLink, files: FileReference): string {
  return files === "path" ? link.path : link.url;
}

/**
 * Every asset, the hint files and the solution under the same root as the puzzle image.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {FileReference} files - URLs or repository paths.
 * @returns {string[]} The asset lines.
 */
function formatAssets(puzzle: Puzzle, files: FileReference): string[] {
  const assets = puzzle.assets();
  if (assets === undefined) {
    return [];
  }
  const links = puzzle.assetLinks();
  const image = links.find((link) => link.kind === "puzzle");
  const solution = links.find((link) => link.kind === "solution");
  return [
    ...field("asset", image, (link) => fileOf(link, files)),
    ...formatHintAssets(hintAssets(puzzle), files),
    ...field("solution asset", solution, (link) => fileOf(link, files)),
    ...field("asset source", assets.source_url),
  ];
}

/** The most hints or stages a `puzzles_show` block spells out before it shrinks to a count. */
const SHOWN = 3;

/**
 * The one line a long `puzzles_show` block shrinks to.
 *
 * @param {string} label - The block's label, such as `hints` or `stages`.
 * @param {number} count - How many entries the block holds.
 * @param {string} listedBy - What lists them all.
 * @returns {string} `stages: 7, folded, puzzles_stages lists them`.
 */
function folded(label: string, count: number, listedBy: string): string {
  return `${label}: ${count}, folded, ${listedBy} lists them`;
}

/**
 * Where a folded block sends its reader: the tool for a model, the command for a person.
 *
 * @param {string} command - The command that lists the block, `hints` or `stages`.
 * @param {Puzzle} puzzle - The puzzle.
 * @param {FileReference} files - Paths for a model, links for a person.
 * @returns {string} `puzzles_hints`, or `puzzles hints <id>`.
 */
function lister(command: string, puzzle: Puzzle, files: FileReference): string {
  return files === "path" ? `puzzles_${command}` : `puzzles ${command} ${puzzle.id()}`;
}

/**
 * The stage count, then each stage with its description on one line, its artifacts under it (the
 * name, where the author published it, the repository copy) and its published answer, if any.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {FileReference} files - The repository copy as a URL or a path.
 * @param {string} [stageLister] - What lists them all, which folds a block past `SHOWN`.
 * @returns {string[]} The count line and the artifact lines, or nothing for a single-stage puzzle.
 */
function formatStages(puzzle: Puzzle, files: FileReference, stageLister?: string): string[] {
  const stages = puzzle.stages();
  if (stages.length === 0) {
    return [];
  }
  if (stageLister !== undefined && stages.length > SHOWN) {
    return [folded("stages", stages.length, stageLister)];
  }
  const links = puzzle.assetLinks();
  const directory = `assets/${puzzle.collection()}`;
  return [
    `stages: ${stages.length}`,
    ...stages.flatMap((stage) => [
      `\t${stage.name}\t${stage.about}`,
      ...stage.artifacts.map((item) => {
        const path = item.file === undefined ? undefined : `${directory}/${item.file}`;
        const link = links.find((candidate) => candidate.path === path);
        const copy = link === undefined ? undefined : fileOf(link, files);
        return `\t\t${[item.name, item.url, ...(copy === undefined ? [] : [copy])].join("\t")}`;
      }),
      ...(stage.answer === undefined ? [] : [`\t\t${formatAnswer(stage.answer)}`]),
      ...(stage.techniques ?? []).map((tag) => `\t\ttechnique: ${formatTechnique(tag)}`),
    ]),
  ];
}

/**
 * One technique as a record line prints it.
 *
 * @param {TechniqueTag} tag - The technique.
 * @returns {string} `name\tsource: url`.
 */
function formatTechnique(tag: TechniqueTag): string {
  return `${tag.name}\tsource: ${tag.source}`;
}

/**
 * The collection's technique block, then the record's; a stage's print under the stage.
 *
 * @param {readonly TechniqueTag[]} inherited - The techniques of the puzzle's collection.
 * @param {readonly TechniqueTag[]} own - The puzzle's own techniques.
 * @returns {string[]} The lines, empty when neither list has a technique.
 */
function formatTechniqueBlocks(
  inherited: readonly TechniqueTag[],
  own: readonly TechniqueTag[],
): string[] {
  return [
    ...(inherited.length === 0
      ? []
      : recordBlock("collection techniques", inherited, formatTechnique)),
    ...(own.length === 0 ? [] : recordBlock("techniques", own, formatTechnique)),
  ];
}

/**
 * The hint files a record ships, the hints that came as a file rather than as a line of text.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @returns {readonly AssetLink[]} The hint links, empty when the record ships none.
 */
export function hintAssets(puzzle: Puzzle): readonly AssetLink[] {
  return puzzle.assetLinks().filter((link) => link.kind === "hint");
}

/**
 * The `hint assets` line `puzzles_show` and `puzzles_hints` share: every hint file, or
 * nothing when the record ships none.
 *
 * @param {readonly AssetLink[]} links - The hint links of the record.
 * @param {FileReference} files - URLs or repository paths.
 * @returns {string[]} The line, or an empty list.
 */
function formatHintAssets(links: readonly AssetLink[], files: FileReference): string[] {
  return field("hint assets", links.length === 0 ? undefined : links, (list) =>
    list.map((link) => fileOf(link, files)).join(", "),
  );
}

/**
 * A hint's confirmation cell; one already printed in `seen` prints as a pointer instead.
 *
 * @param {Confirmation | undefined} confirmation - The confirmation.
 * @param {Set<string>} [seen] - Confirmation URLs printed so far.
 * @returns {string} The cell, or nothing.
 */
function formatConfirmation(confirmation: Confirmation | undefined, seen?: Set<string>): string {
  if (confirmation === undefined) return "";
  if (seen?.has(confirmation.url)) return "\tconfirmation: same as above";
  seen?.add(confirmation.url);
  return `\tconfirmation: ${withNote(confirmation.url, confirmation.description)}`;
}

/**
 * A published answer with its source and date, tab-separated, the way hints and stages print it.
 *
 * @param {Answer} published - The answer.
 * @returns {string} The answer cells.
 */
function formatAnswer(published: Answer): string {
  const date = published.date === undefined ? "" : `\tanswer date: ${published.date}`;
  return `answer: ${published.text}\tanswer source: ${published.source}${date}`;
}

/**
 * One tab-separated hint with its source and any optional confirmation or published answer.
 *
 * @param {Hint} hint - The hint.
 * @param {Set<string>} [seen] - Confirmation URLs printed so far.
 * @returns {string} The line.
 */
function formatHint(hint: Hint, seen?: Set<string>): string {
  const answer = hint.answer === undefined ? "" : `\t${formatAnswer(hint.answer)}`;
  return `\t${hint.kind}\t${hint.date ?? "-"}\t${hint.text}\tsource: ${hint.source}${formatConfirmation(hint.confirmation, seen)}${answer}`;
}

interface HintFormatOptions {
  readonly hintLister?: string | undefined;
  readonly seen?: Set<string> | undefined;
}

/**
 * The hint count under its label, then one line per hint in record order, or nothing for an
 * empty list.
 *
 * @param {string} label - `collection hints` for the inherited ones, `hints` for the puzzle's own.
 * @param {readonly Hint[]} hints - The hints.
 * @param {HintFormatOptions} [options] - A lister for folded blocks and confirmation URLs already printed.
 * @returns {string[]} The count line and the hint lines.
 */
function formatHints(label: string, hints: readonly Hint[], options?: HintFormatOptions): string[] {
  if (hints.length === 0) return [];
  const hintLister = options?.hintLister;
  if (hintLister !== undefined && hints.length > SHOWN) {
    return [folded(label, hints.length, hintLister)];
  }
  const seen = options?.seen;
  return [`${label}: ${hints.length}`, ...hints.map((hint) => formatHint(hint, seen))];
}

/**
 * The hint blocks `puzzles_show` and `puzzles_hints` share: the collection's under
 * `collection hints`, then the puzzle's own under `hints`, each block only when it has any.
 *
 * @param {readonly Hint[]} inherited - The hints of the puzzle's collection.
 * @param {readonly Hint[]} own - The puzzle's own hints.
 * @param {HintFormatOptions} [options] - A lister for folded blocks and confirmation URLs already printed.
 * @returns {string[]} The lines, empty when neither list has a hint.
 */
function formatHintBlocks(
  inherited: readonly Hint[],
  own: readonly Hint[],
  options?: HintFormatOptions,
): string[] {
  return [
    ...formatHints("collection hints", inherited, options),
    ...formatHints("hints", own, options),
  ];
}

/**
 * The lines `puzzles hints` and `puzzles_hints` print: `id: N hints`, `id: N hint assets`, both
 * when the record has both, or `id: no hints recorded`, then the blocks of `formatHintBlocks`
 * and the `hint assets` line `puzzles_show` prints.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {readonly Hint[]} inherited - The hints of the puzzle's collection.
 * @param {FileReference} [files] - The hint files as URLs, or as paths for a model.
 * @returns {string[]} The header, then the hint lines.
 */
export function formatHintReport(
  puzzle: Puzzle,
  inherited: readonly Hint[],
  files: FileReference = "url",
): string[] {
  const own = puzzle.hints();
  const assets = hintAssets(puzzle);
  const counts = [
    [inherited.length + own.length, "hint"],
    [assets.length, "hint asset"],
  ] as const;
  const header = counts
    .filter(([count]) => count > 0)
    .map(([count, noun]) => countOf(count, noun))
    .join(", ");
  return [
    `${puzzle.id()}: ${header.length === 0 ? "no hints recorded" : header}`,
    ...formatHintBlocks(inherited, own),
    ...formatHintAssets(assets, files),
  ];
}

/**
 * The lines `puzzles stages` and `puzzles_stages` print: `id: N stages` or `id: no stages
 * recorded`, then every stage, the whole block `puzzles_show` folds past three.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {FileReference} [files] - The repository copies as URLs, or as paths for a model.
 * @returns {string[]} The header, then the stage lines.
 */
export function formatStageReport(puzzle: Puzzle, files: FileReference = "url"): string[] {
  const count = puzzle.stages().length;
  const header = count === 0 ? "no stages recorded" : countOf(count, "stage");
  return [`${puzzle.id()}: ${header}`, ...formatStages(puzzle, files)];
}

/** Collection hints and techniques, transaction detail, and file references for a puzzle record. */
export interface PuzzleRecordOptions {
  readonly inherited?: readonly Hint[];
  readonly inheritedTechniques?: readonly TechniqueTag[];
  readonly allTransactions?: boolean;
  readonly files?: FileReference;
}

/** Dust, file references and who lists a folded block. */
interface RecordOptions extends Required<PuzzleRecordOptions> {
  readonly stageLister?: string;
  readonly hintLister?: string;
  readonly confirmationsOnce?: boolean;
}

/**
 * The record lines; a block folds only when it has a lister.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {RecordOptions} options - Collection hints and techniques, transactions, file references and listers.
 * @returns {string[]} The record as lines.
 */
function recordLines(puzzle: Puzzle, options: RecordOptions): string[] {
  const {
    allTransactions,
    files,
    stageLister,
    hintLister,
    confirmationsOnce,
    inherited,
    inheritedTechniques,
  } = options;
  const seen = confirmationsOnce === true ? new Set<string>() : undefined;
  const address = puzzle.address();
  const key = puzzle.keyData();
  const bits = key?.bits;
  return [
    formatPuzzle(puzzle),
    `chain: ${puzzle.chain()}  address kind: ${address.kind}`,
    ...field("escrow", puzzle.escrow()?.value),
    ...field("hash160", address.hash160),
    ...field("redeem script", address.redeem_script, formatRedeemScript),
    ...field("witness script", address.witness_script),
    `public key: ${formatPubkey(puzzle.pubkey())}`,
    ...keyLines(key),
    `started: ${puzzle.startedAt()}`,
    ...field(puzzle.status(), puzzle.solvedAt(), (date) =>
      formatSolved(date, puzzle.formattedSolveTime()),
    ),
    ...field("solver", puzzle.solver(), formatParty),
    ...(puzzle.preGenesis() ? ["pre-genesis: yes"] : []),
    ...formatTransactions(puzzle, allTransactions),
    ...field("claim", puzzle.claimExplorerUrl()),
    ...formatAssets(puzzle, files),
    ...formatStages(puzzle, files, stageLister),
    ...formatTechniqueBlocks(inheritedTechniques, puzzle.techniques()),
    ...formatHintBlocks(inherited, puzzle.hints(), { hintLister, seen }),
    `explorer: ${puzzle.explorerUrl()}`,
    `source: ${puzzle.sourceUrl()}`,
    ...field("key range", puzzle.keyRange(), (range) => formatRange(range, bits)),
  ];
}

/**
 * Formats a puzzle as the lines `puzzles_show` prints: the summary row, then every field the
 * record has as `name: value`, so a client that only sees the text still has the record. The
 * hints the collection shares print as `collection hints` ahead of the puzzle's own, and its
 * techniques as `collection techniques`. A stage or hint block past three shrinks to its count.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {PuzzleRecordOptions} [options] - Collection hints and techniques, transaction detail, and whether to show files as paths or URLs.
 * @returns {string} The record as lines.
 */
export function formatPuzzleRecord(puzzle: Puzzle, options: PuzzleRecordOptions = {}): string {
  const {
    inherited = [],
    inheritedTechniques = [],
    allTransactions = false,
    files = "url",
  } = options;
  return recordLines(puzzle, {
    inherited,
    inheritedTechniques,
    allTransactions,
    files,
    stageLister: lister("stages", puzzle, files),
    hintLister: lister("hints", puzzle, files),
  }).join("\n");
}

/**
 * The model's `puzzles_show` record with every hint and stage, each confirmation once.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {readonly Hint[]} inherited - The hints of the puzzle's collection.
 * @param {readonly TechniqueTag[]} inheritedTechniques - The collection's techniques.
 * @returns {string} The record as lines.
 */
export function formatUnfoldedRecord(
  puzzle: Puzzle,
  inherited: readonly Hint[],
  inheritedTechniques: readonly TechniqueTag[],
): string {
  return recordLines(puzzle, {
    inherited,
    inheritedTechniques,
    allTransactions: false,
    files: "path",
    confirmationsOnce: true,
  }).join("\n");
}

/**
 * A collection's workspace record: author, shared techniques and hints, then each open puzzle.
 *
 * @param {AnyCollection} collection - The collection.
 * @returns {string} The record as lines.
 */
export function formatCollectionWorkspace(collection: AnyCollection): string {
  const open = collection.all().filter((puzzle) => puzzle.status() === Status.Unsolved);
  return [
    [
      `author: ${formatParty(collection.author)}`,
      ...formatTechniqueBlocks(collection.techniques, []),
      ...formatHintBlocks(collection.hints, [], { seen: new Set() }),
      `puzzles: ${collection.count()}, ${open.length} unsolved`,
    ].join("\n"),
    ...open.map((puzzle) => formatUnfoldedRecord(puzzle, [], [])),
  ].join("\n\n");
}

/**
 * The count labels of a collection row: solved and unsolved always, then claimed, swept and
 * expired when the collection has any, so a reader can add them up to the total.
 *
 * @param {CollectionSummary} summary - The collection summary.
 * @returns {string[]} `83 solved`, `77 unsolved`, `96 swept`.
 */
export function statusCountLabels(summary: CollectionSummary): string[] {
  return [
    `${summary.solved} solved`,
    `${summary.unsolved} unsolved`,
    ...[Status.Claimed, Status.Swept, Status.Expired]
      .filter((status) => summary[status] > 0)
      .map((status) => `${summary[status]} ${status}`),
  ];
}

/**
 * Formats an author as the one discovery row the CLI and the tools share.
 *
 * @param {AuthorEntry} entry - The author with its collections.
 * @returns {string} `key: name (kind), N collections: a, b, N puzzles`.
 */
export function formatAuthor(entry: AuthorEntry): string {
  const { author } = entry;
  const kind = author.kind === undefined ? "" : ` (${author.kind})`;
  const collections = countOf(entry.collections.length, "collection");
  return `${entry.key}: ${author.name ?? "unknown"}${kind}, ${collections}: ${entry.collections.join(", ")}, ${countOf(entry.puzzles, "puzzle")}`;
}

/**
 * The lines of one author or solver record block: a count line, then one indented line per item.
 *
 * @param {string} label - The block name.
 * @param {readonly T[]} items - The block's items.
 * @param {(item: T) => string} line - How one item prints.
 * @returns {string[]} `label: N` followed by the items, tab indented.
 */
function recordBlock<T>(
  label: string,
  items: readonly T[] | undefined,
  line: (item: T) => string,
): string[] {
  return [`${label}: ${items?.length ?? 0}`, ...(items ?? []).map((item) => `\t${line(item)}`)];
}

/**
 * One author's complete record for a model: identity, collections, channels, addresses and the
 * sourced facts, one per line with its date and source.
 *
 * @param {AuthorEntry} entry - The author with its collections.
 * @returns {string} The record as lines.
 */
export function formatAuthorRecord(entry: AuthorEntry): string {
  const { author } = entry;
  return [
    `${entry.key}\t${author.name ?? "unknown"}\t${author.kind ?? "kind unknown"}`,
    `collections: ${entry.collections.join(", ")} (${countOf(entry.puzzles, "puzzle")})`,
    ...field("aliases", author.aliases, (aliases) => aliases.join(", ")),
    ...field("about", author.about),
    ...recordBlock("profiles", author.profiles, (link) => `${link.name}\t${link.url}`),
    ...recordBlock("addresses", author.addresses, (address) => address),
    ...recordBlock(
      "facts",
      author.facts,
      (item) => `${item.date ?? "-"}\t${item.text}\tsource: ${item.source}`,
    ),
    ...recordBlock(
      "techniques",
      techniqueRows(entry.techniques),
      ([name, count]) => `${name}\t${countOf(count, "puzzle")}`,
    ),
  ].join("\n");
}

/**
 * The technique counts as rows, in vocabulary order.
 *
 * @param {TechniqueCounts} counts - How many puzzles use each technique.
 * @returns {Array<readonly [Technique, number]>} One row per technique a puzzle uses.
 */
function techniqueRows(counts: TechniqueCounts): Array<readonly [Technique, number]> {
  return techniques.flatMap((name) => {
    const count = counts[name];
    return count === undefined ? [] : [[name, count] as const];
  });
}

/**
 * Formats a solver as the one discovery row the CLI and the tools share.
 *
 * @param {SolverEntry} entry - The solver with its solves.
 * @returns {string} `key: name (kind), N solves: a, b`, then the collections it also published.
 */
export function formatSolver(entry: SolverEntry): string {
  const { solver } = entry;
  const kind = solver.kind === undefined ? "" : ` (${solver.kind})`;
  const solves = countOf(entry.solves.length, "solve");
  const authored = entry.authored.length === 0 ? "" : `, author of ${entry.authored.join(", ")}`;
  return `${entry.key}: ${solver.name ?? "unknown"}${kind}, ${solves}: ${entry.solves.map((solve) => solve.id).join(", ")}${authored}`;
}

/**
 * One solver's complete record for a model: identity, every solve with its date and prize, the
 * collections the same party published, channels, addresses and the sourced facts.
 *
 * @param {SolverEntry} entry - The solver with its solves.
 * @returns {string} The record as lines.
 */
export function formatSolverRecord(entry: SolverEntry): string {
  const { solver } = entry;
  return [
    `${entry.key}\t${solver.name ?? "unknown"}\t${solver.kind ?? "kind unknown"}`,
    ...recordBlock(
      "solves",
      entry.solves,
      (solve) =>
        `${solve.id}\t${solve.status}\t${solve.solvedAt ?? "-"}\t${formatPrize(solve.prize, solve.currency)}`,
    ),
    ...(entry.authored.length === 0 ? [] : [`authored: ${entry.authored.join(", ")}`]),
    ...field("aliases", solver.aliases, (aliases) => aliases.join(", ")),
    ...field("about", solver.about),
    ...recordBlock("profiles", solver.profiles, (link) => `${link.name}\t${link.url}`),
    ...recordBlock("addresses", solver.addresses, (address) => address),
    ...recordBlock(
      "facts",
      solver.facts,
      (item) => `${item.date ?? "-"}\t${item.text}\tsource: ${item.source}`,
    ),
  ].join("\n");
}

/**
 * Formats a collection summary as the one discovery row the CLI and the tools share.
 *
 * @param {CollectionSummary} summary - The collection summary.
 * @returns {string} `key: N puzzles, N solved, N unsolved, N swept, by author`.
 */
export function formatCollection(summary: CollectionSummary): string {
  return `${summary.key}: ${countOf(summary.total, "puzzle")}, ${statusCountLabels(summary).join(", ")}, by ${summary.author ?? "unknown"}`;
}

/**
 * Formats the aggregate statistics as the lines `puzzles stats` prints.
 *
 * @param {Stats} result - The statistics from `stats()`.
 * @returns {string[]} `Total: N`, one line per status, `With pubkey: N`, then the technique counts.
 */
export function formatStats(result: Stats): string[] {
  return [
    `Total: ${result.total}`,
    `Solved: ${result.solved}`,
    `Unsolved: ${result.unsolved}`,
    `Claimed: ${result.claimed}`,
    `Swept: ${result.swept}`,
    `Expired: ${result.expired}`,
    `With pubkey: ${result.with_pubkey}`,
    `Techniques: ${formatTechniqueCounts(result.techniques)}`,
  ];
}

/**
 * The technique counts on one line, in vocabulary order.
 *
 * @param {TechniqueCounts} counts - How many puzzles use each technique.
 * @returns {string} `atbash 11, base64 1`, or `none` when no puzzle records one.
 */
export function formatTechniqueCounts(counts: TechniqueCounts): string {
  const rows = techniqueRows(counts).map(([name, count]) => `${name} ${count}`);
  return rows.length === 0 ? "none" : rows.join(", ");
}
