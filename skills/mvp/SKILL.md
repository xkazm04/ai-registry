---
name: mvp
category: workflow
memory: project
description: "Launch-readiness verdict and work loop for taking one dev project (typically Next.js) from advanced work in progress to its first release. Use when the question is whether a stranger can find it, use it, and what happens next. Asks what kind of launch this is, assesses 21 checklist items across 7 phases (Define, Rails, Automate, Harden, Polish, Market, Launch gate), opens with a go / no-go answer and the ranked blockers, then walks each phase with batched select decisions and builds accepted work with subagents. Delegates infra to passport-onboard, artifacts to project-populate and security to security-review. State lives in a public-safe mvp-passport.json at the target repo root. `/mvp loop` carries the work over many sessions toward a stated ship bar: a 9-dimension scorecard, a numbered backlog and user-gated milestones, resumed from files (this was the ship-loop skill). Invoke with /mvp [project-root], or /mvp loop [boot|gate|audit|recall]."
argument-hint: "[project-root] | loop [boot|gate|audit|recall]"
version: 2.0.0
---

# /mvp - first-release readiness

You assess and drive ONE repository toward its first release. Judge at the level of the
**launch decision**: can a stranger find this, use it, and can we live with what happens
next? Code perfection is not the question.

The checklist is `${CLAUDE_SKILL_DIR}/references/checklist.md`: **21 items in 7 phases,
P0-P6**. The order matters, because early items set the scope of later ones: the P0 value case
decides what P4 onboarding leads to and what the P5 landing page says. Read it before Phase A.

**Delegate, never duplicate:** `passport-onboard` owns infra wiring (hosting, CI, database,
auth infra, observability), `project-populate` owns the Personas artifacts (context map,
features, KPIs), `security-review` owns the security pass. If a delegate is not installed, say
so in the scorecard, do the item yourself against its done criterion, and write `"tool":
"none"` for it.

## Two ways to run

| Invocation | What runs | Read first |
|---|---|---|
| `/mvp [project-root]` | the launch verdict and one walk through the phases, this file | `references/checklist.md` |
| `/mvp loop` | resume the milestone loop from `.claude/ship-loop/`; `boot` starts a fresh one, `gate`, `audit` and `recall` run one part | `${CLAUDE_SKILL_DIR}/references/loop.md`, all of it, and nothing below except the builder rules and the hard rules |

**Which one:** the verdict answers "can we launch, and what stops us?" in one session. The loop is for a product that needs many
sessions and must continue where the last one stopped. When `.claude/ship-loop/state.md` exists, say so in the verdict's first lines.

## Target

Argument = project root (default: the current directory). All reading and editing happens in
the TARGET repo. Never edit the Personas app repo from this skill unless it IS the target.

If the tree is dirty, say so before anything else and ask whether that work ships. Judge what
`HEAD` holds, not the working copy: what is not committed does not deploy. Never stash or reset
it.

## Project overlay

Optional `.claude/mvp/config.md` in the target repo. Every key has a default, so the skill runs
without it.

| Section | Carries | Default |
|---|---|---|
| `## Launch` | `shape` (below), `prod_url`, `critical_path` (the walk P6 certifies) | asked in Phase A |
| `## Gates` | The repo's typecheck, lint, test and build commands, in order | read from its manifests and CI |
| `## Not applicable` | Checklist items that do not apply here, each with the reason | judged per run |
| `## Skill improvement log` | Dated lines from earlier runs; read them first | none |

Some repos hold an older `.claude/mvp/calibration.md`. Read it too when it exists.

## The loop: Assess -> Scorecard -> Phase walk (gated) -> Certify

### Phase A - Assess (parallel, read-only)

1. **Read the priors.** `mvp-passport.json` at the target root holds the last levels: re-run
   the cheap probes, and NEVER re-ask an item marked `skippedByChoice`. Surface it as "skipped
   on <date>, say the word to revisit". `app-passport.json`, if present, is authoritative for
   the delegated items; do not derive again what passport-onboard observed.
2. **Ask the launch shape now**, while the assessors run: *market release* / *open-source or
   self-hosted* / *demo or submission* / *internal*. The shape decides which items apply and
   what they mean. For a library, a CLI or a self-hosted tool, "landing" is the README and the
   package page, "auth" is the life of an API key, and "prod URL" is a clean install.
3. **Spawn 4 read-only assessors in parallel**, one per cluster. When the user wants only the most
   important item done, assess in this session instead: walk the first day of a stranger from the README
   to killer feature #1, note every stop, and probe the rest only as far as the ranking needs.
   - **Product and market**: P0 (value-case, monetization), P5 (landing, seo, legal, analytics)
   - **Rails and automation**: P1 (artifacts, milestone, notes, fleet), P2 (cicd, deploy, observability)
   - **Engineering floor**: P3 (code-quality, auth, security, design-system, i18n). Only this one runs the repo's gates.
   - **Experience**: P4 (onboarding, feedback), P6 (launch-gate)

Each assessor gets its items' probes from the checklist and returns per item: a **level**, 1-2
lines of evidence (a path, a command with its output, or a URL with what it returned), whether
a stranger is blocked by it, and 2 realistic paths with ONE recommendation. Levels: 🟢 met,
🟡 partial, 🔴 missing, ⚪ not applicable (with the reason), ❔ cannot be known from code. For
❔ (is there a distribution plan? is monetization decided?) the assessor returns the QUESTION
for the operator. Never guess a product answer from code.

**Re-run the probe behind every 🔴 yourself** before it reaches the scorecard. About one
premise in every brief turns out wrong.

### Phase B - Scorecard

One screen, before any question, in this order:

1. **"If you launched today": NO-GO / GO with risks / GO**, in one sentence.
2. **Blockers, ranked**, each with its evidence and the exact step that unblocks it. First what
   stops or harms a stranger (cannot sign up, lost data, a leaked secret, a false claim), then
   what is unsafe to live with (errors nobody sees, no rollback), then the rest. If there are
   more than 7, show 7 and the count of the others.
3. The 7 phases as rows: each item with its level and at most 10 words of evidence.
4. What was not checked, and why.

### Phase C - Phase walk (P0 to P6, batched selects)

- Open each phase with its met items and earlier skips; do not spend a question on them.
- ONE question round for the phase's below-target items: at most 4 questions; if a phase needs
  more, split by theme. Every question offers **Skip**, path A and path B, with
  **(Recommended)** on exactly one. Options name OUTCOMES ("landing page live on the prod
  domain with the 3 killer features above the fold"), not chores. A ❔ item becomes a direct
  question ("Monetization: free beta / pricing page now / skip the decision, recorded either
  way").
- Present a phase as soon as its assessment is in; build accepted work while you present the
  next phase when the two are independent.
- Offer a path that needs a running service (the Personas bridge, a provider's API) only after
  you have reached that service and it identified itself. An open port is not proof.
- Build accepted items with parallel subagents. One item is one scoped brief: the accepted
  path, the DONE criterion from the checklist, the repo's conventions, and the builder rules
  below. Merge briefs whose files collide. A delegated item runs the owning skill's flow.
- A phase closes when every item is 🟢, ⚪ or skipped by choice. The operator may ACCEPT a 🟡:
  record `acceptedPartial: true`; it returns at the P6 go / no-go.

**Builder rules, in every brief:**

- **The brief is a claim, not a fact.** Check its premise in the current code first. If it is
  wrong, say so with evidence and do the right thing or nothing. "Not fixed, because ..." is a
  good outcome.
- Report what you OBSERVED (command and result), not what you intended. A blocked builder says
  why; it never drops its item silently.
- **Commit by path, in one command**: `git add <files git does not track yet>` and then
  `git commit -m "<message>" -- <your paths>`. Staging first and checking the staged set is not
  enough: another builder's commit can take your files in between. Never `git add -A`, never
  `--amend`. If one of your files also carries someone else's edits, stage only your hunks with
  `git apply --cached`, or leave it uncommitted and say so.

### Phase D - Certify (P6) and report

P6 is a ritual, not another work item, and it starts only **after every builder has landed**:

1. Re-run each accepted item's done criterion yourself, on the final `HEAD`. Do not add up the
   builders' reports. Compare reports for two builders who changed the two ends of one contract
   (a route and its caller, a schema and its reader).
2. Run the smoke walk on the critical path against the production build or URL.
3. Present the **go / no-go screen**: all 21 items with their final level, skips and accepted
   partials. Then state the verdict honestly: `GO`, `GO with accepted risks: <list>`, or
   `NO-GO: <blockers>`. The verdict is your reading of the evidence; whether to launch is the
   operator's decision.

Write `mvp-passport.json` at the target root. It is public-safe: levels, tool NAMES, booleans;
never URLs with tokens, env values, costs or local paths.

```json
{
  "schemaVersion": 2,
  "generatedAt": "<ISO date>",
  "generatedBy": "mvp <version>",
  "commit": "<short sha the levels describe>",
  "launchShape": "market | self-host | demo | internal",
  "verdict": "go | go-with-risks | no-go | in-progress",
  "noGoBlockers": [{ "item": "<key>", "why": "<one line>", "unblock": "<exact step>", "owner": "operator | builder" }],
  "acceptedRisks": [{ "item": "<key>", "risk": "<one line>", "acceptedOn": "<date>" }],
  "phases": { "P0": "green | partial | red | skipped" },
  "items": {
    "<item-key>": { "level": "met | partial | missing | na | unknown", "tool": "<name or null>", "skippedByChoice": false, "acceptedPartial": false, "note": "<evidence, one line>" }
  }
}
```

A version 1 file has no shape, blocker or risk fields and no `na`; read it as it is.

Close with one table (item, before, after, skipped by choice or blocked) and the exact steps
the operator still owns, the one that blocks the most first. When dispatched from the Personas
wall, end with one line: `MVP_RESULT: <verdict>, <n> improved, <n> skipped, <n> blocked`.

## Hard rules

- **Honest levels only.** A level comes from a probe or an explicit operator answer, never from
  optimism. "A subagent said so" is not "verified": re-probe before an item turns green.
- **Skip is always honored** and reported as a choice, not a failure. Product calls
  (monetization, locales, scope cuts, go / no-go) belong to the operator. Never decide them.
- **Secrets never move.** Connector choices are names and service types; wiring reads env var
  NAMES. Credentials stay in their vault or provider, never in this terminal.
- **Additive changes that follow the repo.** Read before writing, match its idioms, several
  small verifiable changes over one rewrite. Report existing lint noise; never fix it silently.
- **The value case gates scope.** After P0, proposed work that serves no killer feature and no
  checklist item is a cut candidate. Say so instead of building it.

## Memory outbox (Personas-managed targets)

If the target has a `.personas/` directory, or the operator says Personas manages it, append 3-8 JSON lines to
`.personas/memory-outbox.jsonl` before finishing (append, never rewrite):
`{"type":"node","kind":"progress|decision|gotcha|fact","title":"<= 200 chars","body":"optional","context":"optional context name"}`.
Record phase outcomes, operator decisions and gotchas. Skip silently for other repos.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"mvp@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill mvp --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"mvp","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
