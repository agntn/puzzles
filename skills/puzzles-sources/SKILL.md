---
name: puzzles-sources
description: Trace a hint, stage or published answer in @agntn/puzzles to its source. Use to find the author's wording, inspect puzzle files or read archived posts and comments.
compatibility: Requires the puzzles CLI or the puzzles_* tools. Reading a remote file needs network access.
license: MIT
metadata:
  author: oritwoen
---

# Who said that?

A hint can be official and still send everyone in the wrong direction. The label tells you who said it. The source tells you what they said.

```sh
puzzles hints quizchain2/34 --json
puzzles assets quizchain2/34 --json
```

The first command lists hints and hint files. The second lists the files and archived pages. Which thread belongs to this puzzle? Look for `citedBy: "puzzle"` on the transcript ending in `byqc7s.md`. The author's other posts can turn up in the same list.

## Follow one claim

- Use `puzzles_hints` with the puzzle `id` for shared and individual hints. An `official` hint comes from the author, a `community` hint from someone else. A `confirmation` points to another copy of that hint. An `answer` has its own source.
- For a puzzle in stages, use `puzzles_stages` or `puzzles stages` with the ID. Keep the author's order. A published answer to one stage doesn't settle the rest.
- Cite the original URL with the claim. If the page changed, identify the copy you actually read.

## Read the right file

List with `puzzles_assets` first. Pass the same `id` and the exact listed path as `file`. The CLI calls that option `--read` and writes the bytes to stdout. Redirect images to a file.

Use the transcript for comments and the original puzzle image for pixels. A screenshot of the thread is a recent render. For files with a pinned digest, `puzzles assets` also takes `--check` with a directory of local copies or `--live` to check the author's copy.
