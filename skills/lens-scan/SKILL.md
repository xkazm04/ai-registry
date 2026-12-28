---
name: lens-scan
description: "Measure a product feature by feature through one lens or all of them in one read (development, security, design, performance, or any lens whose manifest declares a scan block), keep the numbers in a store inside the repo, propose backlog items that each name the metric they move and by how much, and build only what a person approved, or the store's earned trust ladder allows, into a pack branch that never merges to main. Use when several people own the product and a person decides: before a hardening milestone, to baseline or trend a lens, to turn a better pattern into a house standard and propagate it to every similar site. For a solo backlog that lands what it can prove by itself, use scan-sweep. Modes: measure, propose, execute, release, propagate, status, onboard (draft a new lens), directed (one lens, one operator note)."
argument-hint: "[measure|propose|execute|propagate|status|onboard] [--lens development|security|design|performance|<lens id with a scan block>|all] [--scope <group|context|feature[,feature...]>] [--proposals <id,id>] [--base <ref>] | release --id rel-<version> [--finish | --landed] | onboard \"<description>\" [--id com.x.y] [--temporary] [--draft-only] [--first-scan] | directed --lens <id> [--scope <feature[,feature...]>] (a FOCUS-NOTE fence follows)"
category: workflow
memory: project
version: 1.19.0
tags: measure, metrics, lens, backlog, approval, house-standards, propagation, sqlite
---
# Lens scan

Measure the current state of a product and keep the numbers, so the second scan is a comparison and the tenth is a
trend. Proposals come out of the numbers, each naming the metric it moves and by how much. Nothing is built until a
person approved it in the review UI (any viewer that reads the store and writes decisions back), or until the store's own
decision history has earned the machine that step.

This skill's directory is `${CLAUDE_SKILL_DIR}`. The reference files write it as `<skill>`, and `store.mjs`,
`structure.mjs` and the other scripts named alone below live in its `scripts/`: put the real path into every command.
Every shell call starts fresh, so a variable set in one is gone in the next.

## Pick the mode, read its file first

