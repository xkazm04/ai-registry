---
name: explorer
description: "Short quality pass over ONE area of a codebase, 20-40 minutes: finds defects that live between files (a guard missing on one of several sibling routes, a test title its assertion contradicts, a comment crediting a gate that does not check it, a flag nobody reads), builds the small fixes at once and asks only about the larger ones. scripts/pick.mjs picks the (context, lens) pair neither explorer nor scan-sweep has run; one-command probes run before any file is read; every item's premise is proven in the code before its edit, and lands as its own gated commit. Use for a daily sweep, or to check one area for bugs. Not for new product surface in an area (friend), a time-budgeted run of behavior-preserving refactors (scan-sweep --maintain), every context and lens (scan-sweep), or a multi-area product loop (perfect)."
argument-hint: "[area] [--triage-all]"
category: workflow
memory: vault
contexts: tracked
version: 2.8.1
---
# Explorer

One area, one lens, one sitting. In a codebase that has been worked over, each file is consistent
inside; the defects sit in the **joins**, where one layer claims something about another (a guard
and its sibling route, a comment and the gate it cites, a doc and its consumer). So probes run
before files are read, small fixes are built without asking, and only the larger ones go to the user.

**Pick it when** the goal is defects, in one area, today. `/friend` adds product value a user can
see to one area. `/scan-sweep --maintain` pays down code cost in behavior-preserving batches on a time budget.
`/scan-sweep` walks every context through every lens and proves larger changes; explorer **reads**
its ledger and never writes it. `/perfect` is the multi-area product loop, `/architect` structural
change.

## Project overlay

Project facts live in **`.claude/explorer/config.md` in the consuming repo** (tracked). Every key
has a default, so the sweep runs with no overlay; say so in the opening line. Scalars: `product`,
`stack`, `vault`, `vault_subdir`, `context_map`, `coverage_context_source`, `active_runs_ledger`.
Sections: `## Context sources`, `## Area menu`, `## Category menu`, `## Gates`, `## Repo law`,
`## Baseline exclusions`, `## Smoke`. Read `${CLAUDE_SKILL_DIR}/references/overlay.md` (defaults,
and the area/lens menu) when a key you need is missing, when there is no overlay, or when the user
wants to choose from a list. Never paste one repo's overlay into this file.

## Input

Arguments and explicit instructions win. A missing input takes its default without a question: no
area = the picker's first row (Phase 2), no lens = the first lens still open there. Print the pick
and go on. **The one question a run plans for is about `m`/`l` items** (Phase 7); with none, it asks
nothing. The two rare others are named where they occur, each with a default for when nobody answers.
Every question is one numbered menu where Enter takes the default.

- **Lenses**: `quality | dx | ui | perf | bug | i18n | a11y | sec`. **Severity**: `critical | high
  | medium | low`.
- **Effort** is an approval boundary, not a label: `xs (<15m) | s (15-60m)` are built without
  asking, `m (1-3h) | l (>3h)` are put to the user.
- **Vault** = `$VAULT/<vault_subdir>/`, written `Explorer/`: `sweeps/` (one note per run), `state.md`
  (claims), `coverage.md` (visits and lenses run per area), `passes.md` (human declines). Beside
  it: `$VAULT/Patterns/explorer-preferences.md`, `$VAULT/Lessons/{date}-explorer.md`. Every
  template is in `${CLAUDE_SKILL_DIR}/references/vault.md`; read it at the first vault write.
  **Write vault notes with the file tool, never a shell heredoc**: backticks, quotes and `${}`
  break it.

## Phase 0: Overlay and vault

`VAULT` = the first `vault` candidate that exists, else `<repo>/.explorer/` (git-ignore it when a
concurrent agent shares the branch). A missing vault never aborts; create missing files from
`vault.md`, "Bootstrap". Open with one line: which vault, whether an overlay was found.

## Phase 1: Context and memory

