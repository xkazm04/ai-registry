---
name: kit
description: "Unify the visual design of a web app whose modules each look like a different app, or whose design system exists on paper but not in the code. Measures style divergence per module, gets a COMPOSITION KIT chosen by the owner on a real page (the shared building blocks one level above buttons), then rebuilds the app module by module from it, with before/after pairs, ratchets against new slips and a coverage ledger as memory across sessions. /kit init is the setup track for a repo with no kit (foundation gate, enforcement, a kit contest, port and promote). /kit adopt enters a repo that already has one: register its parts, record each skipped setup step with its reason, open the first batch. /kit batch [next|<feature>] rebuilds one feature group; /kit grow builds missing kit parts. Batches are gated one by one, or (the default for a new overlay) the Director decides, asks the owner only key decisions, and shows a periodic summary gate. Also /kit (resume), /kit gate <batch>|summary, /kit status, /kit reflect."
category: workflow
memory: vault
version: 0.4.0
tags: design-system, ui, typography, composition-kit, refactor, contest, batches, vault
argument-hint: "[init | adopt | batch [next|<feature>] | grow | gate <batch>|summary | status | reflect]"
---

# Kit - one vocabulary, composed, gated by the owner's eyes

An app whose modules were each styled locally reads as many apps. The obvious cures are a token pass
and a restyle per module; both were tried and judged near-nothing or a degradation by the owner who
has to live with the result. The cure is a **composition kit** the owner chose on a real page, and then
**every surface composed from it**, in batches the owner gates by looking.

**Do not restyle modules before a kit exists** (promoted by the setup track, or registered by
`/kit adopt`).

## Roles

- **Director** - this session. Owns measurement, targeting, briefs, diff review, every decision
  shown to the owner, the ledger and the doctrine. Never delegates a judgment the owner must see.
- **Scouts** - read-only subagents: current state with `file:line` evidence, counts with the
  command that produced them.
- **Builders** - one per module or kit part, briefed from a scratch FILE
  (`${CLAUDE_SKILL_DIR}/references/builder-brief.md`), on disjoint files, returning a structured
  report; they counter-propose with evidence instead of guessing.
- **Owner** - the person. Gates are visual: screenshot pairs and a numbered decision list. The
  owner's words at a gate are law for every later brief, quoted verbatim.

## Invocation

| Call | Does |
|---|---|
| `/kit` | Resume: read the overlay and memory, re-derive the inventory, report where the campaign stands and propose the next step. No memory yet but a shared composition layer in the code -> propose `/kit adopt`, not `/kit init`. |
| `/kit init` | The **setup track** for a project with no kit yet. Resumable per step. |
| `/kit adopt` | The **adopt track** for a project that already has a kit. |
| `/kit batch [next\|<feature>]` | One **feature batch**: select, look, build, review, gate, close. |
| `/kit grow` | A **kit batch**: build the kit parts builders proposed, before the next feature batch. |
| `/kit gate <batch>` | Re-present a batch's gate (the owner was away, or asked to see it again). |
| `/kit gate summary` | The **summary gate** over the Director-approved batches waiting for the owner. |
| `/kit status` | The coverage table and the next batch candidates; changes nothing. |
| `/kit reflect` | The retro only (see Skill Reflection). |

## Project overlay

Everything one repository is lives in `.claude/kit/config.md` (tracked). Every key has a default;
say in the opening line which defaults are in force. YAML frontmatter for scalars, `##` sections
for prose.

```yaml
---
product: ""                    # brief header                       [repo directory name]
vault: []                      # candidate memory roots, first existing wins  [the root sibling .claude/*/config.md overlays share, else <repo>/.kit]
vault_subdir: Kit              # namespace inside the vault         [Kit]
features_root: src/features    # where modules live                 [src/features]
entry: src/main.tsx            # the renderer entry for reachability [auto: main.tsx|index.tsx|index.html]
aliases: "@=src"               # import aliases for reachability    [tsconfig paths]
kit_path: ""                   # the promoted kit, once it exists   [none -> setup track]
doctrine: ""                   # the project's style doctrine file  [none -> setup track]
batch_builders: 5              # parallel builders per batch        [5]
contest_seats: ""              # engine:model@effort list for the kit contest [ask]
gate_mode: key-decisions       # per-batch | key-decisions          [see below]
summary_every: 3               # Director-approved batches per summary gate [3]
---
```

**`gate_mode`.** `per-batch`: the owner gates every batch, one question each. `key-decisions`: the
Director decides each batch, asks the owner only the key decisions as they arise, and shows a
**summary gate** over `summary_every` batches. A new overlay is written with `key-decisions`. An
existing overlay WITHOUT the key runs `per-batch`, the mode it was started under; the opening line
says so and offers the switch once. **Read `${CLAUDE_SKILL_DIR}/references/gate-kit.md` before
presenting any gate**: it defines what counts as a key decision and what the owner sees.

| Section | Carries | Default |
|---|---|---|
| `## Gates` | the exact commands a builder and the Director run (typecheck, lint, tests, ratchets, i18n) | the manifest's typecheck/lint/test; else say none found |
| `## Instruments` | how to shoot an integrated page (the harness command), the instrument config path, the family-image command | `${CLAUDE_SKILL_DIR}/scripts/*` defaults; no harness -> build one in setup S0 |
| `## Repo law` | the convention digest pasted into every builder brief (commit ritual, strings, components, file size) | read CLAUDE.md / AGENTS.md; reuse before building |
| `## Visibility order` | module prefixes in the order the owner uses them daily | ask once, at setup S1 |
| `## Rituals` | host commands at named phases (session ledgers, decision capture, translation pipeline) | none |
| `## Taste` | learned: what the owner protects, what he calls a degradation | empty; written at every gate |
| `## Skill improvement log` | dated lines from the reflection clause | created on first retro |

