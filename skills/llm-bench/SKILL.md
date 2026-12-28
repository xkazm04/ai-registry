---
name: llm-bench
description: "Compare models head-to-head on ONE real LLM call site of a project and return a rating table a person can act on. Runs the identical prompt across one arm per model (hosted open-weight endpoints, any OpenAI-compatible endpoint, the local Claude Code CLI), several times each, judges the outputs on grounding, calibration, actionability and stated assumptions, and reports speed and cost as context. Its point is fairness: the budget, timeout and context traps that silently starve or favour an arm, and a harness failure reported as blocked, never as a low score. Needs the call site registered as a use case in tracklight, and spends money, so it prints an estimate and waits for a yes. Invoke with /llm-bench [setup|run|judge|report] [project]."
category: ai-native
memory: project
version: 0.3.0
tags: llm, model-comparison, benchmark, use-cases, tracklight, nebius, judge
argument-hint: "[setup|run|judge|report] [project]"
---

# llm-bench - which model is most useful *here*

A leaderboard says which model is best at somebody else's task. This runs **one call site of one real
project** across several models and asks which is worth running there, with that prompt, judged on
that project's own bar. It is a deliberate, paid, occasional pass. It is not a CI gate, a regression
suite, or a general model review.

**First check whether you need it.** If the project's LLM platform already has a benchmark runner with
a frozen, graded dataset, use that: many cases beat one prompt. This skill is for a call site with no
such dataset yet, or for an arm that runner cannot reach.

The unit is a **registered use case**: a row in the tracklight registry that names a place the project
calls an LLM. Without it the benchmark measures a prompt somebody invented for the benchmark.

Modes stop where they are named: `setup` = phases 1-2, `run` = phase 3, `judge` = phase 4, `report` =
phase 5. No mode runs all five. Every phase reads and writes one run folder, default
`.ai/llm-bench/<use-case-key>-<date>/`; confirm git ignores it, because it holds real prompts.

## The five fairness traps

A benchmark's failure mode is not a wrong score, it is a **quiet handicap**: one arm gets less budget,
less time or more context, and the table looks decisive while it measures the harness. Trap 4 subsumes
the others' symptoms, so apply it first when an arm fails.

**1. The completion budget starves reasoning models.** Thinking comes out of the same budget as the
answer. At a 4,096-token default one model returned 1 of 9 requested items and looked incompetent; at
16,000 it returned all 9.
-> Set the budget high enough that **no arm** hits it: start at 16,000 and double until no arm ends on
`length`, or the provider's own maximum is reached. Record the number. An arm that ends on
`finish_reason: "length"` is void, not a low score.

**2. The client timeout is a second budget.** Raising the tokens turns "empty answer" into "timed out".
-> Raise the timeout with the budget (900 s has been enough) and treat a timeout as void.

**3. A CLI arm is an agent, not an API.** `claude -p` runs with tools in the current directory and with
the user's own memory, skills and hooks. Run inside the repository under discussion, it reads that
repository and answers a better-informed question than the other arms were asked.
-> Run it from an empty directory with `--safe-mode --tools ""`, then search its output for strings
specific to the repo that were not in the prompt. The JSON result holds only the final answer, so look
for tool calls in the session transcript. Any hit means contaminated: discard and re-run.

**4. `finish_reason` explains failures that look like three different ones.** Empty, truncated and
malformed content are usually one cause, the completion cap, and the adapter's error message is the
last place that says so ("Empty response from the provider", "returned JSON that is not an object").
-> **Read `finish_reason` and `usage.completion_tokens` before forming any theory.** If the reason is
`length`, or the tokens equal the cap, stop: the arm was starved and no other explanation is needed.
Never feed a reasoning or scratchpad field to the judge in place of an answer.

**5. The provider's request window is a third budget, and you do not control it.** A verbose model can
fail because the provider closes the connection.
-> **Time the failure.** A transport error at a repeatable elapsed time is a server-side window. Record
it as a capability limit at this prompt size, not as a quality score and not as a flake to retry.

**An arm that fails for a harness reason is reported as `blocked`, never as a low score.**

## Phase 1 - pick the use case

Read the connection values where they live, in the same call that uses them:

