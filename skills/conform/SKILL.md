---
name: conform
description: "Judge this repository's code against the registry standards that govern it, and keep the verdicts. Use to answer 'where does this repo fall short of the standard', before a hardening pass, after a registry subject changed, or when a context is about to be rewritten. Sorts the pairs in .ai/registry-map.json into verdicts that still stand and the few that need a judge, reads the governing golden path before the code, and writes conformant / deviation / not-applicable back with file:line evidence. Not for choosing how to build something new: that is /consult. Invoke with /conform [context-or-path] [--subject <slug>] [--stale] [--budget <n>]."
category: ai-native
memory: project
version: 1.10.0
tags: conformance, deviations, registry, audit, backlog
argument-hint: "[context-or-path] [--subject <slug>] [--stale] [--budget <n>]"
---

# Conform - judge this repo against the standard it declares

The registry says what good looks like. The map says which subject governs which context.
Neither says whether this code *is* good: someone has to read the technique and then read the
code. That judgement is this skill's job, and the map is where it is kept, so each run starts
from what the last one established.

**The standard does not bend to the code.** Where the repo falls short, that is a deviation,
recorded with its reason, never an argument for lowering the standard.

## Project overlay

This skill has no config of its own.

| Input | Where | If missing |
| --- | --- | --- |
| the map | `.ai/registry-map.json` | **only when the file does not exist**: run `node <registry>/scripts/build-registry-map.mjs --project <slug>` once, then judge |
| the registry | `$AI_REGISTRY_DIR`, else `registry.local` in `.ai/manifest.yaml` (default `../ai-registry`) | stop and say so: a verdict against a corpus you could not read is worthless |
| the backlog | wherever this repo already tracks defects | report in the response, and say nothing was persisted outside the map |

## Invocation

```
/conform                           # step 1's order, capped at the budget
/conform <context-or-path>         # one context's pairs
/conform --subject <slug>          # one subject's pairs, wherever the map lists it
/conform --stale                   # only verdicts whose subject has changed since
/conform ... --budget <n>          # override the 3-6 pairs per run
```

There is no whole-repo form. A bare `/conform` never sweeps every pair.

If you were dispatched as one of several judges, or you are about to split a run across
several, read `${CLAUDE_SKILL_DIR}/references/parallel-workers.md` first. It changes who writes.

## Procedure

### 1. Choose the work with the triage script, before reading any code

```sh
node ${CLAUDE_SKILL_DIR}/scripts/triage.mjs [--subject <slug>] [--context <id, name or path>] [--stale]
```

It writes nothing. For each pair it asks git two questions that need no judgement: have the
rules changed since the verdict (golden path or a technique, not an application), and has the
code changed. It prints the pairs in pick order with the diffs to read and every cited line.

| Bucket | Meaning | Do |
| --- | --- | --- |
| `rejudge` | the rules changed | judge it (steps 2-3), starting from the printed rule diff |
| `recheck` | the rules hold; a cited file changed, an anchor broke, or the verdict leans on one in question | read the printed code diff against the old evidence. Finding stands: re-anchor it. Otherwise judge it |
| `unjudged` | no verdict yet | judge it |
| `context-moved` | rules and cited files hold; other files of the context changed | the verdict stands. In a named run, read the changed files' names and open one only if it could close or break the finding |
| `restamp` | only an application or the digest format changed | read each printed line. If it still says what the evidence claims, write the same state and evidence again; if not, treat it as `recheck` |
| `settled` | nothing moved | nothing to write |
| `weak` | the declared domains barely cover this context | leave it; report a coverage question (step 6) |
| `no-code` | the context owns no file that exists | decline it. The fix is the context map, not a `not-applicable` |

**`NO WORK` means no pair needs a judge.** Write the restamps, look at the `context-moved` rows you
were named, report the counts and stop. Do not judge other pairs to fill the budget. A subject the
map pairs with nothing ends the run too, unless you can name the context that owns it (step 4,
missing pair).

Take pairs from the top: `rejudge`, `recheck`, then `unjudged` (contexts new to the map first,
then strong matches). **Budget: 3-6 judged pairs per run unless `--budget` says otherwise**;
restamps do not count. A pass that skims forty pairs produces forty guesses.

- **A named weak pair** may be judged, but test the subject's precondition first. If the
  context fails it, write `not-applicable`. If you cannot tell quickly, leave it `unknown`.