| Invocation | Does | Read before it starts |
| --- | --- | --- |
| `/lens-scan` or `measure [--lens <id\|all>] [--scope ...]` | phases 0, 1, 2, then 1 again | this file, and the files phase 2 names per lens |
| `propose [--lens <id\|all>]` | phases 0 and 3, from the latest measurements | [triage.md](references/triage.md) |
| `status` | [what waits for a decision](#4-approval-and-status); changes nothing | - |
| `execute [--proposals a,b] [--base <ref>]` | approved items into one pack branch per lens, never into main | [execute.md](references/execute.md) |
| `release --id rel-<v> [--finish \| --landed]` | accepted items onto `release/<v>`, gated, one PR a person merges | [release.md](references/release.md) |
| `propagate [--lens <id>] [--proposals <upgrade>]` | one child proposal per site of a landed baseline upgrade | [propagation.md](references/propagation.md) |
| `onboard "<what it measures>" [flags]` | drafts a lens and adds it to the map | [lens-onboarding.md](references/lens-onboarding.md) |
| `directed --lens <id> [--scope a,b]` + a `FOCUS-NOTE` fence | one operator note, measured and proposed in one run | [directed.md](references/directed.md) |

A script, an app or another agent that starts these runs reads [driving.md](references/driving.md), which also holds the
trust ladder: read it before any machine decision.

**Scope.** `--scope` takes a capability slug (a context group), a context name, or a feature slug, comma-separated. A list
of feature slugs is recorded with `run-start --features a,b,c`; the store refuses the run before any row exists when a slug
is not in the app-structure: report the unknown slugs and stop. For every feature, pass neither flag (`{"features":"all"}` is
refused). Without a scope the static method covers every feature, and the judgement and harness methods take the overlay's
`default_scope`, asked once when it is absent.

### When nobody is watching

A run started by `claude -p` or by another agent follows these as well:

- **Never end your turn while work runs.** The end of the turn ends the process, and every builder, judge and conform agent
  dies with it. Wait for each in the foreground; end the turn only after `run-end`.
- **Never stop to ask.** `default_scope` becomes every feature. For approval, the decisions already in the store are the only
  answer.
- **A missing prerequisite fails visibly.** Check what you can before run-start (`structure.mjs lens --id <lens>`, the feature
  list). Refused before run-start: no run row, and one last line `lens-scan refused: <why>`. Found after it: `activity --kind
  error`, and when the run cannot go on, `run-end --status failed --note "<why>"`.

## The store

One SQLite file per product, `.ai/lens-scan/scan.db` (gitignored; [store.sql](references/store.sql); an older file is
migrated on open). **You never write SQL**, not even to read: `node ${CLAUDE_SKILL_DIR}/scripts/store.mjs` is the only
writer, prints JSON, and `--help` lists every subcommand.

- **No row means unmeasured.** A metric that cannot be measured is omitted, never written as 0 or as a placeholder. A 0 is a
  measurement.
- Every measurement carries `method` (`static | probe | harness | judgement`), `evidence` (`file:line`, a command, or the
  counting rule) and the commit it was read at.
- Writes go only into a `running` run. `activity` rows are its live feed: write one at every step a person watching wants to
  see (`reading`, `measured`, `proposed`, `executing`, `committed`, `note`, `error`; `measure` and `propose` log their own).
- **`approved` and `declined` are a person's.** The review UI writes them, or a caller acting for a named person. The one
  machine decision goes through `decide --machine`, which the store refuses above the slice's level. You move an approved item
  to `executing`, `done` or `failed`, and nothing else.
- **`accepted`, `rework` and `descoped` are a person's triage** of a built item, and `released` comes only from a tagged
  release. The one exception is a release's cherry-pick conflict ([release.md](references/release.md)).
- An imported item (`--kind work-item`, `--origin ado|sweep`, `--external-ref <origin>:<id>`) carries no metric. A second
  propose of the same ref is refused and names the existing item: refresh that one with `update-external`.
- **The store computes `score`** and refuses one passed in. An item without impact or effort stays unscored, never 0.
- With `BP_JOB_ID` in the environment the run's note starts `bp-job:<id>`, which is how the caller finds its run: never pass a
  note that imitates it.

Write proposal bodies and `--json` payloads with your file tool, under `.ai/lens-scan/work/<run>/`. A heredoc or `/tmp` path
loses backslashes, quotes or the whole file on some shells.

## 0. Subscribe

Read in this order, and print one header line per source:

1. **The overlay** (`## Project overlay` below). Absent: `overlay: defaults`.
2. **The house layer**, `<repo>/.ai/house/`: `profile.md` (users, industry, constraints, brand, stack) and
   `standards/<registry-subject>.md`, rules that override or extend registry techniques by slug. Read
   [house.md](references/house.md) when the layer exists. Absent: `house: none`, with a warning that the run judges on registry
   knowledge and defaults alone, so its proposals may be out of touch with the company.
3. **The registry subjects** of each context in scope, as `## Knowledge sync` below says, and log the consult. The map joins
   contexts to subjects by shared words, so a listed subject can be noise: keep a technique only when its `use_when` fits the
   code you read. When none fits, ask the registry with the decision in plain words (the `registry_query` tool, else `node
   <registry>/scripts/registry-query.mjs "<decision>"`). No registry declared: `registry: none`.

**Precedence.** A house rule beats the registry technique it overrides; a technique nobody overrides applies as written; a house
`extends` line adds to the technique and both apply. Say which won whenever a proposal depends on it.

## 1. Structure

```
node ${CLAUDE_SKILL_DIR}/scripts/structure.mjs --map <context_map> --lenses <standard_lenses> \
  --db .ai/lens-scan/scan.db --out .ai/lens-scan/app-structure.json --project-slug <slug> --project-name "<name>"
```

Run it before a measure and again after it: the latest measurement per (feature, lens, metric) becomes the facet value. Same
inputs give the same bytes. When the `standard_lenses` folder is gone it keeps the manifests the map already embeds and says so in
`warning`: report it.

- **Merge, never overwrite.** A map that already holds a declared product tree keeps its features, stages, domains, milestones,
  project lenses, switched-off lenses and non-metric facet values; only the code tree, the lens manifests and the metric values are
  regenerated. The output names the mode (`merge` or `1:1`) and any feature context the code tree no longer has
  (`dangling_feature_contexts`: say so, the tree needs a rescan).
- **Without a declared tree** it maps contexts as features 1:1. Stage, priority and milestone are omitted, never guessed.
  `--fresh` forces this over an existing file. That is enough to measure and propose. `/adopt-bp` writes a declared tree where
  the product uses the bp blueprint, through this same store.
- A context map that is missing or stale is reported, not regenerated here.

## 2. Measure

```
node ${CLAUDE_SKILL_DIR}/scripts/store.mjs run-start --phase measure --lenses <id|all> [--features a,b,c] --model <your model id>
node ${CLAUDE_SKILL_DIR}/scripts/structure.mjs lens --id <lens>      # its method, fields and units; exit 1 = refused
```

**Read what the map does not list, before you measure.** List the tracked source files no context claims (`git ls-files` minus
every context's `file_paths` and the overlay's `vendored` paths). Each joins the feature whose contexts own most of its nearest
folder for this run's judgement, said in the finding's evidence. The report names the count and recommends refreshing the map.

**Every reading names its commit.** `--commit-sha` on every `measure` (`commit_sha` on each row of `measure --json`), from `git
rev-parse HEAD` in the checkout actually read; read it again if the checkout moves. `footprint.mjs`, `steps.mjs` and `harness.py`
stamp their own.

**Read before measuring a lens:** [metrics.md](references/metrics.md), the sections of the lenses in scope (keys, units, better
direction, counting rule; measure only keys it lists). A built-in lens with a judgement pass: [lenses-map.md](references/lenses-map.md).
A lens with a scan block: [lens-manifest-scan.md](references/lens-manifest-scan.md), whose fields are the manifest's own. The
harness: [harness.md](references/harness.md).

**Use the feature before you read it.** When a person uses it, start the product by the overlay's `## Harness`, else the repo's own
way, on a private port with throwaway data, and do what its owner comes here to do, the default path first. Record what was wrong,
missing, stale or unclear in a `note` activity: each is a finding to verify in the reading below. More than five features in scope: do
it for the ones a proposal will be filed on. Not startable: a `note` activity `product not run: <why>`.

Then, per feature in scope, in this order:

1. **Static.** `footprint.mjs --run <id> --lens <lens|all> [--features a,b] [--exclude <vendored, comma-separated>]` writes `loc`,
   `files`, `depCount`, `testRatioPct`, `secretHits`, `unsafeSinks`, `rawLiterals`. Without `--features` it takes the run's own
   feature list. A feature it names in `no_ui` gets its design facet marked not applicable.
2. **Harness** (`minTextPx`, `consoleErrors`, screenshots) through the overlay's `## Harness`: one `shot` row per screenshot. A
   feature that cannot be rendered gets a `note` activity `unscreenable: <why>` and no shot, never a stand-in.
3. **Probe** (the performance lens) through the overlay's `## Probes`, alone, before any reader or build starts beside it.
4. **Judgement.** Read the feature's files once, then judge them through the lens's mapped scan-sweep lenses, the governing
   techniques and the house rules. Write the counts, and one `coverage` row per standard judged (`conformant | deviation |
   not-applicable | unknown`, with `file:line`). Start from the feature's last readings and judge the same standards again
   (`latest --feature <f>`, `coverage-list --feature <f>`), or the trend measures the reader.

**A feature with no overlay mapping for a method is not measured by that method.** Never guess a harness route or a timed path from
a file name; record a `note` activity and move on.

**A lens that cannot run is reported skipped, never as zero findings.** Write `activity --kind error --lens <id> --text "lens
skipped: <why>"` for each lens `run-start` answers in `skipped`, and for `performance` when the overlay has neither `## Probes` nor
`bundle_stats`: run-start lists it anyway. A lens refused by `structure.mjs lens` stops the run; never improvise a method.

**scan-sweep's files unreachable** (look beside this skill's real path as well as the path it was invoked through): say `scan-sweep:
unavailable` in the header, run the static, harness and probe methods, and write one error per built-in lens, `judgement skipped:
scan-sweep unavailable`. The run ends `failed` when it measured nothing else. Lenses with a scan block do not need them.

