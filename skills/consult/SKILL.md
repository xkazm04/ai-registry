---
name: consult
description: "Read the registry's standard before you decide how to design or build something: an architecture or pattern choice, a prompt or rubric, a product call. Finds the governing subject, reads its golden path and the techniques that fit, applies the rules, and names where this repo deviates. Not for judging code that already exists: that is /conform. Invoke with /consult <the decision> [--bundle <name>] [--deep]."
category: ai-native
memory: project
listing: on
version: 1.8.0
tags: knowledge, rkb, consult, routing, signals
argument-hint: "<topic or decision> [--bundle <name>] [--deep]"
---

# Consult - read the standard before deciding

The registry's knowledge bundles state how a principal practitioner handles a subject. That is
only worth something at the moment a decision is made. This skill finds the one or two subjects
that own the decision, reads them, and applies them before anything is built.

**A bundle states the standard. The repo may deviate, but a deviation is recorded, never silent,
and the standard is never lowered to match the code.**

## Project overlay

`.ai/manifest.yaml`: `registry.local` (a checkout), `registry.remote`, and `knowledge.domains`
(the bundles this repo consumes). Registry root, first that exists: `$AI_REGISTRY_DIR`,
`registry.local`, a sibling `../ai-registry`, the remote. With no manifest, search every bundle
and say that no domain filter was declared.

**Where a deviation goes.** Name the file in the response, chosen in this order and no other:

1. `.ai/registry-map.json`, if the repo has one. A deviation there is a pair's `state`, and
   `/conform` owns that write: report it and leave the write to `/conform`.
2. The one defect file the repo already declares. Append at the end.
3. **Neither: there is no register.** Put the deviation in the response and say nothing was
   persisted. Do not create a register, and never renumber or restructure one people maintain.

## Procedure

1. **State which registry you read**: the root and its commit. If only the remote is reachable,
   shallow-clone it outside this project and query the clone. If you cannot clone, download one
   bundle's `index.json` to a file and match `use_when` in it with a script. Never read an index
   into the conversation: it runs to hundreds of thousands of tokens.
2. **Query first.** Phrase the task as the decision, plus a few nouns: the `registry_query`
   tool, or `node <registry>/scripts/registry-query.mjs "<the decision>" --domain <a,b> --top 6`.
   The domain is `--bundle`, else the manifest's list. `--deep` means `top` 12 and a larger
   budget, for a broad decision. Then, only as needed:
   - Off target or empty: rephrase once before you say the corpus lacks it.
   - **No in-domain hit names the decision: query once more without the domain filter.** The
     bundle that owns a decision can be one the manifest does not list. Read that hit, and report
     that the manifest under-declares.
   - The decision changes existing files and the repo has a map: read the verdicts already
     recorded for them, with `node <registry>/skills/conform/scripts/triage.mjs --context <path>`.
     A `deviation` there is a known gap. Do not rediscover it and do not add another.
3. **Read, golden path first.** At most 3 subjects and 3-6 techniques. `registry_subject` (or
   `--subject <slug>`) lists a subject's techniques with their triggers; `registry_read` (or
   `--read <path>`) opens a document by the path the hit gave. Never build a path from a slug.
   The golden path says which subject owns what, and hedges better than its techniques, so never
   present one technique as the subject's position. Then look for an application on this repo's
   stack: it is an example, not a mandate, and its numbers belong to the tree they came from.
4. **Apply.** State each rule you follow as "when X, do Y, because Z", and what it changes in the
   decision. If the rule does not change anything, say that too.
5. **Name the deviations**, one line each: *the standard says X; this repo does Y at
   `path:line`*, and the consequence. Every claim about this repo carries an anchor,
   repo-root-relative as `git ls-files` prints it, in a file you opened **in this run**. Without
   one it is a hypothesis: label it "suspected, unverified" or drop it.
6. **Make sure the read was logged.** `registry_read`, `registry_subject`, `--read` and
   `--subject` log themselves when run from this repo. Append your own line only for a subject
   you read another way, or to record deviations. One line per subject, bare slugs, in
   `.ai/consults.jsonl` of the MAIN checkout, before the first commit:
   `{"ts":"<ISO>","bundle":"<name>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":<n or null>}`
   - The registry takes the latest number as this project's count for the subject. So write
     `null` when the map already pairs the subject (that count is `/conform`'s) or when you did
     not check the code. `0` claims you checked and found none.
   - A non-zero count needs that many deviations written out in step 5's form.
   - Include a subject you read and rejected, with `null`: it shows where routing goes wrong.
   - If the checkout is read-only, give the same line in the response and say it was not written.

Consult before building. After the code exists, the job is a review: use `/conform`.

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
node <registry>/scripts/log-run.mjs --skill consult --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"consult","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
