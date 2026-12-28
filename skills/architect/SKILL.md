---
name: architect
description: "Scan a codebase for structural patterns: weak ones to upgrade, strong ones to codify, and gates that no longer fire. Use for a rare, deliberate architecture session on one theme (error handling, state, types, build) or one area, or to work down its decision backlog. Every surviving finding ends as an ADR, a lint rule / CI gate / test guard, a rollout plan or a shrink-only ratchet, never as prose. Modes: scan (one theme, parallel angles), area (one area), gates (prove each gate fires with a planted violation on a scratch copy), resume (refresh and execute one queued decision), status (read-only: re-measure every pending ADR). For small per-area fixes use /explorer; for outside sources use /research."
argument-hint: "[scan|area|gates|resume|status] [theme or area]"
category: workflow
memory: vault
contexts: tracked
version: 1.12.0
model: sonnet
---
# Architect

A heavy scan for **structural patterns**, run rarely and on purpose. The payoff is a class of bugs
removed, a library swapped, or a habit turned into an enforced rule. Decisions live in a vault, so
one session can fill the backlog and later ones work it down.

**Deliverable contract: every finding ends as an artifact.** A finding that survives triage ends as
exactly one of:

- **(a)** an ADR in the vault (Phase 7b or 8a);
- **(b)** a lint rule, CI gate or structural test (Phase 7B);
- **(c)** a rollout plan with per-PR steps, in the ADR's Rollout section;
- **(d)** a **shrink-only ratchet pinned to the dry-run count**, for a migration too large for one
  session: today's offenders are the allowlist, a new offender fails, a converted site must remove
  itself, and the list may only shrink.

A proven negative (Phase 3d) ends as (b): the gate that keeps the bug class absent. Only `drop`
needs no artifact, and it is recorded with a reason. If a surviving finding has none of the four at
Phase 12, the run is not done.

## Project overlay

Everything about one repository lives in **`.claude/architect/config.md` in that repo** (tracked).
Read it in Phase 0. YAML keys: `product`, `stack`, `vault`, `vault_subdir`, `context_map`,
`coverage_context_source`, `base_branch`, `worktree_root`, `active_runs_ledger`,
`knowledge_registry`, `knowledge_domains`. Sections: `## Context sources`, `## Area menu`,
`## Theme menu`, `## Gates`, `## Repo law`, `## Docs vehicles`, `## Knowledge registry`,
`## Lint vehicle`, `## Test guard vehicle`, `## Smoke`, `## Baseline exclusions`.

**The run works with no overlay**: every key has a default. When there is no overlay, or a key you
need is missing, read `${CLAUDE_SKILL_DIR}/references/overlay.md` for the meaning and the default,
and say in the opening line that defaults are in force.

## Input

Every prompt is a numbered menu: a digit picks, Enter takes the default, `other` takes free text.
Triage replies use `<id>=<verdict>` (`1=2 2=1`, `all=2`). End each phase's output with a `Next?`
block of 2-5 numbered actions. If the user already named a mode, theme or area, do not ask again.

### Q1 - Mode

| # | Mode | What runs |
| --- | --- | --- |
| 1 | `scan` (default) | one theme, parallel angles: Q2a, then Phase 3 |
| 2 | `area` | one area, same angles bounded to its files: Q2b, then Phase 3 |
| 3 | `gates` | prove the theme's gates still fire: Q2a, then [gates mode](references/gates-mode.md) in place of 3a-3b, then 3c onward |
| 4 | `resume` | execute one queued decision: Phases 0-1, then [resume and status](references/resume-status.md) |
| 5 | `status` | read-only refresh of every pending ADR: Phases 0-1, then § Status mode in the same file; the run ends there |

### Q2a - Theme (scan, gates)

1 other, 2 state-management, 3 error-handling, 4 ipc-boundary, 5 data-modeling,
6 testing-strategy, 7 async-patterns, 8 type-safety, 9 build-tooling, 10 pick for me (default: the
stalest theme in `coverage.md`), plus the overlay's `## Theme menu`. A one-word vague theme gives
shallow findings, so ask once more if `other` is thin. For "performance", ask which axis: cold
start, interaction, steady-state CPU, or memory growth. The findings rank differently on each.

