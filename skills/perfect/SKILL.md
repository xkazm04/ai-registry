---
name: perfect
description: "Session-after-session product perfection loop with a memory. Use to keep raising one product's quality across many sessions. The Director (the main session) walks the repo's context map, proposes up to 5 challenged, high-value directions per context (features, design elevations, significant optimizations), gates them with the user until the pool is full, then runs Sonnet builder subagents on ONE shared branch, grouped so their write sets cannot collide, and makes every review and merge decision itself. State lives in a linked Obsidian vault (or <repo>/.perfect/), so any session resumes where the last one stopped; repo specifics come from .claude/perfect/config.md. For a single idea use /spark. Invoke with /perfect [init|propose|build|status|smoke|reflect|unattended] [context-name]."
category: workflow
memory: vault
version: 2.13.0
tags: loop, director, builders, shared-branch, vault, product-quality
argument-hint: "[init|propose|build|status|smoke|reflect|unattended] [context]"
contexts: tracked
---

# Perfect - the direction-and-delivery loop

One model directs, builders build, and the vault remembers. Each session proposes evidence-backed directions, puts them to the user, builds what was accepted, and leaves the next session an exact resumption point.

## Roles

- **Director: the main session.** Scores contexts, drafts and challenges directions, runs the gate with the user, writes briefs, answers builders, reviews every diff, decides keep / redo / drop, runs the repo gates, lands, writes the vault. The Director **never delegates a decision** and never rubber-stamps a diff. Run it on the strongest available model at `xhigh` effort. The loop cannot switch its own model, so say so in the resumption sentence when the session runs on less.
- **Builders: subagents, `model: "sonnet"`, one per lot** (a lot is a group of directions with one write set, Phase B). They work in the wave's single shared tree, beside each other. They return a question instead of guessing.
- **Scouts: Explore subagents, read-only.** They describe the current state; they never judge. An Explore scout that names no model inherits the session's (capped at opus), so set `model` per scout: `haiku` for a brief that only enumerates sites (about 0.4x the cost at equal accuracy when measured), the inherited model when the brief needs mount points or consumers traced (most briefs here).

## Project overlay

This file is the method. Everything about one repo lives in **`.claude/perfect/config.md` in the consuming repo**, a tracked file. **The loop runs with no overlay at all**: every key has a default, and the resumption sentence says that defaults are in force. Never paste one repo's overlay into this file.

Frontmatter keys, with defaults: `product` [directory name], `stack` [detected], `vault` [`<repo>/.perfect`] (candidate roots, first existing wins), `vault_subdir` [`Perfect`; `""` = the root itself], `base_branch` [origin/HEAD, else current], `wave_size` [3], `lot_caps` [{}] (per toolchain, e.g. `{rust: 2}`), `pool_target` [10], `round_shape` [`pool`: fill to target | `round`: propose 1-3 contexts, gate, build now], `cooldown_rounds` [2], `commit_format` [`feat(<context>): <title>`], `context_map` [`context-map.json`], `active_runs_ledger` [none], `locale_count` [1].

| Section | Carries | Default when absent |
|---|---|---|
| `## Gates` | `always:`, `when <condition>:`, `slow:` (run in the background, read before the next state change), `builder:`, `visual:` (the screenshot or probe command for a wave that touches rendering) | detected from the manifest's scripts, and named; with no `visual:`, a rendering wave is reported as visually unverified |
| `## Class B` | append-only registries that builders may edit by anchored insert | barrel exports, `CHANGELOG.md`, doc maps |
| `## Class C` | Director-only files, and how the Director applies builders' reports to them | the git index, the context map, session ledgers, anything generated |
| `## Repo law` | the convention digest for every brief, the out-of-scope walls, where the authoritative rules file is | "read CLAUDE.md / AGENTS.md first; reuse before building" |
| `## Context sources` | who generates the map, which names the app knows, docs per context | the map is both queue and name source |
| `## Smoke` | dev server URL and a new-code marker, read-only DB recipe, seeds, themes, locales | smoke degrades to a server-rendered `curl` pass; say so |
| `## Opportunity arcs`, `## Vetoes`, `## User taste` | strategic fit, settled things never to re-suggest, the learned acceptance pattern | memory; outcome value over cosmetic churn, engine depth over chrome |
| `## Skill improvement log` | lessons not yet promoted; read by the wrap and by `reflect`, **not** at the start of a run | created on first wrap |

