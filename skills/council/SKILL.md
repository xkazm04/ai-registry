---
name: council
description: "Strict, evidence-first triage of ONE finished feature or ONE architecture redesign, ending at a human gate it never passes itself. Use when an autonomous builder reports a major piece of work finished and a person is about to be asked to accept it. Not for a diff review, unfinished work or deciding what to build: one reviewer with a good brief is cheaper and better there. The skill builds the evidence pack from the tree, never from the builder's account; blind members each score one question (worth to the user, workmanship, prior art, resilience, running cost, undo cost); mechanical checks run first and can stop the round; a gap lowers coverage, never the score. Outcomes: ready, fail, incomplete, stalled - none admits anything. Three rounds at most; superseded verdicts are kept. --lite is a headless one-session pass over three rows per finished feature, never an approval. Invoke with /council <slug> [--lite] [--kind use_case|architecture] [--round <n>] [--members a,b]."
category: workflow
memory: vault
version: 0.6.0
tags: triage, evidence-pack, human-gate, floors, rounds, receipt, supersede, lite
argument-hint: "<feature-slug | adr-slug> [--lite] [--kind use_case|architecture] [--round <n>] [--members a,b]"
---

# Council - many bounded readers, one honest number, and a person who decides

`/council` takes ONE finished thing, builds the evidence pack **itself** so that the
implementer never writes the case for its own work, gives each member exactly one question,
and admits nothing at the end. **Its best possible outcome is `ready`: the evidence is clean
enough to put in front of a person.** The person decides, at a gate outside this skill.

The arithmetic runs through one instrument, `node ${CLAUDE_SKILL_DIR}/scripts/council.mjs`
(below as `council.mjs`; builtins only). Every phase is idempotent: a killed session resumes by
running the same command against the same run directory. `rubric/` holds the scoring definitions
(`feature-v1.json`, `architecture-v1.json`) as data. A changed definition is a NEW file, so a
verdict keeps pointing at the version that scored it.

## When one reviewer is the better choice

One strong model with a good brief is better, and much cheaper, when:

- **Nobody is waiting to accept or reject.** Without a decision at the end, the scores have no
  reader. Ask for a code review.
- **The aim is to find and fix defects**, or the change is a diff rather than a finished subject.
- **The work is unfinished, or the question is what to build.** The council judges what exists.
- **You want a second opinion from another lab.** The council has no CLI model seats. Its members
  are subagents of the session's own model family: blind to each other, not independent of each
  other. For cross-vendor judgement run a separate CLI or a skill that seats one.

What a council adds over that reviewer: a pack the builder did not write, one question per member
so that no answer leaks into another, a record of what was *not* measured, and a verdict pinned to exact
bytes that the next round can be compared with. The one measured full round cost about 880k
tokens and 26 minutes. **`--lite` is the middle:** one session, three rows, the same pack and
record. Until a calibration entry exists (phase 0), only a mechanical floor, a hard failure or
too little coverage can stop a subject; every judged number is advice that orders the queue.

## Roles

- **Director** - this session. Resolves the subject, builds the pack, runs the members,
  synthesises, writes the vault. Never scores a dimension, except in lite, where it is the one
  judge - which is why lite is never an approval.
- **Members** - subagents, one per dimension, briefed from `references/member-<dimension>.md`. A
  member sees its brief, its rubric row and the pack. Never another member's verdict, never the
  implementer's report.
- **The person** - the only one who admits.

## Invocation

```
/council <feature-slug | adr-slug> [--kind use_case|architecture] [--round <n>] [--members a,b]
/council <feature-slug> --lite [--round <n>]
```

`--kind` defaults to `use_case`; a slug that resolves in the overlay's `decisions_dir` defaults
to `architecture`. `--round <n>` forces the round number. `--members` restricts the round to named
dimensions, for a re-judge after a targeted fix; the others carry only when drift allows it.
`--lite` takes no `--kind` and no `--members`. The method runs with no overlay; say in the opening
line which defaults are in force.

**A host that cannot start subagents cannot hold a council.** Run lite, say so in the first
sentence, and do not play the members one after another under the council's name. An architecture
subject has no lite: stop and report that.

## 0. Resolve

1. **Overlay** - read `.claude/council/config.md` (see **Project overlay**).
2. **Where the record lives** - in a linked worktree, the run directory, the `state_file` and the
   default vault resolve against the task's MAIN checkout (`git rev-parse --git-common-dir`, minus
   `/.git`); only the code being judged is read from the worktree. A record left in a worktree
   disappears with it, and the round count and supersede chain restart at 1.
3. **Vault** - the first existing `vault:` candidate, else `<repo>/.personas/council/vault/`; then
   `<vault_subdir>/` (default `Council`). When absent, create it: `runs/`, a headed empty `Bar.md`
   and an empty `Calibration.md`, and say so in the opening line. Shape:
   `${CLAUDE_SKILL_DIR}/references/vault-schema.md`. Then read `Bar.md` (quoted into the briefs)
   and `Calibration.md`.
