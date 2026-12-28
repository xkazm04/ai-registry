---
name: promote
description: "Take ONE pattern that is already proven in this repository and put it where other projects can use it: the shared registry's knowledge lane, through its leads ledger. Use when the operator points at a piece of code or a habit and says it should be reusable, recorded, or shared with the other repos. Counts where the pattern holds and where it does not, looks for the case that breaks it, checks what the registry already says, and either files one evidence-backed lead or declines with the reason. It proposes; the registry's own review adopts. To look up what the registry says without filing anything use /consult; to bring this repo up to existing standards use /conform. Invoke with /promote <what to promote> [--file <path[:line]>] [--land]."
category: ai-native
memory: none
version: 2.0.0
argument-hint: "<what to promote> [--file <path[:line]>]... [--land]"
---

# Promote - one proven pattern, out of this repo and into the shared standard

The operator has seen something in this codebase done well and wants other projects to have it. Your
job is to find out whether it deserves to travel, and to file it so that whoever rules on it can do so
without redoing your work. Most local patterns should not travel. **A refusal with its reason is a
full result.**

One run promotes one pattern, unless the operator names several. With no argument, propose the best
pattern this session finished and wait for a yes.

## 1. Find the registry

`<registry>` is the first that exists of `$AI_REGISTRY_DIR`, `registry.local` in `.ai/manifest.yaml`,
and `../ai-registry`. With none, steps 2 and 4 still run; say in the report that prior art was not
checked and that nothing will collect the lead until this repo is connected.

## 2. Prove it here, then try to break it

Read every `--file` the operator named, or find the canonical site yourself and confirm it with them
before going on. Then collect, with the command behind each count:

- **The failure it prevents.** The commit, bug or test where doing it the other way went wrong. A
  pattern whose failure nobody can name is a style preference.
- **Where it holds and where it does not.** How many places follow it, and how many places in this same
  repo face the same problem and solve it differently. The second number is the one that gets left out.
- **The case that breaks it.** Look for one situation in this repo where following the rule would be
  wrong. What you find becomes the claim's "unless"; when you find none, say where you looked.

Three questions decide whether it goes on. If any answer is no, stop and tell the operator which one:

1. Can you name the problem it solves?
2. Would a session that has read it do something different?
3. Could an unrelated project adopt it? If it only makes sense here, it is a code comment or a line in
   the repo's agent instructions.

A rule a machine can check in this repo belongs in its linter or a test. Say so instead of filing it.

**Confidence** is `high` when the failure was measured or reproduced and the pattern holds in two or
more independent places, `medium` with one of the two, `low` with neither.

## 3. Ask what the registry already says

Query twice, once with the decision and once with the failure, in plain words. The two find different
documents:

```sh
node <registry>/scripts/registry-query.mjs "<the decision this pattern settles>" --top 5
node <registry>/scripts/registry-query.mjs "<the failure it prevents>" --top 5
node <registry>/scripts/registry-query.mjs --read <path of the closest hit>
```

Then search `<registry>/librarian/inbox.md` and the nearest subject's note under
`<registry>/librarian/subjects/<bundle>/` for the same claim, waiting or already declined. A declined
claim goes to the operator before it is filed again, and needs new evidence.

| What you found | What to file |
|---|---|
| The same rule | Nothing. Report its path. Exception: this repo runs it on a stack that has no application, or measured something the document lacks -> `application`. |
| A rule this code contradicts, for a good reason | The most valuable result: a `technique` lead that names the existing technique and the case that breaks it. |
| A rule this one extends | A `technique` lead that states only the difference. |
| Nothing | A `technique` lead under the nearest subject. `subject` only when no subject owns the decision and the pattern holds several rules. |

The ledger carries these three kinds only, and silently turns any other value into `technique`. A habit
with starter files (`practices/`), a procedure an agent runs (`skills/`) and a kind of work done well
(`recipes/`) are not leads: describe the proposal in the response, naming the lane and its spec from
`<registry>/registry.yaml`.

## 4. File the lead

Append one line to `.ai/registry-leads.jsonl` in the main checkout, in the shape given under **Send back
what a LANDED fix taught** below. Here the pattern's use in this code stands in for "code you changed".

- `claim`: one sentence, *when X, do Y, because Z*, with the "unless" from step 2 when there is one.
- `because`: the failure and the counts (follows / differs), dated.
- `from`: `promote@<this version>`.
- The inbox is public. No absolute or home path, no email address, no secret, no private name. File and
  line references stay in your report.

Then prove it will arrive:

```sh
node <registry>/scripts/leads-collect.mjs --dry-run | grep -F "<first words of the claim>"
```

No match means it will be dropped. The usual reasons: the line is not valid JSON, the bundle is not a
slug, the claim is under 12 characters, a path or an address got it withheld, the same claim is already
in the inbox, or this repo is not in the registry's `projects.json`. Fix the line, or report the reason.
Exit 2 means this machine has no fleet file to read: say that delivery was not checked.
Never run the collector without `--dry-run`: writing the inbox is the registry maintainer's step.

## 5. `--land`: write it into the registry yourself

Only when the operator put the registry checkout in scope for this run. Read `<registry>/CONTRIBUTING.md`
and the lane's `spec` first, work on a branch or worktree of the registry (other sessions edit that
checkout), and edit source documents only:

- A technique names no product, path or stack. This repo's version of it goes in
  `applications/<stack>--<technique>.md`, with `verified_on` set to the day you resolved its citations.
- Find the subject's folder with `registry-query.mjs --subject <slug>`; never build the path from a slug.
- `node scripts/gate.mjs --lane knowledge --write` regenerates the indexes, then
  `node scripts/gate.mjs --lane knowledge` must pass.

Stop at the pull request. Merging is the registry owner's decision to adopt.

## Report

- **Verdict**: filed, already covered (with the path), or declined (with the question that failed).
- The claim, its confidence, and the evidence as a `file:line` table with both counts.
- What the registry said, and what happens next: the maintainer collects the ledger, and review decides
  whether it becomes a technique, an application or nothing. **Never say it is in the registry.**

## Hard rules

- Without `--land` this run writes the lead line and the logs named below, and nothing else.
- Never commit, stage or stash in this repo. The ledger line goes out with its next commit.
- Every claim comes from code you read in this repo, never from general advice.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"promote@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill promote --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"promote","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