1. Read, noting what is absent and never stopping for it: the area taxonomy (warn when it is over
   30 days or 200 commits old), the rules file and `## Repo law`, the feature docs the area maps to,
   `$VAULT/Architect/strong-patterns.md`, `explorer-preferences.md`, `state.md`, `coverage.md`,
   `passes.md`, the 3 newest `Lessons/*-explorer.md`.
2. **Do the `## Knowledge sync` read here**, before Phase 4; after the wander it informs nothing.
   Append the consults line now, before any commit, because a pre-commit hook may look for it.
3. Drop `state.md` claims older than 2 hours.

## Phase 2: Pick the area and the lens

The unit of coverage is the pair (context, lens). The obvious pick, the area nobody has visited
lately, is the wrong one: four runs found full yields in areas that had just been swept through
another lens. A lens counts as run when **either** explorer or scan-sweep ran it there.

```sh
node ${CLAUDE_SKILL_DIR}/scripts/pick.mjs   # from the repo root; --json, --category <lens>, --top N, --all
```

Read-only. It joins the context map, `coverage.md`, scan-sweep's history, lens-scan's store and the
live claims, and lists per context only lenses neither loop has run that have surface there.

- **No area named**: take row 1 unless the user's scope excludes it, and quote its `pick:` line
  verbatim.
- **Area named**: resolve the hint (exact group, exact context id, path fragment, then keyword).
  With more than 3 plausible matches ask "which one?" (default: the closest, said as such). Then run
  with `--all` and take the first open lens listed for those contexts.
- **The script cannot run**: apply its order by hand and print `pick: DEGRADED (<why>)`. Contexts with
  3 or more files first, then fewest lenses run, then oldest explorer visit, then most
  cross-references. On a first run, with no ledger yet, most cross-references comes first.

A real defect of another lens met on the way is still an item, but **an incidental item does not
mark its lens as run**.

## Phase 3: Claim

Append the claim line under `## Active` in `state.md`; it informs, it does not lock. With an
`active_runs_ledger`, add the area's paths there too, and show the user any overlapping entry
started under 2 hours ago before scanning. With none, `git status` is the signal: note foreign
uncommitted work and never sweep it into a commit.

## Phase 4: Wander, joins first

**Use the area before you read it.** When a person uses it (a page, a command), start the product the
repo's own way (`## Smoke` in the overlay, else its README), on a private port with throwaway data, and
do what its owner comes here to do, the default path first. Note what was wrong, missing, stale or
unclear: those are candidates, and they usually matter more to the user than anything a probe finds.
Not startable after two tries: say so, and trace the default path in the code from click to effect.

**4a. Probes.** Read `${CLAUDE_SKILL_DIR}/references/probes.md` and run its order: the always-run
set, then the lens's probes. Note each probe's hits, kept, and thrown out with the reason. An empty
result counts only after the same command has found one place you know matches.

**4b. Files.** Read what the probes flagged first. Then sample with the lens's list in
`${CLAUDE_SKILL_DIR}/references/categories.md`: all files when the area has 5 or fewer, the entry
points plus up to 10 reads at 20 or fewer, the entry points plus the 5-8 largest above that. About
40 reads in all. Anything in `## Baseline exclusions` is a declared migration and never an item.

**4c. Dedupe and stop.**

- Skip shapes `explorer-preferences.md` says the user rejects, exact `passes.md` fingerprints (a
  near match may return, saying why), and items a prior sweep note already carried unless their
  status changed.
- `git log --oneline -20 -- <area paths>`: drop a candidate a recent commit fixed, confirmed in the
  code and not in the message. Recent commits show **which lenses already ran**, not "covered".
- Stop when the area is exhausted or the read budget is spent. **Never pad; zero is a valid
  result.** Widen only within the user's accepted scope. Carry at most 10 items, the most harmful
  to the user first, and list any others by title in the sweep note.

## Phase 5: Close the premise before any edit

Candidates look most convincing at their own `file:line` and die one call site away. The evidence
depends on the claim. Read it this session, and cite it:

| The item claims | Required evidence |
|---|---|
| something present or absent at the anchor | the anchor re-read, plus one grep showing the guard, import or use is not elsewhere |
| **lifetime, identity, reachability** (state survives a switch, a value reaches the user, a branch runs) | the **mounting parent or the caller** |
| **locks, snapshots, ordering, concurrency** | **a failing test**, in the repo's harness or a throwaway one in its test lane, deleted before staging |
| **a cost** (slow, repeated, one query per row) | a count or a timing on realistic input, taken before the edit with the command that will take it again after |
| a rule a gate enforces | the gate's source, showing what it checks |
| one layer's claim about another | both sides, a line quoted from each |
| a derived flag or constant | the definition it derives from |
| a contract change (status code, return type, thrown error) | every caller that branches on it |
| something can be **removed or withheld** (a key, a field, a limit, a file, a permission) | every reader of it, repo-wide: scripts, plugin and data folders, and the recipes or docs an agent follows. No test covers those |

Close it **before you touch the file**: a written edit argues for itself. A candidate that dies is
recorded under "Killed candidates" with its **deciding file:line**.

**Each item also names its proof**: a check that is red now and will be green after. Often it is
the probe itself (the hit disappears), otherwise a test run against the unfixed code, or the count
above. An item with no such check is one the gates cannot settle, so it is `m`.

Item fields are in `vault.md`, "Item fields". A fix that matches a strong pattern follows its
canonical example. **Severity**: critical = security gap, data loss, crash on a common path (every
`sec` finding is critical); high = wrong on the golden path or a common edge case; medium = paper
cut or latent risk; low = polish. Mostly "high" means recalibrate.

## Phase 6: Present

One table (`#`, lens, severity, effort, probe, title, anchor, proof), then each item's fields, then
`Clusters:` for items that ship together, with their order.

## Phase 7: Triage and build

**`xs` and `s` are accepted without asking**, because the repo's gates can settle them. An `m` or
`l` needs a judgement the gates cannot make. Two properties make this safe and may not weaken: the
**Phase 5 premise gate applies in full**, and **every item is its own gated atomic commit**, so an
unwanted one reverts alone by sha.

- **Auto band**: print the plan (file, change, proof per item) so the user can interrupt, then
  build. **Built and committed, never parked**: a `.patch` file is an unbuilt item. A small item
  that cannot be built is deferred or re-sized to `m`, and said so.
- **Triage band**: ask once, about these only, each with the one thing only the user can decide.
  Enter means none.
- **`--triage-all`** is still ONE question: `m`/`l` items singly, the small band as one option with
  per-number exclusion.
- **Nobody answered is not "none".** Unattended, or no reply: the item is `decided: unasked`,
  written in full to the sweep note, never put in `passes.md`, so the next pass raises it again.
  Say how many went unasked.

**Size the whole change**: edit, test, every locale, doc-sync, visual check. Between two buckets
take the larger. **What the gates cannot settle is `m` at minimum, however small the diff**: a
credential, "does this look right". A behaviour you watched in the running product before and after
the edit is settled. Reusing an established visual mark, asserted by a DOM
test, keeps its size; a new visual treatment is `m`. `m` means "needs a decision", not "takes an hour".

### Gate baseline, once, before the first edit

Run the overlay's `## Gates` set; with none, lint + typecheck + the area's tests. Name anything
skipped. Record command, result per stage and counts verbatim. **"Pre-existing" must quote this
line.** A scoped run is fine while editing and is called scoped wherever its numbers appear.

### Per item, in risk-ascending order

1. Run the proof and see it red. Edit. Run it again and see it green, then the gates for what the
   edit touched. **A red gate is classified before you act on it**: read
   `${CLAUDE_SKILL_DIR}/references/red-gate.md`. Never `--no-verify`, never `--amend`.
2. **Before changing a contract, read its callers.** A DELETE made to 404 "for symmetry" broke a
   client that rolls back on `!res.ok`. Read a source guard's pattern before restructuring a call it
   pins, and in any guard you write prefer a literal substring to a regex.
   **When the same fault can be written again elsewhere**, the item includes what refuses it: a type, a lint
   rule or a test over every site. Otherwise the body says that nothing holds it.
