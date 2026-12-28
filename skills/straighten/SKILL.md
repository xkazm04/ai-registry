---
name: straighten
description: "Drain the fleet's version debt against the registry in one sitting. Run from the registry checkout when a bundle landing, a context-map rebuild, a rename or an uncommitted converge rebuild has left registry maps behind. Classifies every checked-out project's .ai/registry-map.json so that somebody's uncommitted verdicts are never touched, rebuilds the rest, prints one debt table across the fleet (stale verdicts ranked by contexts x revisionsBehind, plus orphaned and arrived contexts), then drains it in order with /conform --stale, one judge per project or n read-only judges and one merge with --wave <n>. Commits each map alone in its own project and refreshes the fleet-coverage report. Never merges or pushes. To judge one repository only, use /conform. Invoke with /straighten [--project <slug>] [--budget <n>] [--wave <n>] [--dry-run]."
category: ai-native
memory: project
version: 1.4.0
tags: registry-map, conformance, stale, orphans, fleet, version-debt
argument-hint: "[--project <slug>] [--budget <n>] [--wave <n>] [--dry-run]"
---

# Straighten - drain version debt across the fleet

`/conform` judges one repository, a few pairs at a time, and writes each verdict beside the digest it
judged against. When a subject moves in the registry, every project that judged it falls behind and
nobody is standing in those repos to notice. When a context map is rebuilt, contexts disappear (their
verdicts become **orphans**), arrive (`arrived: true`, unjudged) or are renamed (verdicts carried under
`renamedFrom`). This skill walks the fleet **from the registry checkout** and drains that debt in order.

It writes, inside a project, `.ai/registry-map.json` and the pathspec commit that records it, plus the
files the parallel merge owns under `--wave`. In the registry it refreshes the generated
`librarian/fleet-coverage.md`.

**Propose, never adopt.** It may rebuild, judge and commit inside each project. It never pushes and never
merges. It opens a branch only when that project's own law forbids a commit on the current one: then the
commit lands on `chore/registry-map-straighten`, and the report names the branch and says that nothing
was merged or pushed.

## Project overlay

This skill reads no config of its own. Everything it needs is already on disk:

| Input | Where | If missing |
| --- | --- | --- |
| the fleet | `<registry>/projects.json` (`projects.<slug>.checkouts.<machine>`) and the gitignored `<registry>/.machine.local.json` (`machine`, optional `root`, `overrides`) | stop: the builder cannot resolve a checkout either |
| a project's contexts | `<checkout>/context-map.json` | skip the project and say so |
| a project's law | its `CLAUDE.md` / `AGENTS.md` (branch rules, commit format) | commit on the current branch with the message below |
| the conform method | `<registry>/skills/conform/SKILL.md`, called and never re-implemented | stop |

`<registry>` is `$AI_REGISTRY_DIR`, else the checkout this skill is linked from; write the real path into
every command. `<scratch>` is a run-scoped directory in the session's scratchpad, never a shared `/tmp`
path. A note for the next run about one project goes to `.claude/straighten/config.md` in **that
project**, under `## Skill improvement log`, never into this file.

## Flags

```
/straighten                        # every project on this machine, budget 3
/straighten --project <slug>       # one project
/straighten --budget <n>           # projects to drain this run (default 3)
/straighten --wave <n>             # drain each project with n read-only judges + one merge (n <= 8)
/straighten --dry-run              # classify, rebuild to scratch, print the table; writes to no project
```

`--wave` changes how a project is drained, not how many: `--budget` still counts projects.

## Phase 0 - the roster, and a class for every map

A project is **on this machine** when `checkouts[<machine>]` (or a local `overrides[<slug>]`) names a
directory that exists. Keep those with a `context-map.json`. Print the roster before touching anything,
with the reason for every project left out ("not checked out here", "no context-map.json", "not
selected").

A modified map is **not** evidence that someone is mid-edit: `converge.mjs` rewrites every map and
commits none, so most of the fleet can read modified with nobody working. Classify each one:

```sh
node ${CLAUDE_SKILL_DIR}/scripts/map-state.mjs classify --checkout <checkout> --slug <slug> --scratch <scratch>
```

It rebuilds from the project's HEAD inputs into scratch, compares with the working copy as JSON (line
endings and key order are not differences) and prints one class. The project tree is not written.

| class | means | this run |
| --- | --- | --- |
| `clean` | matches HEAD | rebuild, commit if the rebuild changed it |
| `current` | differs from HEAD only in `generatedAt` / `projectSha` | rebuild; restore it if still only stamps |
| `generator-dirty` | no judgement field differs from the rebuild; only generator-owned fields do | rebuild and commit |
| `dirty` | a judgement field differs, the map is staged, `context-map.json` has uncommitted changes, or nothing could prove otherwise | **never touched**: not rebuilt in place, not drained, not committed |
| `missing` | no map on disk | if HEAD holds one, somebody deleted it: treat as `dirty`. Otherwise build it and commit |

Print a `dirty` row's `diffs`, so the owner sees what this run stepped around. A false `dirty` is the safe
error; a false `generator-dirty` would commit somebody's work under a rebuild message.

The classifier also prints a `hazard` when a commit would rewrite line endings. A project with a hazard
is rebuilt but not committed, and the report says why.