- **`priorNotApplicable` ranks a pair last, and is never the answer.** This project found the
  subject not applicable elsewhere, so the read is less likely to pay. A `not-applicable`
  written because the map suggested it, without reading, poisons the tally the next run trusts.
- **When a context has grown or absorbed another, look in `orphans[]` for a verdict on the same
  subject.** A merge keeps one of two verdicts silently, and it can keep the flattering one.
- **Never rebuild a map that exists**, however old it looks. A rebuild re-matches every context
  and can orphan the verdicts you came to keep. If the map lags the registry, judge the pairs
  that are there and name the rebuild command in the report.
- Do not use the map's own `stale` or `revisionsBehind`: they date from the last build. If the
  script cannot run, compare `evaluatedAgainst` with the subject's digest in the registry.

### 2. Read the standard first, then the code

Reading the code first turns an audit into a description of what the code already does.

1. Resolve the subject with the `registry_subject` tool, or
   `node <registry>/scripts/registry-query.mjs --subject <slug> --domain <bundle>`. It gives the
   path and every technique with its `use_when`. Never build a path from a slug.
2. Read the golden path, then the techniques. Note each decision rule, "when X, do Y, because
   Z": the rule is what you test, not the prose. On a `rejudge`, read the rule diff first.
3. Look for `applications/<stack>--<technique>.md` on this repo's stack. It shows the shape a
   conformant answer takes. It is teaching material, not a mandate.
4. **Only now** open the context's code. Take the file list from the project's
   `context-map.json`: the map row's `paths` is a sample of twelve. Search with a tool that
   respects `.gitignore`.
5. **Follow the call or data path out of the context** before deciding that something is
   missing. The guard, the record or the second writer is often in a neighbour's file.

An old verdict is a lead, not a starting answer: both documents may have moved. A brief's
premise about the code is a hypothesis too. Refuting or splitting it is a good result.

### 3. Judge each technique, then the pair

| Verdict | Means | Requires |
| --- | --- | --- |
| `conformant` | every technique that applies here is realized | a `path:line` for **every technique you call realized** |
| `deviation` | an applicable technique is not realized, or is realized in a way the technique names as a failure | the `path:line` where it should be, and one sentence on the consequence |
| `not-applicable` | the subject's precondition does not hold here (a `stage:` above this repo's, a capability it lacks) | the precondition, **and a `path:line` that shows it unmet**: a manifest, config or module |

**The evidence floor.** Each technique ends realized, not realized, ruled out, or unread. A
technique is ruled out when its precondition fails here; several may share one clause and one
anchor. `conformant` needs all three: at least one technique realized, at least half of the
subject's techniques decided, and no unread technique whose `use_when` fits this context. Short
of that the pair stays `unknown`. If more techniques are ruled out than realized, test the
subject's own precondition again: the answer is often `not-applicable`, not a `conformant` built
from the part this context can reach. A deviation needs one technique, but record what you decided
about the others too.

**Anchors.** `<path>:<line>`, relative to the repository root exactly as `git ls-files` prints
it. A basename is not an anchor. **Print every anchor's line back and read it** before writing
the verdict. A blank line and a closing brace both resolve; the test is whether the line says
what the evidence claims.

**Absences.** "Nothing calls this" is only as good as the search. Run the same search on a term
you know is there, and try the other spellings the golden path accepts.

- **`not-applicable` is argued, not a place to put "we disagree".** Name the precondition, not
  the absence: "this layer forwards requests and the subject begins at a durable record" is a
  verdict; "no job code here" is a shrug.
- **A deviation is about the code, never about the standard.** If the technique seems wrong
  here, mark the deviation and propose the change to the registry (step 6).
- **State the reach you measured.** "Reaches no route" when it reaches two is a false finding.
- **Uncertain is `unknown`.** An unjudged pair costs nothing. A confident wrong one is
  expensive to find later.

### 4. Write the verdicts back

Write one run file, `.ai/conform-runs/<worker>.json`, with your file-writing tool (inline shell
JSON breaks on quotes). Then let the registry's merger write the map:

```json
{ "schema": "conform-run/1", "worker": "conform-<YYYY-MM-DD>-<n>", "evaluatedAt": "<ISO, UTC Z>",
  "pairs": [{ "context": "<context id>", "subject": "<slug>", "bundle": "<bundle>", "state": "deviation",
    "evidence": "src/api/limiter.ts:41 buckets by user id only, so a caller can choose its own bucket",
    "techniques": [{ "technique": "<slug>", "verdict": "deviation", "evidence": "src/api/limiter.ts:41" }] }],
  "declined": [{ "subject": "<slug>", "context": "<context id or null>", "reason": "<why>" }] }
```

