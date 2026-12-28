---
name: adopt-bp
category: workflow
memory: project
tags: onboarding, blueprint, app-structure, lens-scan, product-tree, benchmark, providers
description: "Onboard a codebase into the bp product blueprint: check which artifacts the repo already has and produce only what is missing. Writes an app-structure v3 map with domains, capabilities, features and evidence-based stages, an events log from git history, static metrics and LLM judgement for every lens (development, security, design, business, operations, quality), proposals and coverage in the lens-scan store, then validates with bp's own validator and registers the repo so bp's project switcher shows it. Use for a repo bp has never seen, or when its product tree changed. Needs a bp checkout and the lens-scan skill; to only measure a repo, use lens-scan. Invoke with /adopt-bp [<repo path>] [--check] [--slug s --name n]."
argument-hint: "[<repo path>] [--check] [--slug <slug>] [--name <name>] [--bp <bp checkout>]"
version: 1.8.0
---

# adopt-bp - a repo in, a blueprint out

bp (the product blueprint) draws any repo that has `<repo>/.ai/lens-scan/app-structure.json`
(app-structure v3, spec: `<bp>/docs/standard/app-structure-v3.md`). `/adopt-bp` makes that file and
everything beside it, for a repo bp has never seen, and leaves a rescan path for later.

Every command below is `node ${CLAUDE_SKILL_DIR}/scripts/adopt.mjs <cmd> --root <repo> --bp <bp>`, written out in full each
time (a shell variable does not survive to the next call; the reference files write the directory as `<skill>`). `--bp`
defaults to `$ADOPT_BP_ROOT`, then a sibling `../bp`.

**No bp checkout: stop and say so.** The lens manifests, the validator and the viewer all live there. A repo that only needs
measuring does not need this skill: `/lens-scan measure` maps the contexts as features by itself.