## Memory

`<vault>/<vault_subdir>/`, Obsidian-openable, never inside this skill's directory:

```
Kit.md               # HOME: phase (setup step or batching), kit_path, doctrine, gate table,
                     #   the setup table (S0-S6: done | done-outside | skipped | owed, each with its reason)
coverage.json        # the ledger - written ONLY through scripts/coverage.mjs
gates.md             # every owner verdict VERBATIM (batch, key decision, summary gate), dated,
                     #   with what it changed (the taste record)
batches/<id>.md      # one per batch: modules, briefs, reports digest, pairs paths, verdict
setup/<step>.md      # setup track records (S1 scouts digest, S2 specimen verdict, S5 contest, adopt)
```

**Memory records what was DONE and DECIDED, never what was computed.** Divergence scores,
reachability and census counts are re-derived at every resume; a number that outlives its tree is
a proxy that already diverged. Where `Kit.md` and the ledger disagree about a batch, the ledger is
right: correct the note. Re-read both immediately before every write; never patch from a stale copy.
Vault notes are not version-controlled: never overwrite a note you did not create this session;
suffix `-2` on collision.

Every `coverage.mjs` call takes `--ledger <memory>/coverage.json`; the examples leave it out. Flags
and exit codes of all five instruments are in `${CLAUDE_SKILL_DIR}/scripts/README.md`.

## The setup track (`/kit init`) - once per project

**Read `${CLAUDE_SKILL_DIR}/references/setup.md` before S0**; it holds the procedure and the traps of
each step. The owner gates S2 and S6, and reviews the contest field in S5.

S0 instruments and an integrated-page shooter (no shooter, no gates) -> S1 four scouts, armed with the
governing registry subjects -> S2 the foundation specimen (Gate 0) -> S3 ratchets, an edit-time hook
and agent law -> S4 foundation apply, dead overrides first -> S5 the kit contest -> S6 port the
finalists onto one real page, the owner picks, promote at 0 measured deviations.

## The adopt track (`/kit adopt`) - a repo that already has a kit

**Read `${CLAUDE_SKILL_DIR}/references/adopt.md` before A1.** Forcing such a repo through S0-S6 re-runs
a contest the owner already decided.

A1 overlay -> A2 instruments configured to this layout -> A3 register every existing part in the
ledger, declined ones with the owner's words -> A4 the setup table, one reasoned row per skipped step
-> A5 open the first batch in the same session. Adopt never edits the kit: changing a part is
`/kit grow`.

## The batch track (`/kit batch`) - repeated across sessions

**Read `${CLAUDE_SKILL_DIR}/references/batch.md` before opening a batch, kit batches included.**

1. **Resume.** Overlay, memory, the base's distance from its remote, foreign work in the tree, the
   gates' state on arrival. Re-run the instruments.
2. **Select.** Only reachable modules, in the owner's visibility order, one feature group, at most
   `batch_builders` modules. **Trace each module's mount point from the router before it is chosen.**
   If the ledger holds proposed kit parts, run `/kit grow` first.
3. **Look before touching.** BEFORE shots of every view, before any source edit: a view added later
   cannot get one. Write each module's visible-defect list from them.
4. **Build.** One builder per module, composing ONLY from the kit, visible defects first, token
   hygiene as the floor, proposing kit gaps instead of hand-rolling them. Each brief carries the builder
   rules of `${CLAUDE_SKILL_DIR}/references/doctrine-seed.md`; read that file before writing one.
5. **Review.** Reshoot every view yourself after the last builder lands. Open the pairs, check each
   against the defect list, the doctrine and the owner's quotes, attribute every ratchet move per
   file, and compose the **family image** (each module after | a kit reference page).
6. **Gate**, by `gate_mode`. The owner's words go verbatim into `gates.md`; a correction is also a
   taste line in the overlay.
7. **Close** in the ledger with the verdict, the decision list and the commits. A module is done when
   every defect on its list is fixed, or named as left with the reason, in a pair somebody opened.
8. **Summary gate** (`key-decisions`) when `status --summary-every` prints SUMMARY-DUE. At twice
   `summary_every` waiting batches, open no new batch.

The campaign is over when `coverage.mjs status` shows no reachable module `pending`, `sent-back` or
waiting for a summary gate. Say so and stop; do not reopen approved modules to keep going.

## Invariants

- The owner's eyes are the gate; numbers are the Director's instruments, not the gate's content.
- A surface only exists if it renders. Reachability before selection, every time.
- Compose from the kit; a local duplicate of a kit part is a finding; a missing part is a kit
  batch, not a workaround.
- Port from measurement, never from memory: a chosen design is held to a computed-style contract.
- `director-approved` is never `approved` until a summary gate says so. A standing approval that skips
  both the key decisions and the summary gate deletes the flow's only input, the owner's knowledge of
  where the product is going.
- Never widen a tolerance, never re-baseline a rise, never stash or sweep another session's work.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"kit@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill kit --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"kit","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