3. **Stage, verify and commit in ONE shell call**; concurrent sessions rewrite the index between
   calls. `git add <path> <path> && git diff --cached --stat`, never `-A`, `.` or `-u`. A file you
   did not add was staged by someone else: `git restore --staged <path>` it and check again. An
   insertion count far above your edit means rewritten line endings: normalize and re-stage.
4. **Commit in the repo's own convention**, read once per run from the `commit-msg` hook, the repo
   law and `git log --oneline -15`, including any doc-sync trailer. The why, the proof before and
   after, and `explorer <version>, run <id>, item <n>, probe <id>` go in the **body**. Write the
   message with the file tool and use `git commit -F <file>`; context names carry `&`.
5. **Check it landed in YOUR commit**: `git log -1 --format=%h -- <path>`. If another session's
   commit absorbed it, say so and do NOT re-apply it.

Two items in one region of one file still land as two commits, one after the other. An item an
earlier commit made redundant is dropped and recorded.

**Repo law is binding** (`## Repo law`, else the rules file, else the surrounding code). An item
that cannot honor it is deferred, never shipped half-converted, and so is one that needs more than a
handful of locale keys. Size caps apply to test files too: add a sibling file.

**Visual changes** follow `## Smoke` before the commit, after one `curl` of the page title shows the
server is this repo's app. With no `## Smoke`, say plainly the change was NOT visually verified.

**The tracked ledger lines ride with the work.** `.ai/registry-leads.jsonl`, and
`.ai/consults.jsonl` where the repo tracks it (`git ls-files` tells), are committed with the fix or
in one closing commit. An ignored file is never force-added. The run leaves nothing it wrote dirty.

## Phase 8: Sweep note

Write `Explorer/sweeps/{YYYY-MM-DD}-{area-slug}.md` from the template in `vault.md`: the pick line,
probes with their counts, each item's premise and proof, every killed candidate with its deciding
file:line, and what was not carried.

## Phase 9: Memory

- **Declines**: only a human's explicit "no" to an `m`/`l` item. Ask why once, for all of them
  together, note the reason in the sweep note, and fingerprint the item in `passes.md`. Unasked,
  deferred and auto-band items are never fingerprinted: a fingerprint hides the item from every
  later pass.
- **Lessons**: append to `Lessons/{date}-explorer.md` which probes paid and which came back empty. A
  decline reason seen in 3 or more runs is offered for `explorer-preferences.md`.
- **Coverage**: update the area's row, with `Contexts:` as exact map names and `Lenses:` as a
  running union. Date only the picked lens and any lens whose probes ran; the next pick trusts it.
- **Release the claim**; close the active-runs entry with the shas, or `aborted (<reason>)`.

## Phase 10: Summary

Print the block from `vault.md`, "Final summary". Say without being asked what was built on the
user's behalf, under which shas, and what the gates could not settle.

## Notes

- **Other people's work.** Never stash, reset, discard or clean anything this run did not write
  (`git stash`, `git reset --hard`, `git restore` or `git checkout --` on the working tree, `git
  clean -f`). An anchor file with someone else's uncommitted changes: ask "commit them first, or
  layer on top?" (default: layer on top). After an isolated-index commit, resync only your own
  paths with `git reset HEAD -- <own paths>`.
- **Calibration.** Declines say little here. Read how often a run stops short of 10, how many
  candidates were killed, and any revert of an auto-accepted commit, which means sizing runs small.
  Three runs in a row with zero accepted, or with nothing ever killed or declined, mean the bar is
  off: reread those sweep notes.
- **When `pick.mjs` reports few open pairs**, switch to `/architect` or a `/scan-sweep` challenge
  round.
- **App coverage** (`contexts: tracked`): in a repo with a `.personas/` directory, read
  `${CLAUDE_SKILL_DIR}/references/personas-outbox.md` before finishing and append one node per
  context worked on. Otherwise skip silently.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"explorer@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
<!-- /clause: knowledge-sync -->

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill explorer --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"explorer","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