**adopt-bp onboards; /lens-scan measures from then on.** This skill needs its sibling
`lens-scan` in the same skills lane and writes nothing to the store itself: every run,
measurement, coverage row and proposal goes through lens-scan's `store.mjs`, every static
metric through its `footprint.mjs` (the catalog is lens-scan's `references/metrics.md`), and
every facet refresh through its `structure.mjs` in merge mode. So the onboarding baseline and
every later `/lens-scan` run are one series, and a lens-scan phase 1 keeps the product tree
adopt-bp declared (`provenance.product_tree: adopt-bp`). Rerun adopt-bp when the product tree
changed; run `/lens-scan` to re-measure, propose against standards and execute what people approved.

## What gets written

| Artifact | Where | By |
|---|---|---|
| v3 map: code tree, product tree, stages, built-in lenses, facets | `<repo>/.ai/lens-scan/app-structure.json` | seed + you (phase A) + measure + judge |
| events (feature-added, stage) from git history | `<repo>/.ai/lens-scan/events.jsonl` (append-only) | events |
| lens-scan store: runs, measurements, proposals, coverage, activity | `<repo>/.ai/lens-scan/scan.db` (lens-scan's DDL, identical to `<bp>/docs/standard/lens-scan-store.sql`) | measure + judge, through lens-scan `store.mjs` |
| working files (inventory, tree and its per-domain files, batches, judgement, report) | `<repo>/.ai/lens-scan/work/` | all |
| the run's narration, one JSON line per decision or step (append-only) | `<repo>/.ai/lens-scan/work/progress.jsonl` | you, as you go |
| `.ai/lens-scan/` in `.gitignore` (left alone when git already ignores it, e.g. via `.git/info/exclude`; the exclude file instead when `.gitignore` has uncommitted edits); the product in `<bp>/bp.products.local.json`; a lens-scan overlay `.claude/lens-scan/config.md` when absent | repo, bp | register |
| `ADOPT.md` summary | `<repo>/.ai/lens-scan/` | report |

Nothing else in the repo changes. Never commit in the target repo unless the operator asks; its
tree may carry another session's work.

## The run

**Narrate as you go.** A watcher (bp's onboarding screen) draws the run from `work/progress.jsonl` while it
happens, so say what you decide the moment you decide it. Append one JSON object per line with the shell
(`echo '<json>' >> .ai/lens-scan/work/progress.jsonl`; no single quotes inside), never a whole-file write,
never emptied, never saved up for later:

| When | Line |
|---|---|
| a domain is decided, before you start on the next one | `{"kind":"domain","slug":"billing","name":"Billing","summary":"One sentence.","capabilities":[{"slug":"invoices","name":"Invoices"}]}` |
| you start a step of phase A or B, and at least every 2 minutes while you work | `{"kind":"step","phase":"product-tree","text":"Reading the billing code to name it","next":"Decide the Billing domain"}` |
| you dispatch a judgement batch, before its subagent runs | `{"kind":"batch","n":2,"of":5,"features":["invoice-list","dunning-mail"]}` |

`phase` is `product-tree` or `judge`; `text` (what you do now) and `next` (what comes after, or `null`) are one plain
sentence each, for a person watching. Steps worth a line: reading a code area to name it, settling stages, writing
the tree, starting a batch, merging.

0. **Check.** `adopt.mjs check`. It lists each artifact as ok / missing / stale and what is needed.
   `--check` on the invocation stops here and reports. On a rescan (a map exists), every later step
   keeps the product tree, facets and project lenses (spec section 11) and appends to history.
   - **No context map** (the code tree): build one first. If the ai-registry `project-populate`
     skill is available, run its context lane; otherwise write `context-map.json` yourself in v2 shape
     (`groups[]` with `name`, `domain`; `contexts[]` with `name`, `group`, `category`, `description`,
     `file_paths[]`, `entry_points[]`), 1 context per cohesive module of roughly 5-40 files, covering
     every source file that ships. Then continue.
   - **A nested map** (`groups[].contexts[]` with camelCase keys such as `filePaths`, as Vibeman
     writes it) is read as v2 through lens-scan's `structure.mjs` (`ungrouped[]` contexts keep no
     group; with no declared entry points, a `page`/`layout`/`route` file among a context's own files
     stands in). The file is never rewritten. Contexts the curated map owns nowhere (shipping files no
     context lists) go in `work/context-supplement.json` (`{"contexts": [...]}`, v2 shape); every
     command appends them. Never hand-edit a curated map to make adoption fit.
   - **Stale map** (over 10% of mapped files gone): say so and rebuild the code tree first.
   - **Partial map** (`context-map-coverage` stale: over 10% of tracked source files no context lists - a
     map kept from before whole folders landed): `adopt.mjs supplement` drafts `work/context-supplement.json`.
     A file joins the curated context that owns most of its nearest folder (`<owner>-supplement`); the rest
     become UNNAMED contexts per folder. Rename, describe and group those (and split one that holds two
     modules) before seed; check warns while any is UNNAMED. Dead paths alone never show this.
1. **Seed.** `adopt.mjs seed [--slug s --name n]`: skeleton v3 map (code tree from the context map,
   the built-in lenses copied from bp) and `work/inventory.json` (per context: files, lines,
   tests, entry points, first/last commit). It also empties `work/product-tree.d/`.
2. **Phase A - product tree (you).** Read [references/product-tree.md](references/product-tree.md) first. Decide the domains one at a
   time: the moment one is decided, append its `domain` line to `work/progress.jsonl` and write it with its
   capabilities to `work/product-tree.d/<NN>-<domain-slug>.json`, THEN start on the next domain. Never batch
   them and never wait for the whole tree: a domain written with the tree tells the watcher nothing early.
   Then write `work/product-tree.json`, then `adopt.mjs tree`. It refuses a broken tree by name; fix and
   rerun. `tree` reads only `product-tree.json`; the line and the file are the watcher's signal.
3. **Events.** `adopt.mjs events`: feature-added at the first commit of a feature's files, a stage
   event at `stage_since` (or the last commit). Append-only.
4. **Measure.** `adopt.mjs measure`: lens-scan's `footprint.mjs --lens all` per feature
   (development: loc, files, depCount, testRatioPct; security: secretHits, unsafeSinks;
   design: rawLiterals, or `applicable: false` with no UI component file), plus the map-only
   development fields status, lastCommit and stalled. When the repo carries vendored code, write
   `vendored: <prefix>, <prefix>` into `.claude/lens-scan/config.md` first: it is left out here as
   every later `/lens-scan` run leaves it out.
5. **Phase B - judgement (you).** `adopt.mjs batches [--size 8]` (each feature carries the
   registry techniques that govern it, from the repo's `.ai/registry-map.json`, so build a missing map first as
   `## Knowledge sync` says, or `standardsPct` stays unmeasured; each batch carries
   `lenses[]`, the instructions and metric fields of every lens its manifest measures by judgement -
   business, operations, quality and any project lens), then read
   [references/judgement.md](references/judgement.md) and follow it for every `work/batches/NN.json`, writing `work/judgement/NN.json`.
   Fan out to subagents when your harness has them. Append a `batch` line as you dispatch each batch (or
   start it yourself), and `step` lines while the batches run. Then `adopt.mjs judge --model <your model id>`:
   one lens-scan measure run per lens (the judgement lenses included), `standardsPct` derived from that run's coverage rows
   (lens-scan's rule; no standard, no number), one propose run that never re-proposes an open or
   declined item. A judgement also sets each lens's choice fields that the manifest declares (design
   `status`, `a11y`, `specDrift`; security `dataClass`, `review`; development `humanReviewed`), and
   each proposal carries its triage (`tier`, `risk_class`) and its score inputs (`impact`, `confidence`,
   `category`): without `impact` an item is unscored and sorts below every scored one. A value outside the
   manifest's list is refused. Readings carry the commit their batch was cut at, so re-run `batches`
   when the tree moved before you judged. **Re-open the cited lines of every tier 0 and tier 1 proposal
   yourself before `judge`**: subagents misquote lines, and these are the ones a person acts on first.
   Performance has no judgement method (its metrics are probes and bundle stats): it stays unmeasured
   until a `/lens-scan` run with the overlay's `## Probes`; say so in the hand-back rather than guess.
6. **Validate.** `adopt.mjs validate`: bp's validator (schema, references, facet types, events) plus
   coverage, placement and staging checks. Do not finish on a failing validate.
7. **Register.** `adopt.mjs register [--slug s --name n]` (skip with `--no-register` in a benchmark
   workspace). Then `adopt.mjs report` writes `ADOPT.md`.
8. **Hand back** in five lines: the check before/after, counts (domains, capabilities, features by
   stage), the three proposals that matter most (by tier, never by `risk`, which is the change's risk), what you could not measure and why, and the URL
   `http://localhost:3000/?product=<slug>` (bp's dev server). Open it first when that server runs: the validator
   does not see a map the canvas draws wrong.

## Rules

- **Evidence over coverage.** Absent means unmeasured; never write 0 or a guess to fill a gap.
  A stage without evidence is a wrong stage.
- **Scripts own the files.** Never hand-edit `app-structure.json`, `events.jsonl` or `scan.db`;
  write the work files and let `adopt.mjs` merge, so every run is validated the same way.
- **Liveness.** A feature is `live` only if its surface renders: trace entry points to a mount.
  An API or service feature is live only if a live surface or an external consumer calls it; when
  its only callers sit in a deprecated surface, it shares that surface's stage.
- **Deprecated code is not a backlog.** Judge a deprecated feature for security (it still runs)
  and mark design `applicable: false`; propose only security fixes or its removal. Look for a
  salvage/removal plan in the docs before proposing anything on legacy code.
- **Budget.** Phase A reads the inventory and opens files only to settle names and stages. Phase B
  reads code; that is where the tokens go. On a repo over ~150 features, judge the biggest batches
  first and report how many were judged.

## Project overlay

Optional `<repo>/.claude/adopt-bp/config.md` (frontmatter only): `bp:` the bp checkout, `slug:` and
`name:` for the product, `batch_size:` (default 8), `skip_lenses:` (e.g. `[design]` for a repo
with no UI). Absent: `overlay: defaults` - bp from `--bp`, `$ADOPT_BP_ROOT` or a sibling `../bp`;
slug and name from the context map's project. Flags on the invocation win over the overlay.

**Choosing a provider for phase B on a large repo:** read [references/bench.md](references/bench.md) before
`scripts/bench.mjs`. An ordinary adoption skips it.

---

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill adopt-bp --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"adopt-bp","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

- `outcome`: `shipped` (the goal landed) / `partial` / `no-op` (ran correctly, nothing to do) /
  `parked` (designed or staged, deliberately not landed) / `failed` / `aborted`.
- `difficulty`: 1 mechanical; 2 the method as written; 3 real judgment calls or one detour;
  4 dead ends, rework or an operator course-correction; 5 partial or failed on the merits.
- `effort` and `tokens-est` (the drop in the harness's remaining-token counter since the skill
  was invoked) only when your harness shows them. Never guess one.
- `result` is at most 240 characters. `comment`, at most 2000, tells a reviewer what worked,
  what the method made harder, and which instructions were wrong, missing or ignored. No
  filesystem paths or email addresses in either.
- Never read run logs during a run. They are evidence about this skill for its reviewer, and
  reading them contaminates the next measurement.

**Project learning.** Only an observation that would change a future run: one dated line under
`## Skill improvement log` in the overlay that `## Project overlay` names, as a comment if that
file is YAML, TOML or JSON. Write only into an overlay that already exists, and only when local
edits are in scope; otherwise put it in the response. Write to a memory store only when that
is authorized.

**Method learning.** Identify the installation before editing anything. Read
`.ai/registry-installation.local.json`. Verify any link's actual target. For a pinned release, a
marketplace cache, a copy or an unknown installation, report a proposal and do not edit or
relink it. For a development link, edit the registry only when that checkout is within the task's
scope, run its gates, and commit only when authorized; otherwise report a proposal.
- A lesson goes into `LESSONS.md` as `## <version used> - <YYYY-MM-DD> - <project>` with short
  bullets. Label a proposal as a proposal. Passing structural checks is not field evidence.
- Every applied change bumps the version: patch for wording, minor for a changed step, major
  for a redesign. A lesson alone needs no bump. Stamped clauses are edited in the registry's
  `docs/skill-clauses/` and re-stamped, never in one skill.
- Keep project details out of the shared method.

**Domain learning** follows `## Knowledge sync` when present. Never invent a lesson or a lead to
fill a quota.
<!-- /clause: skill-reflection -->
