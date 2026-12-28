# Getting the real source text (Phase 2)

Read the section for your source type before fetching.

## With a registry checkout

When `.ai/manifest.yaml` names a reachable registry (`registry.local`), its ingest script does the
fetch and the cleaning for a video, a page or a local file, and writes to a scratch directory
outside the repository:

```bash
node <registry>/scripts/research-ingest.mjs "<url | file | ->" --json
```

Exit 0: `path` in the output is the cleaned text. Exit 2: the instrument failed (no `yt-dlp`, no
captions, a page rendered only by script). Exit 3: the source is too thin. The traps in Phase 2
still apply: the script cleans whatever page you give it, including a listing or a landing page.

## Video without it

`yt-dlp --version` first. If it is missing, stop and name the install routes:
`winget install yt-dlp`, `pip install yt-dlp`, or a release from its GitHub page.

```bash
yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs "en,en-orig" --sub-format vtt \
  --output "<cache>/%(id)s.%(ext)s" "<url>"
```

`<cache>` is your session's scratch directory, or `.research-cache/` in the repository when
`git check-ignore -q .research-cache/x` exits 0. For a video in another language, ask for that
language's captions instead of `en`.

From the `.vtt`: drop the header and cue settings, collapse the consecutive duplicate lines that
auto-captions repeat, and keep a `[HH:MM:SS]` mark about every 30 seconds for citation. No file
produced means captions are off: ask for a pasted transcript or another source.

**Delete the cache as soon as the cleaned text is in context, before Phase 3.** Left to the end of
the run, an interruption leaves it behind.

```bash
rm -f <cache>/<id>.*
```

Name this run's id. Never clear the whole directory: a parallel run may be reading from it. If the
delete fails, continue, and report the leftover path in the final summary.

## A listing for something hosted in git

A marketplace, registry or awesome-list page shows a rewritten summary, often long enough to pass
the word check. Signs: an install or star counter, a "Repository:" field, an audit badge, an
`<owner>/<repo>/<artifact>` path in the URL, prose in the third person ("The skill covers...").
Go to the repository and find the real path with one listing call instead of guessing it:

```bash
gh api "repos/<owner>/<repo>/git/trees/HEAD?recursive=1" --jq '.tree[].path' | grep -i <artifact>
gh api "repos/<owner>/<repo>/contents/<path>" --jq '.content' | base64 -d > <cache>/<artifact>.md
```

Fetch every file the artifact splits itself across. A short main file often defers its worked
examples to a reference beside it.

## A peer or competitor repository

It is too large to read, and its root README is marketing.

1. List the tree once (the call above) and count where the mass is:
   `cut -d/ -f1-3 | sort | uniq -c | sort -rn | head -30`.
2. Fetch the README of each heavy module. They carry the public surface, the callers, the
   persistence and the known problems at a fraction of the cost of the source.
3. If it publishes generated reference docs (tool parameters, API tables), read those before its
   architecture pages. Its rules are written there as testable statements.
4. Open source files only for the few claims a finding will rest on.

## A named product with no URL

Build the source yourself in 3-4 searches or fetches. Distil why the product is liked into a few
named structural principles, then compare this repository with the principles. A comparison of
feature lists produces a wish list.