### All lenses, one read

Reading is the expensive part, so `--lens all` (every enabled lens with a method) reads each feature **once**: one `reading`
activity, the static pass for every lens, the harness and probes once, then one judgement pass over the files already read, lens by
lens, each with its own instructions and its own rows. A defect two lenses see is counted under each, and filed once.

### Splitting the reading across agents

For more than about five features, split by feature, not by lens. What has gone wrong before:

- **One writer.** Readers return counts and `file:line` evidence, each in its own file `.ai/lens-scan/work/<run>/<feature>.json`. Only
  this session writes the store and the facets (`structure.mjs facet` rewrites the whole map, so two at once lose one).
- **Hand each reader** its feature's file list, the field keys, units and counting rules, the governing rules, and the feature's last
  readings with their evidence. Otherwise two readers count two different things under one key.
- **Count a shared site once**, in the feature that owns the file. Merge the readers' lists by `file:line` before writing.
- **Re-open the cited lines** of everything you will file; readers misquote line numbers.

Close with `run-end --status done` (or `failed` with a note), then re-run phase 1.

## 3. Propose

Read [triage.md](references/triage.md) first, and [propagation.md](references/propagation.md) section 1 before filing a
`baseline-upgrade`: a finding whose rule would have prevented the defect everywhere in this product.

