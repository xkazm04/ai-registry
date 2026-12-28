---
name: takeover-app
description: "Take over an unknown or vibecoded fullstack app and bring it under control toward production readiness. Use when you inherit a codebase you did not write and must quickly know what is dangerous, what is slow, and what to fix first. A phased sequencer over existing registry skills: recon, boot, map, readiness, a lens scan with four added takeover lenses (API and LLM calls, security depth, backend performance, money and privacy), an Azure DevOps backlog import into the same queue, a severity tier for every item (0 stop-ship .. 3 backlog), a stakeholder control report, then gated fix batches with a parallel UX track. Operator gates are the only path to builds; a run ledger makes it resumable. Invoke with /takeover-app [<repo>], /takeover-app resume, or /takeover-app status."
category: workflow
memory: project
version: 1.2.0
tags: takeover, onboarding, production-readiness, triage, azure-devops, lens-scan, security, llm
argument-hint: "[<repo path>] | resume | status"
---

# Takeover - an inherited app, under control

You have been handed an app nobody can fully explain. This skill is the order to do things
in. It **sequences** the registry's skills, adds what a takeover needs that they lack (four
judged lenses, one queue for scan and backlog, stakeholder outputs) and stops at gates where
the operator decides.

```
P0 recon -> P1 boot -> P2 map                    == GATE 1 (stack, boot, map coverage) ==
P3 readiness -> P4 adopt+scan -> P5 ADO import -> P6 triage -> P7 outputs
                                                 == GATE 2 (the ranked plan) ==
P8 hardening batches (tier 0, then 1)  == GATE per batch ==
   || P9 UX track on the top 2-3 screens - in parallel with P8
```

Why this order: you cannot boot what you have not identified; every lens works context by
context, so the map comes before the scan; readiness finds missing foundations (no CI, no
error tracking) that no code lens reports; the import comes after the scan so that dedupe has
both sides; the report is the ranked list, so triage comes before outputs.

**The run is done at GATE 2** when the operator has a ranked plan whose tier 0 and tier 1
items were each re-read in the code. P8 and P9 are what the operator buys with that plan.

## Invocation

```
/takeover-app                 # the current repo, from the first phase not done in the ledger
/takeover-app <repo path>     # another checkout (a clone or a branch, never a shared main)
/takeover-app resume          # continue from the ledger
/takeover-app status          # print the ledger and the next action; changes nothing
```

`status` prints the ledger table, the last gate decision, the next phase with its first
command, and the store's proposal counts by tier and status.

## Preflight - before P0, every time

1. **Siblings resolve.** A missing skill does not raise an error: you would improvise its
   step and lose its judgement without noticing. So check first:

   ```
   node ${CLAUDE_SKILL_DIR}/scripts/siblings.mjs --product-root <repo>
   ```

   Exit 1 lists the missing required siblings and the fix. **Stop and show it**; never run a
   phase whose skill is absent. Optional siblings are listed with their fallback. The output
   gives each skill's `dir`: wherever this file writes `<lens-scan>`, use that `dir`. A
   `passport-onboard` found only at user scope is flagged, because that copy has drifted from
   the canonical one before: compare versions.
2. **The bp checkout resolves** (overlay `bp`, else `$ADOPT_BP_ROOT`, else `../bp`) and holds
   `docs/standard/lenses-custom/ai.takeover.*.json`. P4 needs both. Missing: ask for the path
   now, not at P4.
3. **A clone or a branch.** Read `git status --porcelain` and the current branch. On the
   default branch, create `takeover/<YYYY-MM-DD>` (ask once). Uncommitted work that is not
   yours: stop and name the files; never commit, stash or reset it.