Commit overlay writes alone: `git commit --only .claude/perfect/config.md`.

## The vault

`VAULT` = the first existing `vault` candidate, else `<repo>/.perfect/` (git-ignore it when other agents share the checkout). Create a named root only when its parent folder exists on this machine; otherwise fall through and say that earlier notes may be unreachable. Under `$VAULT/<vault_subdir>/`:

- `Perfect.md` - home: the scored context queue with the cursor, the accepted pool (n/target), shipped total, last session
- `contexts/<name>.md`, `directions/<slug>.md` - long-lived, updated in place, never duplicated
- `sessions/<YYYY-MM-DD[-n]>.md` - immutable run records, each ending in `next:`
- `friction.md` - one entry per cause of builder friction

Note schemas are in `${CLAUDE_SKILL_DIR}/references/init.md`; read it before writing a kind of note the vault has no example of.

**The vault is not version-controlled and nothing recovers an agent's overwrite.**
1. Never open an existing note you did not create this session for a full write. Two sessions on one day collide on `sessions/<date>.md`: check, then take the next free suffix.
2. Re-read `Perfect.md` immediately before every write to it. A replacement built on the Phase 0 copy silently misses after a sibling wraps.
3. "That session is finished" does not mean the vault still matches what you read. Re-read.
4. After any parallel phase, list the target folder and backfill notes from the agents' returned text.

If you clobber something, say so at once, recover from the derived sources (cursor, direction frontmatter, `git log`, memory), and label the result a reconstruction with what is lost.

## Phase 0 - Recall and register

1. **Which copy is running?** Resolve the real path of `${CLAUDE_SKILL_DIR}`. If it is a copy in a project or personal folder and not a link into the shared registry, say so: edits to any other copy change nothing. The repair is the registry's `scripts/link-registry.mjs`, never a hand copy. Then read the overlay down to its improvement log and resolve `VAULT`.
2. Read `Perfect.md` and the last session's `next:`. Missing: run **init**, `${CLAUDE_SKILL_DIR}/references/init.md`.
3. **Age the vault against git before trusting it.** Run `git log --oneline --since=<Perfect.md's last update>`, and grep one signature symbol for every direction marked `accepted` or `building`. Waves ship without writing the vault, and a stale pool dispatches work that already landed. Correct the pool first. Do the same to the overlay: a wall or an arc it describes may have ended.
4. Read the context map; new contexts get a note and a queue slot, removed ones `status: retired`. **Print its provenance and say which source you chose**:
   ```bash
   node -e 'const m=require("./context-map.json");console.log(m.generator,m.generated_at,JSON.stringify(m.stats||m.project||{}))'
   ```
   Far behind `git log -1 --format=%cd`: treat the queue as provisional and say so. Where the map, the app's own database and a rendered context doc disagree, use the map for the queue and the overlay's `## Context sources` names for coverage. Refresh a stale map without the app: `node <registry>/scripts/personas-door.mjs contexts refresh` (it writes `context-map.json`; `--dry-run` first), then re-judge only what it flags through `contexts plan` and `contexts apply`. `<registry>` = the manifest's `registry.local`, else `$AI_REGISTRY_DIR`, else `../ai-registry`.
5. `git status`, the active-runs ledger if the overlay names one (read it, surface overlaps, append your entry), and memory plus `## Vetoes` for anything a past campaign settled. Foreign WIP is never swept into your commits.
6. If `.personas/` exists, note which contexts have had no ledger node for 30 days. That breaks queue ties; it never overrides the user's steer.
7. Announce the resumption point in one sentence, then: pool below target, **Propose**; pool at target, or the user said `build`, or `round_shape: round` with a gated slate, **Build**.

## Phase P - Propose

Loop while the pool is below `pool_target` (a hard cap) and the user has not said stop. Under `round_shape: round`, pick 1-3 contexts, gate, and build that slate the same session.