```sh
set -a; . ./.env; set +a
curl -sf "$LIGHTTRACK_URL/v1/projects/$LIGHTTRACK_PROJECT/use-cases/coverage" -H "Authorization: Bearer $LIGHTTRACK_KEY"
```

`coverage` compares what the project **declared** with what its events **did**. Benchmark, in this order:

1. a `declared` row with real traffic: the choice is live and costing money;
2. a `shadow` row (observed, never declared) with meaningful volume;
3. a `declared` row with `undeclared_models`: something runs that nobody chose.

If the call site is not registered, register it first
(`POST /v1/projects/<id>/use-cases` with `key`, `name`, `kind`, `component`, `expected_models`), or the
result cannot be re-measured against the same definition. If the registry is unreachable, stop and say so.

## Phase 2 - build the arms, then ask

An arm is `(label, provider, model)`. The model in production today is always one of them: it is the
baseline. The **prompt is identical** across arms, not merely equivalent, and comes from the project's
own call site with a real input.

Where the project has a provider abstraction, run through it: that measures the integration the operator
deploys. Otherwise call the endpoints directly. When an arm fails through the abstraction, call it
directly as well; a disagreement between the two is a finding.

Note every ambiguity in the prompt. If it asks for scores on dimensions it never defines, each model
invents its own mapping, and those numbers cannot be compared across arms.

**Stop for a yes.** Print arms x repeats, the estimated cost per arm and the total, and wait for the
operator. Default 3 repeats per arm.

## Phase 3 - run

Report every call to tracklight under the use case's `key`, so cost and latency land beside the real
traffic. Save per call: wall clock, **`finish_reason`**, completion tokens, reasoning tokens where given,
cost, and the raw output. Give reasoning overhead its own column; a model that spends five times its
answer on thinking may not be affordable at volume, and no quality score shows it.

If two arms return the same text, check that both really ran on different models before comparing them.

## Phase 4 - judge

Judge against the use case's own job, not general good writing. Each axis 1-10:

| axis | the question |
| --- | --- |
| **grounding** | Does every claim trace to the supplied evidence? Inventing a finding is the worst failure; so is marking something down for evidence that was never supplied. |
| **calibration** | Are the numbers defensible and *differentiated*? An arm that scores everything 80 has said nothing. |
| **actionability** | Could an operator do it on Monday? "Establish governance rhythms" is not work; "add a dependency audit to CI" is. |
| **assumption legibility** | When the prompt was ambiguous, did the arm say so, or quietly guess? |

- The judge never sees which provider or model produced an output, and the order is shuffled. If the
  judge is also one of the arms, or from the same family, say so beside the table.
- **Plant one bad answer** in the set: a copy of an output with an invented claim added. If the judge
  does not mark it down on grounding, the judging is void.
- Report each arm's spread across its repeats. A gap between two arms that is no larger than either
  arm's own spread is a tie.
- Speed and cost are reported, never scored. That trade is the operator's.

## Phase 5 - report

A table with one row per arm: the four axes with their spread, the total, latency, cost, and `blocked`
with its reason where the harness prevented a fair result. Then two short paragraphs: how the outputs
*differed in kind*, and the recommendation against the baseline with its trade-off stated. Say plainly
when the answer is "keep what you have". Link the raw outputs.

State the settings it ran under: token budget, timeout, repeats, and whether CLI arms ran isolated.
Without them the table cannot be reproduced and should not be trusted. It is one prompt on one day.

## Project overlay

Per-project specifics live in the consuming repo at **`.claude/llm-bench.local.md`**, and the skill runs
without one. It may pin: the default `use_case` key; the arm roster (label -> provider + model); the
module that builds the prompt; the token budget and timeout the project's own calls use; the tracklight
project id; the run folder. With no overlay, phase 1 reads the registry and asks, the roster is whatever
provider credentials exist in the environment, and the budget and timeout start at the values above.

## Never

- Never compare arms that saw different prompts, budgets, timeouts, or working directories.
- Never let a per-dimension number cross arms when the prompt did not define the dimensions.
- Never benchmark a use case that is not registered.
- Never treat one run as a verdict.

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
node <registry>/scripts/log-run.mjs --skill llm-bench --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"llm-bench","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