```sh
node <registry>/scripts/merge-conform-runs.mjs <repo-root> --only <worker>.json
```

- The merger stamps `evaluatedAgainst` and `evaluatedRevision` from the registry's index, clears
  `stale`, and keeps the technique verdicts in `.ai/conform-detail.json`. **Read its output**: a
  `skipped` pair was not written. It checks only the first anchor, and cannot parse a path with
  brackets or spaces, so lead with an anchor it can read. If triage noted that a bundle's index is
  uncommitted, another session is changing it: merge once it is committed, or say so in the report.
- `evidence` is one line: the anchor and the consequence. Not a paragraph, not a plan.
- If the merger is not available, edit the rows in place: `state`, `evidence`, `evaluatedAt`
  (date), `evaluatedAgainst` and `evaluatedRevision` from the registry's index entry (**not the
  pair's own `digest`**, which dates from the build), and remove `stale` and `revisionsBehind`.
- **Never edit `score`, `why`, `confidence` or `stats`.** They belong to the generator.

**A missing pair.** The matcher compares words, so it can miss the subject that really governs
a context, and the miss looks like nothing. Add the pair to that context's `subjects[]`
yourself, and judge it now or next run:

```json
{ "subject": "<slug>", "bundle": "<bundle>", "source": "conform", "confidence": "strong", "state": "unknown",
  "evidence": "added by /conform: the repo's vocabulary differs from the subject's" }
```

`source: "conform"` makes it survive a rebuild. First read the golden path's "when NOT to use
this" section: a surface that should not carry the subject also scores zero. When a pair is
wrong because its context only *talks about* the thing (a proxy, a client), do both halves:
refuse that pair, and add the subject to the context that owns the thing.

**Orphans.** If the map's `orphans[]` holds a verdict for the subject or files in scope, read
`${CLAUDE_SKILL_DIR}/references/orphans.md`. Never delete one by hand and never copy its digest.

**Commit the map: it is the deliverable.** One commit on the current branch, no push, in the
repo's own commit convention, else `conform: <n> verdicts on <context>`. **Put the pathspec on
the commit**: `git commit -F <msg> -- .ai/registry-map.json`. Without it, git commits the whole
index, including what another session staged; look at `git diff --cached --name-only` first. Add
`.ai/conform-detail.json` and the archived run file only when the project already tracks them.
If the task forbids commits, say the map edit is uncommitted.

Then put each deviation where this repo tracks work, with its subject slug and anchor. A
deviation that lives only in a JSON file is one nobody will fix.

**When the task also repairs them:** a repair that refuses or withholds something (a read-only state, a
stricter flag, a closed door) first lists everything that relied on it, reads that also write included,
and gives the user a way out of the refused state. Then re-judge the pair.

### 5. Report demand back to the registry

Append one line **per subject judged** to `.ai/consults.jsonl` in the MAIN checkout. Leave it
out of the commit even where the project tracks it, because it holds other sessions' lines too:

```json
{"ts":"<ISO>","bundle":"<name>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":<n>}
```

`deviations` is the number of this subject's pairs the map now marks `deviation`, not how many
you found today: the registry takes the latest one-subject line as this project's count.
`triage.mjs --subject <slug>` prints it as `states`. A line naming two subjects is not counted.

If the dispatcher asked for an `rkb-run-result/1` file, its exact shape is in
`references/parallel-workers.md`. Otherwise do not write one.

### 6. Close with what the registry owes

Report the verdicts, what each re-judged one did (fixed, still stands, fell because the standard
moved, new ground), the pairs left and why. If the repo keeps another conformance record that your
verdicts contradict, say so and do not edit it. Then two things that go to the registry:

- **Coverage questions**: `weak` contexts, subjects that turned out not to govern, and governed
  files that are in no context. Say which it is, because the fixes differ: the corpus has a
  **hole**; the **matcher missed** a subject it has (step 4); the **context map** misses the
  files; or the match was a **resonance**, where the context uses one technique but fails the
  precondition of the subject it lives in. Decide by what the golden path says it is about, not
  by its vocabulary.
- **Upward lessons**: where this repo does better than the technique, or where the rule broke
  against a real case. Propose it with its `path:line`.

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
node <registry>/scripts/log-run.mjs --skill conform --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"conform","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