1. **Cursor**: the highest-opportunity context off cooldown. On ties, the least recently slated; a never-slated context outranks a re-visit. Launch the scout for the next context in the background, one ahead and never two. Reuse a brief that is less than a round old.
2. **Scout.** The prompt names the context's files, entry points, tables and mapped doc, then tells the scout to read `${CLAUDE_SKILL_DIR}/references/scout-brief.md` and answer it. Give it your own current beliefs as claims to refute, and the lists of what already shipped and what was refused.
3. **Draft up to 5 directions**, one per lens by default: **feature**, **ux**, **optimization**, **robustness**, **wildcard**. Never pad; slates of 1-3 win at the gate. Best sources, in order:
   - the user's own recent corrections, turned into a rule and grepped for violations. "Your stated rule, broken at these lines" is the highest-yield shape there is.
   - `deviation` pairs in `.ai/registry-map.json`. Re-verify each one: the map is a queue of hypotheses. The correction often changes what gets built, and is itself worth a registry lead.
   - the scout's findings, at engine depth (data model, lifecycle, algorithms, cost). UI surfacing appears once or twice in a slate unless the user steers there.
   **Rank by the person's main loop.** Use the running surface once and name what the person comes here to repeat (hear, judge, next). Count what one round costs today: presses, waits, scrolling. At least two directions of a slate shorten or deepen that loop, and they come first; a count shown elsewhere or a guard on a rare path comes after.
4. **Challenge, and replace whatever fails.** A direction reaches the user only when all of these hold:
   - It pays at the amount of data the product holds today. A direction that pays only at a larger size says both sizes and who has the larger one.
   - It names the user moment it improves, in one sentence a non-developer would care about. "Nice refactor" is not a direction unless it unlocks something.
   - It cites today's code as `file:line` **and symbol** (line numbers rot within hours), and names the files it will touch.
   - It is not already shipped, pending or rejected (unless the facts changed; say how), does not fight an active arc, and beats the next-best alternative for this context. Name that alternative.
   - One builder session can ship it: about 15 files, no cross-context schema break, string work multiplied by `locale_count`. A larger vision is cut to its first slice.
   - **Data path:** "surface X gains signal Y" needs the payload verified to carry Y at every read site that should show it (list, detail, route), not only where it is written.
   - **Consumers:** "this input is unused" is proven by following the consumer, never inferred from what the consumer is for.
   - Any benefit claim holds under the product's **default** configuration.
   - A predicted effect is written as something to measure ("report which cells move"), never as an assertion. A builder tunes toward an assertion.
   - A live defect stands alone as its own small direction. Bundled into an enhancement, it dies with the enhancement.
   - It passes `## User taste`.
5. **Present** the slate in chat, numbered: title, lens, size, why, evidence, acceptance criteria. List the drafts you discarded, one line each with the reason. Gate with **AskUserQuestion (multiSelect)**. The tool takes 2 to 4 options per question, so split five as 3 + 2 and give a single direction an explicit "skip". "Other" can carry an edit or a stop. Selecting nothing means none accepted.
6. Record outcomes after every context, not at session end: accepted directions as `directions/<slug>.md`, rejected ones with the implied reason, the cooldown, `Perfect.md`, and the coverage node (§ Coverage).
7. **"None" with a steer is a re-scout order.** Promote the steer to `## User taste` if it generalizes, re-scout at the steered depth, and re-propose the same context once. Never re-present a rejected direction on unchanged facts.

## Phase B - Build: one branch, disjoint builders

**Isolation is not the answer to collision risk; disjoint grouping is.** One tree keeps builds warm and the wave integrated throughout. A wave that seems to need a worktree per builder is grouped wrong.

1. **Preflight, before any brief.**
   - Run the `always` gate on the base and keep its exit code and failures. Do not dispatch on a red you cannot attribute, and note any budget that is already at its ceiling (warnings, bundle, lines): the first builder to add one fails the wave.
   - `git log` since the slate was gated: drop what a sibling has landed since.
   - Open each direction's single load-bearing evidence line in the source yourself. Unchecked scout claims have failed 1 to 3 times in 10, and the check often changes the design as well as the line number.
   - If the harness refuses a dispatch or memory is short, run fewer lots, or build inline and say so. Run a compound gate in stages with capped workers.
2. **Partition by write set.** Derive each direction's write set (the files it will modify) from its evidence plus your own read of the call path. If you cannot name the files, it is not ready. Group directions into **lots** with pairwise disjoint write sets:
   - Overlapping directions share one lot, or one is deferred. No disjoint partition means **one builder**, which is an honest outcome.
   - At most `wave_size` lots at once, 3 directions per lot, `lot_caps` per toolchain. Lots may cross context boundaries.
   - Files dirty in `git status` or held by any other live session are reserved: defer the direction or cut the criterion that needs them. Re-read `git status` right before dispatch.
   - A hot file (an engine core, a store, a router) is a lot: every direction that touches it goes there, wave after wave.
   - A direction that moves or renames a symbol owns its importers. Grep them into the lot and name the target layer.
   - Two lots that share a wire format get a named format owner; two that share a feature doc make docs Director-only for the wave. A change that rewrites a whole family of files is the Director's, after the lots land.
   Show the plan on one screen (lot, directions, write set, what was merged or deferred). Execute on the user's go, or on `/perfect build`.