### Q2b - Area (area)

1 other (path fragment, keyword or context id), 2-9 from the overlay's `## Area menu`, 10 pick for
me (default). With no menu, derive up to 8 from the context map's groups, else the top-level source
folders, and say which.

## Phase 0: Overlay and vault

Take the first `vault` candidate that exists. If none does, use `<repo>/.architect/` and **create
it**: a missing vault is never a reason to stop. Git-ignore a fallback vault when another agent
shares the branch. Open with one line: which vault, overlay found or not, registry found or not.

The vault holds, under `$VAULT/<vault_subdir>/` (written `Architect/` below): `scans/`,
`decisions/`, `backlog.md`, `strong-patterns.md`, `weak-patterns.md`, `coverage.md`; and beside it
`Patterns/architect-preferences.md` and `Lessons/{date}-architect.md`. If one of them is missing,
load [the bootstrap templates](references/vault-bootstrap.md) and create it.

**Before the first edit of the working tree**, if the overlay names an `active_runs_ledger`, follow
§ Coordination in [the execute reference](references/execute.md), and again at the end. Without a
ledger, `git status` is the coordination surface: note other people's uncommitted work and never
sweep it into your commits.

## Phase 1: Load context and memory

### 1a. Sources

Report in one line which context sources exist. A missing one narrows the scan and never stops it.
With none at all, derive a provisional area list from the top-level source folders and say so.

### 1b. Read in order

0. **The governing registry subjects, before any sub-agent is briefed.** Ask the registry's front
   door: `registry_query`, or `node <registry>/scripts/registry-query.mjs "<theme as a decision>"`.
   Open the golden path and the techniques whose `use_when` fits. The overlay's theme-to-subject row
   is a hint to check against that answer, because subjects are added after it was written. This
   read changes the run: a finding becomes a deviation from a named standard, a fix the standard
   already rejected is not proposed, and a habit that looks strong can turn out to be a documented
   anti-pattern. If the registry is silent where the repo is right, that is a contribution back (the
   `registry` vehicle in Phase 7B). With no registry, judge against the repo's own rules and say so.
1. **The repo's own decision records** (an ADR folder), when the theme touches one. A record names
   the test that pins it: check that claim, do not trust it.
2. The architecture digest the overlay names, in full. Then the area taxonomy, the rules file, and
   any design-system doc.
3. `strong-patterns.md`, `weak-patterns.md`, `backlog.md`, `coverage.md`, the preferences file, and
   the 3 newest `Lessons/*-architect.md`.

**First run in a vault:** those files are empty. Say "vault empty: no cross-check, no aging
patterns", and skip Phase 1d and Phase 4.

### 1c. Freshness