4. **`trust_state`** comes from `Calibration.md` and from nowhere else. **No calibration entry
   means `uncalibrated`**, whatever an overlay says. Writing `trusted` because the scores look
   sensible turns the method into a rubber stamp.
5. **The subject** - a feature by its slug in the repository's own inventory, an architecture
   subject by its decision note. Carry `title` and `summary` from there. An unresolvable slug
   stops the run.
6. **Prior state** - read the `state_file` (`.personas/council/state.json`). **A human
   rejection's reason goes verbatim into this round's `must-address.json`** (an array of strings
   in the run directory) before any member runs; it is the most valuable input the method gets.
   Copy this subject's declared `scenarios` rows into `started.json`. With none declared, the
   subject is judged as a whole and the report says so.
7. **Round** - `council.mjs round --runs-dir <runs> --slug <slug> [--mode lite]` prints the
   `run_id` (`<YYYY-MM-DD>-<slug>-r<n>`, or `-lite-r<n>`), the round and `supersedes_run_id`.
   Rounds are counted per mode, so a lite pass never burns one of the council's three. **Round 4 is
   refused**: write a result with `outcome: "stalled"` and stop. Three rounds that did not
   converge are a reason for a person to look.

## 1. Receipt and drift

```
council.mjs receipt --root <tree being judged> --paths <a,b,...> --head <sha> --out <run>/receipt.json
council.mjs drift --prior <prev-run>/receipt.json --current <run>/receipt.json
```

The span is the paths the subject occupies, from the repository's own mapping of features to code
(`--span-file <json array>` when the list is long). Drift decides how much of this round is work:

- **`none` / `grown`** - prior verdicts **carry forward**. Write each prior measured row as this
  run's `verdict-<dimension>.json` with `state: "carried"`, the original score, confidence and
  findings, plus `carried_from_run_id` and `carried_drift`. Never re-score it: a new number without
  a new read is invented. A row that was `unmeasured` has nothing to carry, so judge it now.
- **`changed`** - re-judge. `--members` narrows this when only part of the span moved.
- **`unknown`** - no prior receipt. Nothing carries.

`receipt` also reports `missing` paths, `orphan_tests` and `tests_outnumber_sources`. These are
disclosures about the span, never a refusal.

Write `started.json`: `run_id`, `mode` (`full` or `lite`), `subject` (`kind`, `slug`, `title`,
`summary`), `rubric_version`, `round_no`, `supersedes_run_id`, `trust_state`, `scenarios`, `receipt`
(`head_sha`, `spanned_paths`, `span_digest`) and `disclosures`. Repeat the disclosures in the pack
index.

## 2. Build the evidence pack

**The skill builds the pack, from the tree and the tooling only. The implementer does not.** A
review whose inputs were written by the thing under review measures the writing.

**Never in the pack:** the implementer's report, plan, self-assessment or commit messages used as
argument, and the subject's own product documentation. Those are the claims under review. The
index names what was excluded and where it lives. If a member needs something only the
implementer knows, the pack is wrong; fix it here, next round.

Read `${CLAUDE_SKILL_DIR}/references/evidence-pack.md` before you write the first file: the
layout, how gates are resolved and recorded as two numbers, the fence around candidate text, and
the slice each member gets.

## 3. Mechanical members first, and the early exit

Run `robustness` (with the hard-fail check it owns), `economics`, and for architecture
`reversibility`, before any judged member. **Stop the round** when either holds:

1. a **hard failure** was recorded (`credential_outside_vault`, `write_outside_door`,
   `unbounded_foreign_decode`): the outcome is `fail` whatever any score says;
2. a **mechanical floor** was hit (robustness or reversibility below 0.50). These are
   measurements and bind at every trust state.

On an early exit, write each unrun dimension's verdict file as `unmeasured` with the reason "the
round exited early on <what>". Aggregate, report, stop.

## 4. Judged members, in parallel, each blind to the others

Launch the remaining dimensions as parallel subagents. Each gets `references/member-common.md`, its
own `references/member-<dimension>.md`, its rubric row, its pack slice, the run directory, `Bar.md`
quoted as the floor cleared before, and the absolute path of this skill (the briefs write it
`<skill>`). **Nothing else:** no other verdict, no running tally, no hint of what the Director
expects, no second pass after a total exists.

A member writes one `verdict-<dimension>.json` and runs `council.mjs validate --verdict <file>`
before it returns. A member that returns no file is `unmeasured` with the reason. It is never re-run
to get a better draw, and the Director never writes or repairs a score for it.

## 5. Aggregate and synthesise

```
council.mjs aggregate --run-dir <run> --summary "<the synthesis in a paragraph>" [--state <state_file>]
council.mjs report --run-dir <run>
```