3. **Branch.** `git switch -c perfect/<YYYY-MM-DD>` from a clean base. A branch switch changes the whole tree under everyone in it, so when `git status`, the ledger or an in-flight agent shows a live sibling, **do not switch**: commit onto the current branch with `git commit --only <paths>`, or put the wave in **one** worktree (never one per builder), after reading `${CLAUDE_SKILL_DIR}/references/worktree-recipe.md`.
4. **Brief.** Write each lot's brief to a scratch file from `${CLAUDE_SKILL_DIR}/references/builder-brief.md` and hand the builder its path. Every brief orders the builder to read `${CLAUDE_SKILL_DIR}/references/shared-resource-protocol.md` first, and fills in this repo's Class B and Class C lists. Read both files before the first brief of a session. Launch all lots in one message (`subagent_type: "general-purpose"`). An engine that mutates an in-tree cache on every run also needs a gate lock, named in every brief.
5. **While they build.** Answer `DECISION NEEDED` by `SendMessage`; product calls and scope cuts are yours alone. The same call resumes a builder that has finished or stalled, with its context intact: use it for redo notes and cross-lot seams instead of a new builder. You commit a shared registry only once the lots are quiet, because `--only` takes whole files.
   **A dead builder has usually finished the work and died at its gate or report. Inspect before you re-dispatch.** Diff every touched file for leftover scaffolding, lint and type-check its files, and confirm that remaining errors belong to running siblings. Complete: gate it and land it as the direction's commit. Partial: keep the sound half and finish it inline, or brief a fresh builder from it. Unverifiable: `wip(...)` through `git commit --only <its write set> --no-verify`, with a message saying what was not verified. Sweep its temp files, never a live sibling's.
6. **Review: read every diff** (`git show <sha>`) against the acceptance criteria, the repo law and taste. Verdict: **keep**, **redo with notes**, or **drop** (`git revert`, `status: failed`, reason). Never accept on "tests pass".
   - **Prove the test can fail:** edit the fix out, confirm with `git diff` that the file really changed, see red, put it back.
   - **Probe the outcome the suite skipped.** List the test names, find the missing case, run it once. Read any hunk that edits an existing test for weakening, its name included.
   - A diff that documents a behaviour: grep for the code that implements it. A diff that adds a field: check that every renderer and schema that should carry it does. A `Bin` on a source file in `git show --stat` blocks the keep.
   - Re-measure a builder's headline number before repeating it. Diagnose a red it blames on another lot yourself; it can only see its own write set.
   - Lint is judged on *new* warnings in touched files, against the base.
   - **An evidence-backed refusal is signal.** When it rests on an outside contract (an API, a platform), check the source before accepting or overruling: your own prior wrote the bad instruction. When a criterion correctly blocks a larger defect the change exposed, fix that as a separate commit in the same wave: **if your wave creates an overstatement, your wave corrects it.**
   - A premise measured false is `dropped` with its evidence, never `failed`.
   - A builder's "open risk outside my write set" is your work item, before landing.
7. **Integration gate, once, when every lot has reported.** `always` plus the `when` gates the wave met, plus one load of the real entry point: suites have passed on trees whose app could not start. **Read each gate's own exit code and output before the next state-changing action**; a pipe to `tail` or `grep` returns the pipe's code. Fix reds inline as Director commits. No later wave edits the tree while a gate that serves it live is running.
   **A wave that touched rendering is not gated until you have looked at it.** Run `## Gates > visual`, use the builders' "needs a browser" lists as the agenda, and re-shoot each fix at the exact viewport, zoom and state where the defect was seen.
