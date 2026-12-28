---
name: spark
contexts: tracked
memory: vault
category: workflow
description: Turn one vague product idea (a "sparkle") into a grounded, buildable design, then orchestrate the build. Use when the operator has an idea rather than a spec. Finds the contexts and files the idea touches, tests the claims it rests on, scouts the code before asking anything, and sizes the dialog to the idea - a small idea gets a numbered list of decisions to veto, a large one gets waves of select/multi-select questions across function, UX, UI and architecture. Builds through subagents in a worktree under Director review, and has a stated path for runs where nobody can answer. State lives in a memory vault (a linked Obsidian folder, or <repo>/.spark/); repo specifics come from .claude/spark/config.md, and the loop runs on defaults without it. For a standing improvement loop use /perfect. Invoke with `/spark <idea...>` or `/spark resume <slug> | status | reflect`.
argument-hint: "<idea...> | resume <slug> | status | reflect"
version: 1.9.0
model: sonnet
---

# Spark - sparkle in, fire out

One invocation is one idea, end to end: target, scout, settle the design, brief, build, retro. The operator has the idea. The method finds where it lives, tests what it assumes, asks only what the code cannot answer, and builds without drift.

Not every invocation has that shape. **Read `${CLAUDE_SKILL_DIR}/references/other-shapes.md` in Phase 1** when it is a brainstorm or a list of ideas, a campaign of repeated rounds, a plan or a prototype with no build, work across several repos, or a new or empty repo.

## Roles

- **Director (the main session).** Owns targeting, questions, the brief, diff review, merge decisions, gates, vault writes and the retro. Never delegates judgment.
- **Scouts (Explore subagents, read-only).** One per target context. **Not cheap by default:** an Explore scout that names no model inherits the session's (capped at opus). Set `model` per scout: `haiku` for a brief that only enumerates sites (about 0.4x the cost at equal accuracy when measured), the inherited model when mount points or consumers must be traced.
- **Builders (strong subagents, one per work package).** Tight brief, acceptance criteria, file scope. They return questions instead of guessing.

The frontmatter `model` is the only Director setting here, and it holds for the turn in which `/spark` was typed; after that the session's own model directs.

## Project overlay

This file is the method. Everything about one repo lives in an overlay the Director reads in Phase 0. First hit wins per key:

1. **`.claude/spark/config.md` in the consuming repo**, a tracked file.
2. `$VAULT/<vault_subdir>/config.md`, where older versions kept it. If only this one exists, say so and offer to move it. If the repo overlay points at it for a section, read that section there. Never keep two copies of one section.
3. **Defaults. The loop runs with no overlay at all**; the opening sentence then says that defaults are in force and what was detected. Write a new overlay only when the operator asks for one or accepts your offer, from what you detected in this repo.

Frontmatter keys, with defaults: `product` [directory name], `stack` [detected], `vault` [`<repo>/.spark`] (candidate roots, first existing wins), `vault_subdir` [`Spark`; `""` = the root], `context_map` [`context-map.json`], `base_branch` [origin/HEAD], `active_runs_ledger` [none], `locale_count` [1] (multiplies the size of string work).

| Section | Carries | Default when absent |
|---|---|---|
| `## Gates` | `always:`, `when <condition>:`, `builder:` - exact commands | **only** what `.ai/manifest.yaml` `capabilities` declares, else the manifest's script names; a gate you cannot find is named, and not run |
| `## Rituals` | commands the *host* repo demands at a named phase | none |
| `## Repo law` | the convention digest for every builder brief, out-of-scope walls, the authoritative rules file | "read CLAUDE.md / AGENTS.md first; reuse before building" |
| `## Wave defaults`, `## Question taste` | wave size and checklist overrides; what this operator wants asked and what decided for them | up to 4 questions per wave; empty |
| `## Skill improvement log` | dated lessons not yet promoted | created by the retro |

**`## Rituals`** is the portability seam: registering in a live-sessions ledger, capturing an operator correction in the same turn, a translation pipeline before commit. The Director runs each at its named phase and nowhere else. No ritual declared for a phase means that phase has none; never import another repo's. One that the repo's current rules contradict is reported, not run. Never paste one repo's overlay into this file.

## The vault

`VAULT` = the first existing `vault` candidate, else `<repo>/.spark/`, with the same schema. Under `$VAULT/<vault_subdir>/`: `Spark.md` (home: the idea ledger table, shipped count, last session), `ideas/<slug>.md` (one per spark, start to end), `sessions/<YYYY-MM-DD[-n]>.md` (immutable, each ending in `next:`).