## Phase 1 - rebuild every map

There is one builder; do not write a second loop around the maps.

- **Whole fleet, no `dirty` project:** `node <registry>/scripts/converge.mjs --only maps`.
- **`--project`, or any project `dirty`:** `node <registry>/scripts/build-registry-map.mjs --project <slug>`
  once per non-dirty project. converge has no project filter and would rewrite the dirty maps too.
- **`dirty` projects, and every project under `--dry-run`:** the same command with
  `--out <scratch>/<slug>.registry-map.json`, for the table only.

Then read each project's churn: `build-registry-map.mjs --project <slug> --churn` (with the same `--out`
for a scratch build). It prints orphaned verdicts, arrived and renamed contexts, and stale verdicts. The
builder carries every verdict forward, so a rebuild loses nothing a person wrote.

Unless `--dry-run`, classify every project rebuilt in place again and act on the new class:

- `current`: `git -C <checkout> restore -- .ai/registry-map.json`. Never commit a stamp.
- `generator-dirty`, or a changed `clean`: check, then commit the map alone:

```sh
git -C <checkout> diff --cached --name-only
git -C <checkout> diff --numstat -- .ai/registry-map.json
git -C <checkout> diff --numstat --ignore-cr-at-eol -- .ai/registry-map.json
git -C <checkout> commit -m "chore(registry-map): rebuild after <reason>" -- .ai/registry-map.json
```

The first line shows what a sibling has staged; the pathspec commit leaves it staged. The two numstat
lines must agree: when they differ, the commit would rewrite every line ending, so skip it and report the
hazard. A map git has never seen needs `git -C <checkout> add -- .ai/registry-map.json` first, because a
pathspec commit cannot name an untracked file. `<reason>` is the first that applies: `fleet rebuild` (the map was `generator-dirty`),
`subject digests`, `context-map rebuild`, `fleet straighten`. Never `git add -A`, never a second path.

## Phase 2 - the debt table

From every rebuilt map, take each pair marked `stale: true` and every entry under `orphans[]`:

```
project | subject | contexts | revisionsBehind | days since changedAt | stale verdicts | orphaned
```

- `contexts`: how many of the project's contexts pair with the subject.
- `revisionsBehind`: the pair's `revision - evaluatedRevision`. With no `evaluatedRevision`, print
  `unknown (pre-revision verdict)`, never `0`: unmeasured is not zero.
- `orphaned`: the subject's verdicts whose context left the context map.

Sort by `contexts x max(revisionsBehind, 1)` descending; an unknown row ranks **after** every known row
with the same `contexts`. Then list each orphan (`project | key | name | paths | verdicts carried`) and
each arrival (`project | context | subjects`). Mark `dirty` projects' rows `(dirty - not drained)`.

Under `--dry-run` this table is the whole output; stop here.

## Phase 3 - drain, in table order

Take each **distinct project** from the top, skipping `dirty` ones, until `--budget` projects are drained.

**With `--wave <n>`:** read `${CLAUDE_SKILL_DIR}/references/wave.md` before spawning anything and follow
its nine sections. Its limits, which nothing here loosens: `n` at most 8; 3-6 pairs per judge; workers
write one run file each and never the map; the merge always names this wave's files with `--only`; a
failed `verify-merge` is a stop, not a warning.

**Without it, one judge:**

1. In that checkout, run conform's own procedure as `/conform --stale`, with its own budget of 3-6 pairs.
   Do not widen it: a judge that skims forty pairs produces forty guesses. Arrivals come next in
   conform's pick order.
2. Orphans are decided by conform's Orphans step: **adopt into `<context>`** or **leave**. A run never
   hand-deletes an orphan; it is a verdict somebody paid for. **Without an operator, leave.**
3. Every verdict carries `evaluatedAgainst` **and** `evaluatedRevision` from the subject's index entry.
   Without the second it returns to this table as `unknown`.
4. **Rebuild before the commit:** conform writes rows, never the header `stats`, and the fleet report
   reads the header. Run `build-registry-map.mjs --project <slug>`, count `stale: true` rows yourself and
   check that `stats.staleVerdicts` agrees.
5. Commit as in Phase 1, with the same line-ending check and the message
   `chore(registry-map): straighten <n> stale verdict(s), <m> orphan(s) adopted`.

## Phase 4 - report

Unless `--dry-run`, run `node <registry>/scripts/converge.mjs --only report`. It rewrites
`librarian/fleet-coverage.md` from the maps' headers; this run does not commit it, so name the file.
Then build the debt table again from the maps' **rows** and print **before** beside **after**, with:

- each commit: `<slug> <sha> <message>` and the paths it named;
- every project's class, the projects skipped, and those rebuilt but not committed, each with its reason
  (a `dirty` one with its `diffs`);
- under `--wave`, per project: workers, the merge funnel, the `verify-merge` result, the anchors checked;
- orphans adopted, orphans left, arrivals judged;
- the rows the budget did not reach, which is where the next run starts.

Close with what the registry owes, as conform's step 6 does: coverage questions and upward lessons go to
the registry, not into any project.

The run log of `## Skill Reflection` goes to the checkout of each project whose map this run changed. Only
a fleet run that changed no map logs in the registry checkout.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"straighten@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill straighten --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"straighten","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