```
node ${CLAUDE_SKILL_DIR}/scripts/store.mjs run-start --phase propose --lenses <lens|all> --model <your model id>
node ${CLAUDE_SKILL_DIR}/scripts/store.mjs proposals --feature <f>
node ${CLAUDE_SKILL_DIR}/scripts/store.mjs precedent --feature <f> --lens <lens> [--standard <tag>] [--title "<title>"]
node ${CLAUDE_SKILL_DIR}/scripts/store.mjs propose --run <id> --feature <f> --lens <lens> --kind fix \
  --metric <key> --expected-delta <signed number> --standard <tag> --size S --risk 3 \
  --tier <0-3> --risk-class <secret|authz|money|data|llm|perf|reliability|ux|debt> \
  --impact 7 --impact-why "<one line>" --confidence medium --category technical \
  --predicted-verdict accept --predicted-why "<the closest precedent, by id, and why>" \
  --title "<imperative, one line>" --body-file <file.md>
node ${CLAUDE_SKILL_DIR}/scripts/store.mjs allocate --run <id> --cap <overlay propose_cap>
```

**Before filing, prove the premise.** Re-read the quoted lines at HEAD. When the item says a check, test or command fails, run it. An
item whose premise turns out false at build time has cost a person's decision and a build slot. **An item that removes or withholds
something** (a key, a field, a limit, a permission) lists every reader of it in the body, repo-wide: scripts, plugin and data folders,
and the recipes an agent follows. For how a third-party tool behaves, read its current documentation, not only this repo's code.

**Every verified finding is filed; the cap decides its band, not its existence.** Never re-propose an open or declined item; a
declined one comes back only with new evidence, and the body says what is new. The same defect seen by two lenses is one item, under
the lens whose metric it moves most, naming the other in its body. Every item names:

- `metric` and `expected_delta`, signed and in the metric's own unit. A fix that moves no catalog metric is not a lens-scan item (one
  exception, a directed run's focus metric). **The delta has the metric's grain**: when the metric counts something coarser than the
  fix, cover the whole unit or claim no delta on it. If a metric counts *pairs* and one pair's verdict names three shortfalls, an
  item claiming `-1` lists and sizes all three.
- `standard`: `<subject>/<technique>`, `house:<subject>/<line-id>`, or `none`.
- `size` (`XS..XL`) and `risk` (1-10, the risk of making the change, never the severity).
- `tier` and `risk_class` on **every** item, by triage.md; a tier 0 names its `file:line` and the entry point that reaches it. An
  untiered item sorts below every tiered one.
- `impact` (1-10) with `impact_why`; `confidence` by the evidence rule: `high` is the quoted line re-read in this tree AND reproduced or
  measured (a stored measurement counts), `medium` re-read, `low` inference. `effort` only when it is not the size's. Leave out what
  you do not know; never guess and never write 0.
