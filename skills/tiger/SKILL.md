---
name: tiger
description: "Find a product's most valuable feature area and decide, with a council of CLI model seats from two labs, what to build there next. Use when the strongest part should become markedly more valuable and a person will choose what gets built - not for a defect sweep (scan-sweep), product-wide ideation (perfect) or competing UI prototypes (contest). Ranks areas by value evidence and writes a dossier; each seat proposes moves blind, then rates and fuses the anonymous pool; the caller checks every premise in the code, counts cross-seat agreement and presents one scope as a multi-select approval. Builds only what was approved, each item with its own check, and keeps a per-seat ledger. Default seats: GPT 6.2 Astra (codex), Claude Opus 5.5, Claude Fable 5.2; a seat that fails its probe is skipped and named. Invoke with /tiger [<area>] [--seats engine:model@effort,...] [--rounds 1|2], /tiger hunt, /tiger resume <run>, /tiger status."
category: workflow
memory: vault
version: 3.7.0
tags: value, feature-area, multi-model, council, brainstorm, evolution, scope, approval
argument-hint: "[<area> | hunt | resume <run-id> | status] [--seats engine:model@effort,...] [--rounds 1|2] [--ceiling-min 40]"
---

# Tiger - find the strongest part, and decide what to build there

One model asked "how do we improve this product?" picks the area it saw first and returns its
first good idea. Tiger adds four things to that request, and every phase serves one of them:

1. **The right area**, picked by value to users and not by where the commits are.
2. **Blind agreement**: seats from different labs answer the same dossier without seeing each
   other, so a move several of them reach alone stands out.
3. **Checked premises**: every claim a proposal makes about the code is read in the code
   before the idea is scored.
4. **Approval item by item.** Nothing is built that a person did not select.

**When a plain request is better:** the person already knows the area and the change; the
area is small enough that one session can hold it; or only the pick is wanted (`/tiger hunt`
answers that with no seats). A full council costs two rounds of 10-40 minutes and about $6
per Claude seat (the other CLIs report no cost).

## Project overlay

The overlay is the `tiger/` vault. With none present the skill runs on the defaults and
creates `tiger/hunts/` at the first `init`.

| Path | What it holds |
|---|---|
| `tiger/config.md` | optional: `seats:` [the default roster], `exclude:` areas never hunted [none], `constraints:` copied into every dossier [none], `ceiling_min:` [40], `rounds:` [2]. The script does not read this file: pass `seats` and `ceiling_min` as flags |
| `tiger/hunts.md` | one row per hunt: date, area, thesis, approved / landed counts, link |
| `tiger/hunts/<date>-<slug>/` | one run: `run.json`, `brief.md`, `pool.json`, `pool.md`, `verdict.md`, `verdict.json`, `scope.md`, `outcome.md`, and a gitignored `_logs/`. Machine paths stay in `_logs/`; nothing committed carries one |
| `tiger/seats.jsonl` | the seat ledger, one row per seat per run |
| `tiger/backlog.md` | approved-not-landed and kept-not-chosen items, rolled forward |

A **2.x vault** (`tiger/README.md`, `engine/`, `characters/`, `sessions/`, or the older
`Tiger.md` / `call-sites/`) is evidence to read and is never rewritten; append v3 items to its
`backlog.md` under `## tiger 3 hunts`.

**The repository's privacy rules outrank this skill's.** Before the first write run
`git check-ignore -v tiger/`. If the path is ignored, write the vault there, leave it
uncommitted, never `git add -f`, and say so in the report.

## The council - seats

A seat is `engine:model@effort`, run headless without the operator's own configuration. The
engine table is `../contest/scripts/lib/participants.mjs` (`claude`, `codex`, `grok`, `agy`,
`muse`). The default roster is the owner's choice (2026-11-25) and is exactly:

| Seat | Lab |
|---|---|
| `codex:gpt-6.2-astra@xhigh` | OpenAI |
| `claude:claude-opus-5-5@xhigh` | Anthropic (a separate process, never the judge's own context) |
| `claude:claude-fable-5-2@xhigh` | Anthropic (likewise) |

Add another model only when the person names it in `--seats` or the overlay (Gemini, for
example, is `agy:gemini-4-argon@high`).

**A missing seat never stops the run, and is never hidden:**

- **Probe before every council.** `tiger.mjs probe` sends each seat one word. No CLI, failed
  auth, a quota error or a wrong reply skips that seat for the run.
- **A passed probe does not promise an answer.** A seat can meet its usage limit minutes
  later. `convene` names each seat that did not complete: retry it once with `--only
  <seat-id>`, then go on without it.
- **Skip, never swap.** Do not put a smaller or different model in an unavailable seat's place
  unless the person asks for it.
- **Label what is left.** One lab only: the scope is `single-family`. One seat: there is no
  agreement to count, and round 2 is skipped. No seat: there is no council. Say that, write your
  own proposals into the scope with the same premise checks and the same approval gate, and
  never present them as a council's.
- `scope.md` opens with the roster: who answered, who did not, and why. The person reads that
  before choosing, not in the closing report.

## Modes

- `/tiger [<area>]` - the full hunt. An `<area>` (a path, a context-map group name or a bp
  feature slug) skips the area question.
- `/tiger hunt` - Phase 1 only: the ranked table and a recommendation, no council, no writes.
- `/tiger resume <run-id>` - continue from the last completed artifact in the run directory.
- `/tiger status` - read `hunts.md`, `backlog.md` and `seats.jsonl`: past hunts, open items,
  whose ideas get approved and land. Read-only.

**Several areas in one go:** one subagent per area runs Phases 2-5 in its own run directory.
Only the caller writes `hunts.md` and `backlog.md` and runs `ledger`, one run at a time.
Compare the scopes before the approval gate: two areas often ask for the same mechanism, and
that is one item, not two.

Script: `node ${CLAUDE_SKILL_DIR}/scripts/tiger.mjs <cmd>`, below as `tiger.mjs`.

## Phase 0 - preflight

Read the overlay, `tiger/hunts.md` and `tiger/backlog.md`. An area hunted in the last 60 days
is not hunted again unless the person names it: its open backlog items are the better next
step, and the report says so. Then the privacy check above, and
`tiger.mjs probe [--seats ...]` for the live roster (a hunt-only run needs neither).

## Phase 1 - hunt the most valuable area

`tiger.mjs hunt --root .` prints context-map groups (preferred: named areas, with the use
cases and major flows that run through them), directory areas ranked by 180 days of git heat,
and the value sources this repository has.

**Heat is where work went, not where value is.** Read the value sources, then pick by value to
users: the flows the product exists for, what its README sells, what users would miss first.
Churn can mean value or trouble: check which. Leave out what the overlay excludes and plumbing
with no user-facing job (a hunt that picks one says why). Name the hottest area beside your
pick, and say in one line why the pick is the same or different.

Interactive: ask once (single-select) with the top 3, each with a one-line case and its
evidence, recommended one first. Unattended, or `<area>` given: take it and state the case in
one line.

## Phase 2 - the dossier

`tiger.mjs init --root . --area <path[,path]> [--slug s]` creates the run directory and
`brief.md` (from `references/brief-template.md`). Fill every section; `convene` refuses a brief with template markers left. All seats
read only this file, so an error in it reaches every proposal:

- **Facts with `path:line`, not ideas.** Say precisely what the area does well, because that is
  what the seats evolve. List rejected directions so that no seat proposes them again. Copy the
  overlay's `constraints:` verbatim.
- **Open the anchors a subagent gave you** before they go in; some will point at the wrong line.
- **Measured state is re-run, not quoted.** A committed evidence file is a reading from the
  commit that wrote it. For each number a proposal could stand on, run the repository's own
  script at the dossier's commit and cite the command. If it has none, label the number with
  its commit and date. A claim about what was merged or shipped is checked in git, not in a
  tracker. "Not measured" is a valid entry.
- If the area calls an LLM, point the seats at `${CLAUDE_SKILL_DIR}/references/llm-lens.md`
  (its absolute path) and at any 2.x engine notes for its call sites.

## Phase 3 - round 1: propose blind

`tiger.mjs convene --run tiger/hunts/<id> --round 1 --seats <live roster>` runs every seat in
parallel in one read-only checkout of the dossier's commit (`C:/t/tiger-<id>` on Windows;
`$TIGER_WORK` moves it), prompted from `references/seat-round1.md`. Each returns 3-6 proposals with anchors, evidence, effort, risk and an
observable check, at least one of them a `leap`. Launch it in the background and wait for it.
A change found in that checkout afterwards is recorded in `run.json` as a defect.