`aggregate` refuses an empty summary. Run it once with a provisional sentence to get the outcome,
and again with the final one; it rewrites the same `result.json`. The rules are in
`references/result-schema.md`:

- **Unmeasured is never a zero.** It leaves the mean and lowers coverage. `not_applicable` leaves
  both, and only for a dimension that does not exist for this subject.
- **The outcome set is closed:** `ready`, `fail`, `incomplete`, `stalled`.
- **Floors bind asymmetrically until `trusted`.** A mechanical floor fails the run; a judged floor,
  and a `must_hold` scenario below its floor, is `advisory`: named in `must_address`, not gating.
  Once trusted, both bind and `overall >= 0.70` is also required.
- **An approval is an envelope.** With declared scenarios the result says where the verdict holds,
  where it is weak and where nobody looked. A member may propose a branch, never promote one.

Then write `report.md` per `${CLAUDE_SKILL_DIR}/references/synthesis.md` and render the page.
**The synthesis explains the aggregate and never overrides it.** `result.json` is never edited by
hand. `report.html` carries no decision control, and is rendered again whenever `report.md` changes.

## 6. Vault

Per `references/vault-schema.md`: add the run note (`runs/<run_id>.md`, immutable), update the
`Council.md` row, move `Bar.md`'s wins and sightings. Leave `Calibration.md` alone unless this run
was a calibration run. The rivalry member's market brief is cached for 30 days.

**Supersede, never rewrite.** A new round is a new run directory; the previous `result.json` and
its note stay byte for byte as they were, including the parts that were wrong.

## 7. Between rounds, when this session also implements

Only when the invocation dispatched `council x implementation`: finish the council, then fix
`must_address` as the implementer, commit by the repository's own rules, and start the next round
from phase 1. The new pack is built from the tree again and carries **no account of what you
fixed**: you are the implementer now, and the one who would be believed.

## Lite mode - `--lite`

One pass by this session over `robustness`, `value` and `craft` of `feature-v1`, over the same pack.
It is how every finished feature gets the council's feedback; it never gives the council's verdict.

- **Use it** for every feature a builder reports finished, before a person sees it. **Use the full
  council** for a subject its dispatcher tiers major, for every architecture subject (lite refuses
  them), and whenever a person asks. A lite `ready` on a major subject is the ticket to the full
  council, not a way past it.
- **Run it in a session that did not build the subject.** When there is no other session, the
  summary says so in its first sentence.
- **It is headless:** no question at any point. What would need an answer is written where a reader
  finds it.
- **It is labelled:** `mode: "lite"`, `lite` in the first line of the report and the summary, and
  never shown to a person as the council's verdict.

Read `${CLAUDE_SKILL_DIR}/references/lite-mode.md` before the first step: the order of work and what
a lite pass does not judge.

## Report (what the session says at the end)

In the order of `references/synthesis.md`: the envelope in one sentence; the outcome and round; what
was judged (head sha, span, digest, drift); the dimension table with coverage read aloud; the trust
banner; `must_address`; disagreements; for `ready`, the oracle - what this is better or worse THAN.
Say what was not measured and why.

- **`ready` means nothing gated.** When `overall` is under 0.70 or an advisory floor was hit, say so
  in the same sentence as `ready`: it does not mean that the subject met its goals.
- **Never recommend approval.** End with the path of `<run>/report.html`.

## Project overlay

Everything specific to one repository lives in **`.claude/council/config.md`** (tracked): YAML
frontmatter for scalars, `##` sections for prose. Keys (default in brackets):

```yaml
---
product: "<product name>"             # report header  [the repo directory name]
vault: ["<abs vault root>", ...]      # first existing wins  [<repo>/.personas/council/vault]
vault_subdir: Council                 # namespace inside the vault; "" = the root  [Council]
runs_dir: .personas/council/runs      # [.personas/council/runs]
state_file: .personas/council/state.json   # prior human decisions, scenarios  [same]
decisions_dir: ""                     # where decision notes live  [none - --kind use_case only]
web_lookups: 3                        # the cap for rivalry and for craft  [3]
market_brief_days: 30                 # cache life of a prior-art read  [30]
---
```

| Section | What it carries | Default when absent |
|---|---|---|
| `## Gates` | the exact verification commands the pack runs over a span | the repository's own declared commands (`references/evidence-pack.md`); else name the gate you could not find and run none |
| `## Span` | how a subject slug maps to paths | the Director derives the span and says so |
| `## Characters` | where the declared users live | none - value is `unmeasured` |
| `## Live app` | how a live application is reached | none - value is judged from the code only |
| `## Repo law` | conventions for work the Director does between rounds | read `CLAUDE.md` / `AGENTS.md` first |
| `## Hard failures` | which store is the vault, which module is the door | the definitions in `references/member-robustness.md`; a check whose subject the repository never declares is `not_applicable`, **never inferred** |
| `## Skill improvement log` | dated lines from the reflection clause | empty |

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"council@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill council --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"council","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