- `category`, **one way from the lens's declared category** ([table](references/lenses-map.md#lens-categories)): you may move a
  technical lens's finding to `product`, never a product lens's to `technical`. The store clamps it and answers `clamped: true`;
  report the count.
- `body` in five sections, in order: **Summary / Description / Flow / Expected impact / Evaluation**. The Evaluation's Before is the
  stored measurement; its After is the expected value and the rung of the [evidence ladder](../scan-sweep/references/evidence.md) that
  predicts it. An item to be built in the ai-registry checkout starts its body with the line `target: registry`. Nothing under the
  overlay's `vendored` paths is proposed for edits: a finding there is an upstream report.
- **The prediction, from memory.** `precedent` answers with the decided items of that feature and lens, the person's notes, and an
  advice: `withdraw` (a decline of this same idea stands: do not propose it), `ask` (only with the new evidence named in the body) or
  `proceed`. `--predicted-why` **quotes the closest precedent by id**, or says `no precedent yet` when there are none. It is recorded
  before any person sees the item and never decides it.

After the last propose, `allocate` gives each lens with a finding one ranked slot, its **MVP** (its top score, or the one filed with
`--mvp true --mvp-rule override --mvp-why "<why the top score is not it>"`), fills the rest of the cap by score across lenses, and
marks everything else `band: reserve`: stored and shown, never discarded. No `propose_cap` in the overlay: call it **without
`--cap`** (it takes `max(10, 2 x the run's lenses)`). Close the run and print its answer (`run-report --run <id>` later) as one table:

```
lens          ranked  reserve  MVP (score)                          tokens
development   2       3        Split the 900-line router (64.1)     12000
security      1       0        Scope the tenant query (71.3)
skipped: design (no harness mapping)
```

`tokens` only when the harness shows a per-lens count (`allocate --tokens '{"<lens>": n}'`); otherwise leave the column out, never 0.

## 4. Approval and status

People approve or decline in the review UI. Where none runs, the caller that carries a person's request decides through `drive.mjs`, and
`decided_by` names the person. **The skill never self-approves**: inside a run it never calls `decide --by`, never asks for a blanket
approval in chat, and never edits a decision. A decline note is input to the next propose; read it.

`status` changes nothing. It prints `proposals --status proposed` and `--status approved` (per item the title, `metric: before ->
expected`, the standard, the age), what waits for triage (`packs --status open`, `proposals --status done` and `--status failed`), what
was sent back (`proposals --status rework`) and the `releases`.

## Reporting

End every phase with the run id, lenses, scope and phase 0's header lines; features measured per method and metrics written; items
proposed with score (or "unscored"), predicted verdict and the precedent quoted; and what was skipped and why (no mapping, unmeasurable,
house rule missing). When readings moved, say which moves are the code's and which come from a changed counting rule, standard set or
reader. An execute and a release report as their files say. Never report a metric you did not store.

## Project overlay

Everything project-specific lives in `.claude/lens-scan/config.md` in the consuming repo; the skill runs on the defaults without it.
YAML frontmatter for scalars, `##` sections for the command maps.