Then `tiger.mjs pool --run ...` gives every proposal an id in mixed order, checks that its
anchors exist, and writes `pool.md` (no seat named) and `pool.json` (seats named: do not open it
yet). When the output says a seat's proposals lack an outcome, a mechanism or a check, that seat
ignored the format: read its `_logs/r1/<seat>/final.md`, and rerun it with `--only <seat-id>
--force` if the content is not there.

## Phase 4 - round 2: rate and fuse

The default with 2 or more live seats; skipped with `--rounds 1`. `tiger.mjs convene --run ...
--round 2` (`references/seat-round2.md`): each seat rates the proposals after checking their claims, and adds up to 2 fusions
that beat their parents. Run `pool` again: it appends the fusions and the peer scores, leaving
out a seat's ratings of its own ideas.

## Phase 5 - judge and compose

Read `${CLAUDE_SKILL_DIR}/references/verdict.md` first; it holds the triage table, the scoring,
the clustering and the approval format. What it must produce:

- `verdict.md`: one row per proposal, its premise checked at its anchors **before** its value is
  scored, and a reason for every one dropped.
- `verdict.json` with `items` (the clusters), then `tiger.mjs agree --run ...`: how many seats
  and labs reached each item alone, as counts, so the judge stays blind.
- `scope.md`: the roster line, a one-sentence thesis, 4-12 items in tiers (core, supporting,
  leaps) in dependency order, each with its outcome, effort, check, source ids and agreement,
  and what was left out and why.

## Phase 6 - the approval gate

Present the thesis in two sentences, then the scope as multi-select questions, one per tier,
core first. **Nothing unselected is built. An unattended run stops here** with `scope.md`
written and its path reported; a run never approves its own scope.

If an approved item depends on one the person left out, they have not made that decision yet:
ask once, single-select - carry only the minimum the item needs, build the dependency too, or
defer the item. Then complete `verdict.json` (`references/verdict.md` has the shape).

## Phase 7 - build what was chosen

Read `${CLAUDE_SKILL_DIR}/references/build.md` before the first item: worktrees, lanes, the
builder's brief, merging, cleanup and shipping. Build on a run branch in a short-path worktree,
never by switching the main checkout's branch.

For each approved item, in dependency order: re-read its anchors at the current HEAD; measure
again any number it stands on (a premise that moved is reported, and the item may stop there);
implement; run its check and the repository's own gates; commit by the repository's convention
(never `--no-verify`, never push unless asked). Then one row in `outcome.md`: item, commit, the
check's actual output.

- **An item whose check fails is `failed`**, kept in `outcome.md` with the output. Never drop it
  quietly or re-scope it into a pass.
- **The caller runs each check itself** before counting an item landed, whoever built it.
- **Stop and ask** when an item needs a decision the person did not make.

## Phase 8 - record

1. Add `landed` and `landed_items` to `verdict.json` and run `tiger.mjs ledger --run ...`. Report
   its table with the items-led column beside the per-id counts: an idea folded into a big
   cluster counts as landed for its seat, so the per-id columns read flat. A cost a CLI does not
   report is `n/a`. When the leads all come from the judge's own family, say so.
2. Add the run's row to `hunts.md`. Add approved-not-landed and kept-not-chosen items to
   `backlog.md` with their pool ids and the run link.
3. `tiger.mjs clean --run ...` removes the seats' checkout; `build.md` covers the builders'.
4. Commit the vault on the run's branch, unless it is ignored.
5. Report: the area and why, who answered and who did not, the thesis, approved and landed items
   with check results, the seat table, cost and wall time, what was left out.

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"tiger@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill tiger --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"tiger","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