4. **The ledger.** Open or create `<repo>/.ai/takeover/ledger.md` and exclude `.ai/takeover/`
   locally (`.git/info/exclude`, so the repo's `.gitignore` is untouched). Sibling skills may
   still write tracked files (adopt-bp edits `.gitignore` and creates `.claude/lens-scan/`):
   list every such file under `## Side effects`, so committing or dropping them is the
   operator's call.

## The run ledger

`<repo>/.ai/takeover/ledger.md` is the run's memory; `resume` reads it and nothing else.

```
# Takeover ledger
skill: takeover-app <version>   repo: <name>   branch: takeover/<date>   started: <ISO>

| phase | status | started | ended | artifacts | note |
|---|---|---|---|---|---|
| P0 recon | done | <ISO> | <ISO> | .ai/takeover/recon.md | <stack in one line>, 41 routes |
| P2 map | running | ... | | context-map.json | coverage 78% |

## Side effects
- .gitignore (adopt-bp registration), .claude/lens-scan/ - uncommitted, operator's call

## Gates
- GATE 1 <ISO> - go - operator:<name> - "map is good enough, skip the legacy/ folder"
```

Status is `pending | running | done | skipped (<why>) | blocked (<what>)`. Write the row when
a phase starts and again when it ends. On `resume`, the first row not `done` or `skipped`
runs; a `running` row restarts from its beginning, and every phase checks its artifacts first
and does only what is missing. Record gate decisions verbatim, with who decided.

## P0 - Recon (read only)

Follow [references/recon.md](references/recon.md) and write `.ai/takeover/recon.md` with a
`file:line` for every claim. A command that returns nothing on a stack that should have hits
is a wrong command until you have seen it match one known case.

**Never print an environment value.** Read names from `.env.example` and from the code's env
reads. Never `cat` a `.env*` file, never echo a variable. A secret in a tracked file is a
finding (tier 0, `secret`): record file, line and variable name, not the value.

## P1 - Boot

Run `/onboarding` (full run). Copy its capability matrix into `recon.md`. A degraded or
hidden group is input to P3 and P7, not a reason to stop. If the app does not boot at all,
mark P1 `blocked`, record why, and continue: P2-P7 work on code, and the control report says
what could not be run.

## P2 - Map

- **Personas answers** (project-populate resolves and Personas is reachable): run
  `/project-populate contexts`.
- **Otherwise**, the usual case: write `context-map.json` yourself, as adopt-bp's check step
  describes. One context per cohesive module of roughly 5-40 files, derived from the routes
  and directories recon found; never one "app" blob.

Then measure what the map can see:

```
node ${CLAUDE_SKILL_DIR}/scripts/coverage.mjs --product-root <repo> --uncovered
```

Close the large gaps (a whole `api/` root unclaimed is a hole, a `scripts/` folder may be
fine), fix dead paths, and rerun.

### GATE 1 - stack, boot, map

Show, in one screen: the stack line, the capability matrix (works / degraded / hidden), the
context count and coverage per root, and what recon could not settle. Ask **go** / **adjust**
(what) / **stop**. Nothing past this line runs without a `go`.

## P3 - Readiness

Run `/passport-onboard` standalone and take its **assessment** of the 15 readiness
dimensions; the paths it offers become candidate work items, not work done now. When it does
not resolve, score the checklist in
[references/outputs.md](references/outputs.md#readiness) yourself. Either way write
`docs/takeover/readiness.md`: 15 dimensions, a level and the evidence for each.

## P4 - Adopt and scan

1. **Start `/adopt-bp <repo>` and pause it after its Measure step**, before it runs
   `adopt.mjs batches`.
2. **Add the four takeover lenses there**, each with lens-scan's own writer. Added at this
   point they are judged in adopt-bp's one read of the code; added after its judgement they
   cost another full read each.

   ```
   node <lens-scan>/scripts/structure.mjs lens-add --manifest <bp>/docs/standard/lenses-custom/ai.takeover.api-llm.json --structure <repo>/.ai/lens-scan/app-structure.json
   ```

   Repeat for `ai.takeover.security-depth`, `ai.takeover.backend-perf` and
   `ai.takeover.money-privacy`. An id the map already has is refused (exit 1): that lens is
   in, move on. **Any other refusal is a defect in the bp manifest**: stop, name the manifest
   and the validator's message, and get it fixed in bp. Never patch a lens into
   `app-structure.json` by hand; the next adopt drops it again.
3. **Resume adopt-bp to its end.** Its judge should be the overlay's `judge_model` (default
   the strongest Opus available). Check that `adopt.mjs batches` names the four lenses in its
   output line. If it does not, they were not judged.
4. **Fill the gaps only.** For a lens that still reports gaps:
   `node <lens-scan>/scripts/drive.mjs cover --lens <id> --root <repo> --model <judge>`
   measures what is missing and proposes from it in the same call. In an interactive session,
   `/lens-scan measure --lens <id>` followed by `/lens-scan propose --lens <id>` does the
   same. The performance lens has no judgement method: without `## Probes` in lens-scan's
   overlay it is **not measured**, and the report says so.
5. **Optional second opinion**, on the two or three riskiest contexts only. Always name the
   context; without `--one` the sweep loops:
   `/scan-sweep --one <context> --ideas-only --lenses security-auditor,error-handler`.
   A finding the lenses missed enters the store as a work item. Read
   [references/build-phases.md](references/build-phases.md#file-a-sweep-finding) for the
   three commands.
6. **Give execute its gates and a baseline now.** `/lens-scan execute` reads its own overlay
   (`.claude/lens-scan/config.md`), not this one: copy this overlay's `## Gates` there when it
   has none. Then run the test gate once at the base commit and save the failing files to
   `.ai/takeover/test-baseline.txt`. An inherited app rarely starts green, and without the
   baseline every old failure is blamed on the first pack.

**Headless jobs run with permissions skipped** (lens-scan starts `claude -p` that way). That
is accepted on a clone or a takeover branch; it is not on a shared main.

## P5 - Backlog import (Azure DevOps)

Needs an overlay `ado:` block (or `--org`/`--project` and `--wiql`/`--query-id`) and a PAT in
`<repo>/.env.local` as `AZURE_DEVOPS_PAT` (scope: Work Items Read):

```
node ${CLAUDE_SKILL_DIR}/scripts/ado.mjs import --product-root <repo> --dry-run
node ${CLAUDE_SKILL_DIR}/scripts/ado.mjs import --product-root <repo>
```

Dry-run first and show the mapping counts. Each item becomes a `work-item` proposal
(external_ref `ado:<id>`) on the feature its area path names, else `backlog`, with a lens from
its type and tags and a tier from its priority and severity. A re-import updates changed text and never
duplicates. **No config: skip P5** with a ledger note ("no ADO config - backlog not imported")
and say so in the control report. Writing back to ADO is designed and off:
[references/ado-sync.md](references/ado-sync.md).

## P6 - Triage

Use the rubric in lens-scan's `<lens-scan>/references/triage.md`. The lenses tier their own
proposals, so this phase re-checks those tiers and ranks what was imported:

```
node <lens-scan>/scripts/store.mjs --db <repo>/.ai/lens-scan/scan.db proposals --untriaged
node <lens-scan>/scripts/store.mjs --db <repo>/.ai/lens-scan/scan.db rank --id <id> --tier <0-3> --risk-class <c> --by skill:takeover-app --note "<why, file:line>"
```

- Rank **every** item. An ADO priority is the reporter's opinion, the rubric is the evidence.
  When you change an imported tier, the note says why.
- A tier 0 names the `file:line` of the defect AND the entry point that reaches it; no entry
  point, no tier 0.
- **Re-open every tier 0 and tier 1 in the current tree** and trace the entry point yourself.
  A judge's finding is a claim until then. One that does not hold is re-tiered with the
  reason in its note and listed at GATE 2 as "did not hold".
- Inside a tier, order by what the entry point reaches (anyone on the internet, then any
  signed-in user, then staff), then by the money or personal data behind it, then small
  before large.
- `risk` (1-10) is the risk of the change. Never write a severity into it.
- **Dedupe ADO against the scan.** For each ADO item, look for a scan proposal about the same
  problem (same feature, risk class and code site). When they match, rank both and name the
  other in each note. Decline nothing: which one to keep is the operator's call at GATE 2.

## P7 - Outputs

Write from the templates in [references/outputs.md](references/outputs.md) into the repo
(committing them is the operator's call): `docs/takeover/control-report.md` for stakeholders,
`docs/takeover/architecture.md`, and `docs/takeover/readiness.md` from P3.

### GATE 2 - the ranked plan

Present, in this order: the **tier 0 list**, the **tier 1 list** (id, title, feature, risk
class, evidence, size), what **did not hold** on re-reading, the **ADO overlap** (matched
pairs, and which one you would keep), and the **UX shortlist** (2-3 screens, from overlay
`top_screens` or the design lens and the routes users hit most). The operator approves items
in the bp review UI, or by telling you, which you record as
`store.mjs decide --ids <a,b> --decision approve --by operator:<name>`. Never approve on your
own judgement. Record the gate in the ledger with the approved ids.

## P8 and P9 - build what was approved

**Read [references/build-phases.md](references/build-phases.md) before the first build.** It
holds the pack flow, the combined gate, landing, and the screenshot rules. What always holds:

- Approved tier 0 first, then tier 1, one lens at a time:
  `/lens-scan execute --lens <lens> --proposals <approved ids of that lens and tier>`.
- **Before the batch gate, gate the combination** of all packs, not only each pack.
- **GATE per batch**: the operator triages every item (accept / rework / descope). The next
  batch starts only after it.
- P9 runs `/perfect` on the shortlist, on its own branch. A P9 change that touches a file a
  P8 pack touches waits for that pack's release.
- Never push without asking.

## Safety

- **A clone or a branch**, never a shared main; never commit, stash or reset work that is not
  this run's.
- **Env values are never printed** - not in recon, the ledger or the reports. Names only.
- **External writes are off.** The ADO adapter refuses to write unless `--enable-write` AND
  overlay `ado.write: true`; nothing else here writes outside the repo and its bp
  registration.
- **The gates are the only path to builds.** No execute before GATE 2 approvals, no next batch
  before the batch gate. `drive.mjs --approve-proposed` only when the operator asked for those
  items to be built.

## Project overlay

Optional `<repo>/.claude/takeover-app/config.md`, frontmatter plus `##` sections. Without it
the run uses the defaults below and the ledger records `overlay: defaults`.

```
---
bp: ../bp
judge_model: opus
top_screens: [dashboard, invoices, suppliers]
ado:
  org: contoso               # name or https://dev.azure.com/<org>
  project: Ledger
  wiql: .claude/takeover-app/backlog.wiql       # or query_id: <saved query guid>
  process: agile             # agile | scrum | basic | cmmi (the write-back state map)
  write: false
  areaPathMap:
    "Ledger\\Reporting": reporting
    Suppliers: supplier-management
---
## Gates
npm run lint
npm run typecheck
npm test
```

| Key | Default | Meaning |
| --- | --- | --- |
| `bp` | `$ADOPT_BP_ROOT`, else a sibling `../bp` | The bp checkout. |
| `judge_model` | the strongest Opus available | P4's judge. |
| `top_screens` | chosen at GATE 2 | P9's screens. |
| `ado.*` | none: P5 skipped | Import source; `areaPathMap` maps an area path (full, or its last segment) to a feature slug. |
| `ado.write` | `false` | Write-back, with `--enable-write` on the call. |
| `## Gates` | `.ai/manifest.yaml` capabilities | Commands P8 runs per item, verbatim. |
| `## Skill improvement log` | none | Dated lines from earlier runs; read them first. |

The overlay reader takes a YAML subset (block maps, scalars, inline lists `[a, b]`);
anything else is an error naming the line.

---

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill takeover-app --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"takeover-app","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