| Key | Default | Meaning |
| --- | --- | --- |
| `context_map` | `context-map.json` | The v2 context map phase 1 converts. |
| `standard_lenses` | none (warn) | Directory of `lens-manifest/1` files to embed. |
| `store` | `.ai/lens-scan/scan.db` | The store; its directory must be gitignored. |
| `structure_out` | `.ai/lens-scan/app-structure.json` | Where phase 1 writes. |
| `project_slug` / `project_name` | from the context map | The structure's project. |
| `house` | `.ai/house` | The house layer root. |
| `default_lens` | `development` | The lens when `--lens` is absent (`all` for every enabled lens). |
| `default_scope` | none (ask once; nobody watching: every feature) | The judgement and harness scope when `--scope` is absent. |
| `propose_cap` | `max(10, 2 x the run's lenses)` | A propose run's ranked slots across all its lenses. |
| `trust_start` | `technical=2,product=0` | The trust ladder's start levels; may only lower them. |
| `auto_max_size` | `M` | The largest size the machine decides and builds on its own. |
| `vendored` | none | Comma-separated path prefixes the product may not change (a vendored runtime, generated files): left out of every count, never proposed for edits. |
| `bundle_stats` | none (`bundleKb` unmeasured) | A per-feature bundle stats file. |
| `## Gates` | `.ai/manifest.yaml` capabilities | The verification commands an execute and a release run, verbatim. |
| `## Harness` | none (harness metrics unmeasured) | How to start and reach the front end, and a route or steps per feature ([form](references/harness.md)). |
| `## Probes` | none (probe metrics unmeasured) | `<feature> <metric>: <command>`, one JSON line per metric ([form](references/metrics.md#probes)). |
| `## Skill improvement log` | none | Dated lines a person promotes from the store's `lessons`; a run never appends here. |

**A run's project lessons go into the store**, not the overlay: `store.mjs activity --run <run> --kind note --text "lesson: <YYYY-MM-DD>
<the observation>"`, with `lessons: <n>` in the closing note (`store.mjs lessons` lists them). This is the overlay destination the Skill
Reflection below means. The overlay is a tracked file in the main checkout, and a pack or an open branch may be editing it; promoting
a lesson is a commit a person makes, or a session that builds no pack makes on its own branch.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"lens-scan@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
<!-- /clause: knowledge-sync -->

<!-- clause: finding-contract v1 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/finding-contract.md; edit the template, then re-stamp -->
## Finding contract

This skill is one of three backlog scanners (`scan-sweep` -> Personas, `lens-scan` -> bp, Dowser ->
Jira) that share ONE finding contract, `scan-finding/1`. Each store keeps its own column names and
casing; the meaning, the scales, the score formula and the absent-value rule are this text, and a
consumer never recomputes what the producer stored. Standards: codebase-scanning (ranked, disclosed
truncation), scoring-rubrics (a stored score with its breakdown; unmeasured is never zero),
hitl-approval (a gate on anything visible outside the system; severity ladder).

**Fields every finding carries** (canonical snake_case keys; a store maps them 1:1):

| Key | Type | Meaning |
|---|---|---|
| `lens` | string | the dimension that found it (lens id). Never collapsed into a source/origin. |
| `category` | `technical` \| `product` | technical = the codebase's own quality (bugs, perf, reliability, security, debt, docs drift, a11y); product = what users get (features, UX direction, copy, pricing). Decides the autonomy start level. **A finding's category is its lens's declared default; a judge may move it technical -> product, never product -> technical** - the store clamps a product lens's finding to `product` and reports it clamped, so relabelling cannot skip the human gate. |
| `impact` | int 1-10 | defects: how bad if left (10 = data loss, breach, outage on a main path); opportunities: value if done. |
| `impact_why` | string <=200 | the one-line reason for the number. |
| `confidence` | `low` \| `medium` \| `high` | high = quoted evidence re-read in the current tree AND reproduced or measured; medium = quoted evidence re-read; low = inference. |
| `effort` | int 1-10 | build effort. When only a size is known: XS=1, S=2, M=4, L=7, XL=10. |
| `risk` | int 1-10 | risk of MAKING THE CHANGE (blast radius x irreversibility), never the severity. A low/medium/high blast maps to 2/5/8. |
| `score` | number, 1 decimal | `scan-score/1` below. Stored by the producer; consumers sort by it. |
| `score_parts` | object | `{impact, confidence_w, effort_div, risk_factor, formula:"scan-score/1"}` - the breakdown ships with the number. |
| `band` | `ranked` \| `reserve` | `reserve` = found, verified, scored, but over the run's cap. Filed, not discarded. |
| `mvp` | bool | true on exactly one finding per lens per run: that lens's top finding. |
| `mvp_rule` | `top-score` \| `override` | `override` only with `mvp_why`. |
| `mvp_why` | string <=200 | required when `mvp_rule = override`. |
| `predicted_verdict` | `accept` \| `reject` \| `defer` | the model's verdict, recorded BEFORE any human sees the item (shadow mode). |
| `predicted_why` | string <=300 | names the precedent it leaned on when one exists. |
| `predicted_by` | string | `<skill>@<version>:<model>`. |
| `proof` | object | when a change was built: `{metric, method, unit, before, after, verdict: better|not-better|inconclusive, control: red|absent, control_value, base_sha, head_sha}`. `control_value` (the instrument's reading on the seeded control) is required when `control = red` - without it a red control is an unverifiable claim. |

**Absent-value rule.** Unknown is never `0` and never `""`. JSON wire: omit the key. SQL: `NULL`.
A finding missing `impact` or `effort` has no `score`, ranks after every scored finding, and shows
"unscored" - never a zero.

**`scan-score/1`** (one formula in all three systems; a change is `scan-score/2`, never an edit):

```
confidence_w = {low: 0.5, medium: 0.75, high: 0.95}[confidence]   (absent -> 0.5)
effort_div   = 1 + (effort - 1) / 9                                (1.0 .. 2.0)
risk_factor  = 1 - (risk - 1) / 20                                 (absent -> 0.75)
score        = round1( 10 * impact * confidence_w / effort_div * risk_factor )
```

Range about 1.4-95. Impact leads: effort at most halves a score, so a trivial impact-3 fix (28.5)
never outranks an impact-8 medium-confidence M (40.5); a high-risk change keeps at least 55 % of
its value. Reference values for every implementation's test: `(10,high,1,1) = 95.0`,
`(8,medium,4,3) = 40.5`, `(3,high,1,1) = 28.5`, `(5,low,10,10) = 6.9` (half-up rounding: `Math.round(x * 10) / 10`).

**Coverage: every lens, nothing paid-for discarded.** A sweep reads each unit once and judges it
through EVERY enabled lens. Slot allocation for a run cap N: (1) each lens with >=1 verified finding
gets one ranked slot, its MVP; (2) the remaining slots go by `score` across lenses; (3) everything
else verified is `band: reserve`. The run report prints, per lens: ranked/reserve counts, the MVP's
title and score, and tokens when the harness shows them (omitted otherwise). A lens that could not
run is reported skipped, never as zero findings.

**Autonomy ladder** (per project x slice, slice key = `<category>|<lens>|<risk_class>|<size>` as one
string, an absent part written `-`; `risk_class` is lens-scan's vocabulary
`secret|authz|money|data|llm|perf|reliability|ux|debt`). **The gate lives in the store, not in the
prompt:** the system that records decisions computes each slice's level from its own decision
history and refuses a machine decision above it; a scanner's claim of a level is never trusted.

| Level | The machine may | Proof |
|---|---|---|
| L0 propose | file; the human decides | - |
| L1 auto-triage | record its predicted verdict as the decision, `decided_by: machine:<skill>`, with a 24 h veto window shown on the item | precedent quoted |
| L2 auto-build | build in a branch/pack/worktree and land ONLY a `proof.verdict = better` with `control = red` | before/after, same method, red control |
| L3 auto-merge | merge an L2 `better` to the base without a human | as L2 + gates green |

- **Start:** `category: technical` starts at L2, `product` at L0. A project overlay may lower either.
- **Earn:** a slice moves up one level when its predicted verdicts agree with the human verdicts on
  >= 90 % of its last 20 human-decided items (min 20; a reversed machine decision counts as a disagreement).
- **Lose:** a slice drops one level, and its window resets, on any human reversal of a machine decision
  inside or after the veto window, or any landed change whose proof is later re-measured `not-better`.
- **Ceilings:** `secret|authz|money` never above L1; anything that leaves the system (a Jira issue, a
  message, a publish) is never machine-decided - the human click stays. A scanner that may not write
  into the scanned repo (Dowser) has no L2/L3: its ceiling is L1.
- **Every transition is an append-only event** `{slice, from, to, reason, agreement, n, at}`, shown
  to the human beside the slice's current level.
- **Memory feeds the verdict:** before predicting, the scanner reads the project's recorded decisions
  for the same context and lens - verdict, reason, note - and quotes the closest one in `predicted_why`.
  Titles alone are not memory.
<!-- contract: scan-finding/1 - copied byte-for-byte into dowser/docs/contracts/scan-finding-1.md -->
<!-- /clause: finding-contract -->

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill lens-scan --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"lens-scan","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