8. **Land with one merge.** Apply Class C work and commit it. Then, in this order: read `git status -sb` (a sibling may have switched the checkout) and `git log <base>..HEAD` (foreign commits on the wave branch are named in the session note), and re-check the base. Base unmoved: `git switch <base_branch> && git merge --ff-only perfect/<date>`. Base moved: merge the base **into** the wave branch, re-run the full gate there, then fast-forward. Checkout held by someone else, or `git switch` fails: land by ref, `git push . perfect/<date>:<base_branch>`, instead of switching it. After a fast-forward in the same checkout the tree is identical, so do not re-gate; after a wave that ran in a worktree, run any gate the wave added once in the main checkout. Generated-file conflicts are regenerated, never picked.
9. **Doc-sync in the same turn**: the doc the overlay maps for the area, the doc map if a doc came or went, the context map if file ownership moved.
10. **Cleanup**: delete the merged branch; tear down a worktree by the recipe.

**When a file you must commit carries another session's uncommitted edit, when the base conflicts, or after any isolated-index commit**, read `${CLAUDE_SKILL_DIR}/references/base-moved-surgery.md` first.

## Phase W - Wrap (every session, interrupted ones too)

1. Update every touched note and write the session note with an exact `next:` (`next: propose - cursor at <context>, pool 7/10`).
2. Refresh `Perfect.md`; close the ledger entry with SHAs.
3. Flush the coverage outbox for every context touched, in proposal-only sessions too.
4. **Route builder friction by cause.** Fold every `FRICTION` line into `friction.md`: one entry per cause (gate, script, path, instruction), never a second one for the same cause, with counts of reports and sessions, minutes, and a status (`open` / `fixed <sha>` / `parked <reason>`). Seen once: it stays an entry. Reported by two builders or in two sessions: it becomes a fix proposal with those lines behind it, **at most three per session**. A toolchain fix enters the next Propose pass and passes the gate like any direction. A fix to `## Repo law`, `## Gates`, `## Vetoes` or this skill waits for `/perfect reflect` and the user, even under `unattended`. A product call is parked with a recommendation. Never write a workaround into `## Repo law`. Report builders heard, lines, causes, repeats and fixes in the wrap and in step 5.
5. **Reflect**: 2-4 bullets in `## Skill improvement log` on what dragged, what the user overrode, what to change. The log holds open lessons only: move a line out when it is promoted to another section, and when it passes 20 lines move the oldest to `.claude/perfect/log-archive.md`, which only `reflect` reads.

## Modes

- **`/perfect`** - resume where the vault stopped. **`propose [context]`** - force a proposal pass. **`build`** - build the current pool even below target.
- **`status`** - read-only: queue, cursor, pool, in-flight builds, shipped, last session. No agents.
- **`smoke`** - drive the shipped surfaces live. Read `${CLAUDE_SKILL_DIR}/references/smoke.md`. Run it every 2-3 waves.
- **`unattended`**, or any "nightly / no human gate" order - read `${CLAUDE_SKILL_DIR}/references/unattended.md` before Phase P. The user's rule replaces the gate; nothing else loosens.
- **`reflect`** - read the improvement log, its archive and the last sessions, and propose edits to the overlay (repo facts) or to this file (method), saying which.

## Guardrails

- Never stash, never `git add -A`, never hunk-split (`add -p`, `rebase -i` hang the harness). Every commit in a shared tree is `git commit --only <paths>`. That protects against a sibling's *staged* files, not against its unsaved edit inside a file you name.
- `shipped` means gates green **and** the Director read the diff. Every accepted direction's fate is recorded; no silent drops.
- The vault is written after every context and every landing, so a killed session loses nothing.
- The user owns the product: challenge, never override a rejection; repeated rejections of a lens or context lower its score. **An approval is scoped to the facts it was given**: re-measure a concurrency precondition right before the mutating command. "Blocked" and "approved" are both timestamps.
- The overlay's out-of-scope walls hold. **Push only when the user says so.**

## Coverage

This skill declares `contexts: tracked`. The Personas app counts only ledger nodes, fed by an append-only file at the repo root, so a session that writes the vault and not `.personas/memory-outbox.jsonl` looks dead. Skip this silently when the repo has no `.personas/` and the app did not dispatch the run. One line per context, appended, never rewritten:

```json
{"type":"node","kind":"progress","title":"<=200 chars: what you did in this context","context":"<exact context name the app knows>","skill":"perfect"}
```

An unknown context name is no error; it counts for nothing. Emit after each gate and each landing, only for contexts where this session produced evidence. Read `${CLAUDE_SKILL_DIR}/references/context-coverage.md` before the first line you write in a repo.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"perfect@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill perfect --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"perfect","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