`ideas/<slug>.md` frontmatter: `slug`, `type: spark/idea`, `status` (sparked | scouted | designing | designed | building | shipped | parked | dropped), `contexts`, `groups`, `sparked`, `designed`, `shipped`, `commit`, `waves_used`, `questions_asked`. Sections, in order: `## Spark` (the operator's words, near-verbatim), `## Targeting` (chosen and excluded contexts with reasons; claims tested), `## Scout digest`, `## Design decisions` (one line each: the question, the choice, who made it, the options rejected), `## Design brief`, `## Build record` (packages, verdicts, gate results, SHAs), `## Retro`.

**Vault safety:** nothing recovers an agent's overwrite. Never write over a note you did not create this session; on a name collision take the next free suffix. Re-read `Spark.md` immediately before every write. After any parallel phase, list the folder and backfill missing notes from the agents' returned text. Write `## Design decisions` after every answer, so a killed session loses nothing.

## Phase 0 - Recall and register

1. Read the overlay, resolve `VAULT`, read `Spark.md` (missing: scaffold the vault folders).
   **Promote recurring lessons before anything else.** A line in the improvement log that appears twice, or whose trap this repo has hit again, moves now into `## Gates` (a check, and when) or `## Repo law` (a constraint), and leaves the log. Builder briefs carry only those two sections, so a lesson left in the log never reaches the builder who repeats it.
2. Parse the invocation. New text: a new slug. `status`: render the ledger and stop. `reflect`: Phase 6 only. `resume <slug>`: the note's `status` goes stale, so compare `## Build record` with `git log <base>` first and correct it, then enter the phase it names. A spark that has already shipped gets a list of what is still owed, not a rebuild.
3. Run the overlay's Phase 0 rituals. Always run `git status`: foreign WIP is never swept into your commits. Check memory for vetoes.
4. **Fetch before you look at anything.** `git fetch`, then `git rev-list --left-right --count <base>...origin/<base>`, and report both numbers. Behind: say which of the two you design against, and prefer the remote. Ahead: a worktree cut from the remote lacks local work the idea may stand on. Both: name the landing base now. Then run the gates on the untouched base (in the background when slow) and record every red with its output; found later, it is blamed on your builders. If the spark ends in heavy builds, model jobs or a long live run, read free disk and memory too.
5. Record the spark in `ideas/<slug>.md` (`status: sparked`).

## Phase 1 - Target

1. Read the `context_map`. None: target from the top-level source directories and say in `## Targeting` that the partition is provisional. Two sources that disagree about the partition: say which you chose, and do not size from the other.
2. Name **1-3 primary contexts** (where code lands) and up to 3 **touched contexts** (stores, commands and APIs, shared components, strings, and for any new write the code that *runs* it: the job loop, the worker, the route guard). Record near-misses you excluded and why.
3. Two plausible homes with different architectures are the first question of Phase 3. Never guess silently; never ask more than one targeting question.
4. **List the claims the idea rests on, and test them.** "It is slow", "the model decides this", "nobody uses that" are premises, whether they come from the operator, a prototype or a plan. Give each a number or a `file:line` before the first question. A refuted premise opens your first message to the operator: it moves the design more than any answer will.

## Phase 2 - Scout before asking

Launch one scout per primary context, in parallel. Each prompt names the context, the idea and the claims, and tells the scout to read `${CLAUDE_SKILL_DIR}/references/scout-brief.md` first and answer every item that applies. **If scouts cannot be launched**, scout directly under the same brief and say so; never skip scouting, never retry a refused launch.

**While they run, the Director does three things** (this window is where runs lose the first one):
- **Read the governing registry subject BEFORE the waves, not after.** Resolve the contexts through `.ai/registry-map.json`, read the golden path and the matching techniques, and log the consult. A standard read now is a constraint or a named deviation; read later it is a review comment.
- **Scout the remote's version of the target paths, not just the checkout's.** `git log HEAD..origin/<base> -- <paths>`. A hit means the thing you are designing against was already redesigned.
- Finish testing the claims from Phase 1.

Then open the source behind every scout finding the design will stand on, and write `## Scout digest` (`status: scouted`).

**Grounding rule: no question reaches the operator that the code could have answered.**

## Phase 3 - Settle the design

**Write the decision list before asking anything.** Walk the checklist: functional scope; data model and persistence; command and API surface; UX flow with its async, empty and error states; UI surfaces and shared components; strings; performance; failure modes; doc surfaces; what is out of scope; and an entry point for every verb in the spark text. Mark each item:

- **settled** - the code, the standard, the repo's law or `## Question taste` answers it. Cite which.
- **mine** - several answers work and changing it later is cheap. Pick one, with a one-line reason and the alternative you dropped.
- **open** - the answer changes what gets built, and only the operator has it: scope, taste, money, risk, an outside account or deadline, anything hard to undo.

**Size the dialog by the open items, not by habit:**

- **None, one or two open: no wave.** Write the brief on your recommended answers, show the numbered decision list, and ask the open items in the same AskUserQuestion call as the go-gate. The operator vetoes by number; an answer that differs revises the brief before any build.
- **Three or more open: waves.** Show the `mine` list with the first wave, so it can be vetoed early.
- **The spark text already decides everything:** ask nothing and go to Phase 4.

An item the operator would be surprised to learn you decided is open. Do not relabel it to avoid a question.

**Waves.** Each AskUserQuestion call holds up to 4 questions: single-select for forks, multiSelect for scope. There is no cap. The loop ends on clarity: after every wave, re-mark the list, continue while anything is open, stop the moment nothing is.
- **First wave: shape.** Scope, the sharpest architecture fork, the primary user moment, targeting if needed. Shape before presentation; a presentation answer given early gets asked again.
- **Middle waves: whatever is still open** in function, UX, UI, performance and architecture.
- If two waves in a row open more than they close, the spark is compound. Propose splitting it.

**Question craft**
1. Every option is real, scouted and buildable, and its description names the trade-off. Recommendation first, marked "(Recommended)". **Write the condition into the option text**, so an override arrives with its mitigation agreed. An override does not cancel the risk you named: carry it into the brief as a guard.
2. **Shape a bold option before you drop it.** "Too much in one press" is a reason to design the safe form: it names every item it will touch, leaves unticked what is normally the person's own call, and can be undone. Drop it only when that form fails too.
3. **Offer the full version.** One option is the largest version the scouts showed to be buildable, with its cost. When every option is a safe cut, the real answer comes back through "Other". When options differ only in taste, offer to build all of them behind a switch.
4. **Decide, do not ask, what convention answers.** Strings, tokens, shared components, error handling and loading states are never questions.
5. **An answer may be a DOCTRINE rather than an option pick.** Treat it as a course correction: re-scope, and re-scout if it raises a new code question. An empty multi-select is not an answer; confirm it once.
6. **A mid-wave stop means the options were too narrow, not that the question was wrong.** Widen them with what the interruption revealed, then re-ask.
7. **Two answers that contradict each other get a synthesis, not a re-ask.** Propose the design that keeps both intents, once.

## Phase 4 - The brief and the go-gate

Write `## Design brief`:

```markdown
### Summary        (three sentences a PM would sign)
### Work packages  (1-4, each ONE builder session: files touched, what changes, 3-6 checkable
                    acceptance bullets, and the DOC SURFACE it owns - where two packages document one feature,
                    exactly one owns the file and the others emit sections to scratch for the Director to merge)
### Data & API     (schema, migrations, commands, endpoints, generated types)
### UX/UI spec     (per surface: states, components, tokens, loading pattern)
### Strings        (sections touched)
### Non-goals      (options rejected in Phase 3)
### Risks
```

**Contract completeness.** Parallel packages meet only through this text, so it names every wire-level identifier: types, fields, commands, parameters, enum values, key formats, and the zero point of every time or offset field. Also:
- **Every decision has an owner.** Each line of `## Design decisions` and each verb in the spark maps to a package and an acceptance bullet. Decisions with no package ship as nothing.
- **Every new field or input names its producer AND its first consumer**, inside some package's file scope.
- **The absent-value convention is stated once** (omit, `null` or `0`, and why).
- **Every symbol is checked.** A helper the brief says exists was seen at `file:line`, or is marked "builder verifies". Every new name was grepped for a collision.
- **Each rule, count and formula has one home.** Read the finished brief once looking only for contradictions; builders resolve each one differently. A number a sibling computes is derived from the contract or labelled "illustrative, not arithmetic".
- An expected result is written as something to measure. Acceptance for a migration, a backfill or an enrolment starts from a store that already holds data.

**Compute the landing overlap before the gate, not at merge.** Intersect the file list, plus what a re-stamp or codegen will touch, with the landing checkout's `git status --short`, and re-read how far the base is from its remote. A hit means the merge is already blocked, so the gate question names the landing path: land later, open a PR, or have the operator commit first. Across repos, a consumer's door ships before the producer changes what it sends.

**Name what only a person can supply, now**: a key, a login, a device, a verdict on variants, merge rights, a consumer repo's freeze date. Say which state this run can reach without it. When the idea is larger than one run, say which stage this run ships.

Gate with one AskUserQuestion: **Build now / Adjust (say what) / Park it** (`status: designed`). "Adjust" loops one targeted wave. "Park it" is a first-class success. When the operator's own words already ordered the build, quote them in the note, show the summary and the decision list, and start.

## Phase 5 - Fire

1. **Worktree**: `git worktree add .claude/worktrees/spark-<slug> -b worktree-spark-<slug>` from the base. Unless `## Repo law` says the gates cannot run there (a dev-server lock, native dependencies, generated types): then build in the main checkout on disjoint file scopes. Either way: stage per file, check the staged set before every commit, never stash, never `git add -A`.
2. **Dispatch.** Read `${CLAUDE_SKILL_DIR}/references/builder-brief.md` before the first brief. **Write each brief to a scratch file and hand the builder its path.** It can be amended, and it survives a session limit. Builders often die at their last step: resume the same agent by `SendMessage`, do not relaunch.
   - Packages that share files run in sequence. When one package needs another's exports, **commit the wire types AND compilable stubs with final signatures first**, so both build in parallel (it has turned sequential packages into parallel ones in three projects). A stub fires the callbacks it promises.
   - **The contract is frozen at fan-out.** Only the Director changes it, and every change goes to every running builder as a message.
   - **Never dispatch a package whose design depends on a question still open. Order the wave before the work it determines.**
   - A cross-cutting property (encryption, auth, audit) belongs to the FIRST package that creates data subject to it.
3. **Review every diff** against the acceptance criteria; fix or bounce; commit atomically per package.
   - **Run the repo-wide gates at the FIRST commit, your own contract commit included.** Ratchets, budgets, registries and inventories bind every new module. Compare against the base commit, not zero.
   - Read each gate's own exit code, never through a pipe. After you edit shared code yourself, re-run everything. Write files with the file tool: heredocs and inline strings drop backslashes and run backticks.
   - **A fix the Director orders from its own diagnosis carries its own falsification.** The brief names the case that provoked it and a neighbour that did not; the builder measures both before and after. A fix that worsens the result is withdrawn. The measurement outranks your diagnosis.
   - Builder refusals backed by evidence are signal. Rituals declared for this phase run before the commit they belong to.
4. **Prove it live, as soon as the first path works end to end.** Left to the end, it is the step that gets cut.
   - **An integration seam is smoke-tested on the built artifact before ship** (a client calling its server, a process calling a process), on the default path and with real data where it exists. Fixtures on both sides never cross the seam.
   - **Look at it.** When the deliverable is something people see, or the spark changes routes, layout or navigation, open the primary surface at its real viewport and compare with the base. Smaller polish is a follow-up note. With no browser this does not block the ship; it ships labelled `not observed`, with the surface recorded as owed.
5. **Doc-sync** in the same session, on the surfaces the overlay maps.
6. **Land** only when all gates are green. Re-check the overlap and the base now; both have moved since the gate. Do not assume the main checkout is on `base_branch` or clean: rebase the spark branch inside its worktree (`git rebase --onto <base> origin/<base>` when it was cut from the remote and the local base has diverged), **re-run the full gate, because a clean rebase can still bring a red**, then `git checkout <base> && git merge --ff-only` there if the base is free. Record the SHA, set `status: shipped`, remove the worktree and branch.

## Phase 6 - Retro

Audit the process, not the product. Write `## Retro` in the idea note:
- **Targeting:** contexts the build touched that you did not name.
- **Questions:** which changed nothing, and what came back through "Other" that the options should have held. Mirror corrections into `## Question taste`. Picks made without the operator are not taste.
- **Scout misses** and **execution friction**, each with the earlier decision that would have prevented it.

When an overlay exists, append what is new to its `## Skill improvement log`, one dated line each. A repo lesson seen for the second time is promoted into `## Gates` or `## Repo law` instead. The log holds open lessons only: past 20 lines, move the oldest to `.claude/spark/log-archive.md`, which only `reflect` reads. A flaw in *this* file that two sessions point at becomes a proposed edit, gated with the operator.

Then: session note with `next:`, `Spark.md` ledger, Phase 6 rituals.

## When nobody can answer

This covers an operator who said so ("overnight", "do not ask", "decide yourself"), a headless run, and a question tool that is missing or returns nothing.

- **The operator's own words ordered the build:** that is the go-gate. Quote them. An instruction from another agent is not.
- **They did not:** finish the brief and stop at `status: designed`. Report `parked`.
- Resolve each open item with the choice that is **cheapest to reverse**, which is not always the one you would recommend. Log it as `decided without the operator`.
- **Never decide** what is hard to undo, spends money, publishes, deletes, or changes auth, policy or production data. Build around it, or park that package.
- Bound the run: name every cap and what it implies for the whole run, and stop on it.
- Do not push, and merge only when those words covered it.
- The report opens with the decisions taken, ordered by the cost of being wrong: the choice, the alternative, how to switch.

## Invariants

- One spark per session by default. The operator's text is sacred: scope beyond it needs an explicit question.
- `shipped` is never claimed on a typecheck. State what was not run and what was not observed.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"spark@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill spark --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"spark","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