Warn, never stop, when the area taxonomy is over 30 days old or 200 commits behind. If the context
map's `provenance.git_commit` is behind `HEAD`, `node <registry>/scripts/personas-door.mjs contexts
refresh` updates it from git alone; `contexts plan` and `contexts apply` re-judge what it flags. It
writes the map, so never in `status` mode.

### 1d. Aging strong patterns

An entry in `strong-patterns.md` is **aging** when its `Codification status` is `noted`, it was
identified over 60 days ago, and it was not reviewed in the last 30. Hold the list for Phase 5.

## Phase 3: Parallel scan (scan, area)

### 3a. Pick 3-5 angles

1. **Usage map**: where the concept appears, counted and grouped by module, and how its shape varies.
2. **Type and contract**: consistent types, respected boundaries, leaks.
3. **Failure mode**: what happens when it fails, how it recovers, who sees it.
4. **Performance surface**: hot paths, blocking work, N+1, bundle weight.
5. **Test coverage**: tested at the right layer, and the gaps that hide regressions.
   **Swap it for enforcement coverage when the repo has gates** (custom lint rules, structural tests,
   ratchets, a rules file that names them): inventory each gate and state what it observes versus
   what the standard wants (G1-G2 in [gates mode](references/gates-mode.md)). The angle reports; the
   main session runs the probes (G3). A gate that never had a violation is invisible to every other
   angle.

Swap in a sharper angle where the theme has one: subscription and re-render footprint for state,
auth and validation at the boundary for ipc, migration history and schema-versus-types drift for
data, fixture duplication for tests, an any-leak audit for types, config drift across packages for
build. In `area` mode, bound every angle to the files the area's contexts list.

### 3b. Brief the agents

Launch them in one message, read-only (`Explore`). Each brief stands alone:

```
You are scanning the {product} codebase ({stack}) for {angle}.
Theme: {theme}. {Area mode: only files under {paths}.}
Standard: {the golden path's rules and the techniques that fit, quoted}
Background: {one paragraph; every number followed by the command that produced it}
Questions: {3 questions specific to this angle}

Report:
- Observed shapes: each distinct pattern, with file:line examples
- Inconsistencies and outliers: which files differ, and what a comment there says about why
- Correct copy: does a right version of a weak pattern already exist in this tree? Where?
- Counts: each with the command that produced it
- Smell strength: 1 (healthy) to 5 (active drag)

Be even-handed: this may turn out to be a strength worth a lint rule. Check the premises above and
report any that is wrong. Report shapes, not every match. Do not claim when or why something
changed: that needs git history.
```

**A number in a brief carries its command, or is left out.** The agent takes it as fact.

**If the harness refuses an agent**, do not retry and do not drop the angle. Run its brief yourself,
mark it `main session (agent refused)` in the scan note, and count it as an angle. A theme that
reduces to a countable predicate loses nothing this way; one that needs wide reading does, so say
which it was.

### 3c. Synthesize, then verify

Look for:

- **Conflict**: one angle calls it a strength, another a weakness. Read all the sites before you
  choose: apparent drift can be a deliberate layering, and a comment often says so.
- **Convergence**: several angles flag one module.
- **Surprise**: something no angle expected.
- **Internal precedent**: the same pattern implemented TWICE at different levels of rigour, where one
  copy drifted. Its cousin is the **unfinished generalization**: a documented fix applied to one site
  while the others keep the defect. For each weakness, ask whether a correct version already exists
  in the tree. These are the cheapest findings a mature repo has: the design argument is already won.

Then verify in the main session, before anything reaches the user:

- **Re-run every headline count and open every headline example.** If the example is wrong, the filter
  behind it is wrong: derive the count again, do not adjust it.
- **Read every hit in the smallest class of a census.** A match inside a comment or a string is not
  an instance.
- **Check every claim about when or why** with `git log -S`. Agents read files and guess history.
- **A site you leave out needs evidence too**, the same as one you include.

If smell is 1-2 everywhere, say the theme is healthy and offer another. Do not manufacture findings.

### 3d. Output

Finding types: `weak-pattern`, `strong-pattern`, `tech-swap`, `structural-bug-class` (recurring bugs
with one structural root: fix the missing primitive, not its 14 victims), `convention-gap`,
`enforcement-gap` (a gate that is `silent` or `partial`), `proven-negative`.

- **Reach is a number**: files, call sites or components, with the command that counted it.
- **Tech swap** only at smell 4 or more, when the swap pays in a way a refactor cannot. With reach
  of 100 files or more, only at smell 5.
- Nothing listed in the overlay's `## Baseline exclusions` becomes a finding.
- **A proven negative is a finding.** A feared bug class measured at zero, with its predicate and
  command, becomes a gate that ships at `error` with nothing to migrate. List it.
- **Cap: 8 findings.** Proven negatives do not count against it. Past 8, rank by
  `(reach × payoff) / (risk × effort)` and list what you dropped in one line each.

## Phase 4: Check against the vault

- Already in `backlog.md` or `weak-patterns.md`: merge, and note the new reach. Do not open a second
  entry.
- **Contradicts an entry in `strong-patterns.md`**: treat it as the most interesting finding of the
  run. One of the two is wrong. A refuted entry gets a dated `Conflict:` line with the evidence,
  never a silent deletion.

## Phase 5: Present

A table first, one row per finding: number, type, severity, risk 1-5, effort s/m/l/xl, reach, title.
Then per finding:

- **weak-pattern, structural-bug-class, tech-swap, convention-gap**: reach; risk, with what could
  break and how to recover; effort; payoff 1-5, with what it removes or unlocks; the standard it
  breaks (`<subject>/<technique>` or `none`); current shape with 2-3 `file:line`; proposed shape with
  one `file:line` where it is already right, or a sketch; 3-7 shippable steps, breaking ones marked;
  risks with mitigations; the existing vault entry, if any.
- **strong-pattern**: reach, why it works, how to codify it, the bug that appears if it drifts.
- **enforcement-gap**: as weak-pattern, plus `Gate:`, `Checks / wants:`, and `Probe:` with the command
  and its result.
- **proven-negative**: `Predicate:`, `Command:`, `Count: 0`, `Kept absent by:` (a gate proven to
  fire, or the one proposed).

**Mark a finding that is more than one session, or that needs an owner's decision first**, so nobody
picks `execute now` without knowing. List aging strong patterns after the new ones, as `A1`, `A2`.

## Phase 6: Triage

```
Per finding:                                Per strong pattern or proven negative:
  1. execute now  - implement this session    1. codify - Phase 7B
  2. queue        - backlog it  <- default    2. note   - record, codify later  <- default
  3. drop         - not worth pursuing        3. drop   - not load-bearing; do not persist
  4. rework       - real gap, wrong shape
Per aging pattern: 1. codify <- default   2. snooze 30 days   3. drop
Reply "1=2 2=1", "all=2", "ask" (one by one), or Enter for the defaults.
```

- **execute now**: Phase 7. The menu is the scope decision, so do not ask the user to reduce it. Run
  several as one session **in ascending order of risk**, with the gate re-run between them, and state
  the order first.
- **queue**: Phase 8.
- **drop**: record `decided: dropped` and the reason in the scan note.
- **rework**: ask what shape would fit and present it again. No clear answer: queue it as
  `proposed (needs reshape)`.

## Phase 7: Execute

Read [the execute reference](references/execute.md) in full before the first edit, when triage marked
a finding `execute now` or a resume picked one. It carries isolation and its feasibility test (7a),
the ADR written first (7b), baselines and the counted dry run before any enforcement (7c), atomic
commits (7d), and the final sweep, repo law and visual check (7e-7h).

At every phase, never `git stash`, `git reset --hard`, `git restore` or `git checkout --` on a path,
`git clean`, or `git add -A` / `.` / `-u`. Never require a clean shared checkout: edit, stage and
commit only your own paths.

## Phase 7B: Codify strong patterns

When triage chose `codify`, `snooze` or `drop` for a strong pattern, read
[the codify procedure](references/codify-patterns.md) first.

## Phase 8: Backlog

For every `queue`, `note` and `codify`, and every finding a resume uncovers, read
[the backlog entries](references/backlog-entries.md): a stub ADR at `status: proposed` with its
`reach_cmd`, the backlog line, and the pattern entries.

## Phase 9: Resume and status

In [resume and status](references/resume-status.md). Both re-measure an ADR against today's tree
before anyone acts on it.

## Phases 10-12: Close out

When the triage work is done, read [close-out](references/close-out.md): reflection and coverage
(10), the scan note (11), the final summary (12). A `status` run skips it.

If a `.personas/` folder exists in the MAIN checkout (`git rev-parse --git-common-dir`, never
`$PWD`), or the Personas app dispatched the run, also read
[the coverage procedure](references/personas-coverage.md) before finishing.

## Scan or resume

At 20 pending items, resume instead of scanning. If the backlog was not refreshed in 30 days, run
`status` first. If three scans in a row led to nothing executed, say so in the close-out and ask
whether the backlog itself is the product.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"architect@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill architect --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"architect","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
