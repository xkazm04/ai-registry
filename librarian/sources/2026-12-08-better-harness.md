---
source: "github:QoderAI/better-harness @ c6240a80"
kind: skill-kit
url: https://github.com/QoderAI/better-harness
title: "better-harness"
author: "QoderAI"
words: 2456
words_in_tree: 511898
waves: 1
fetches: 4
extracted: 8
accepted: 1
declined: 0
leads: 3
already_covered: 4
untriaged: 5
currency: 0
dispatched: 0
applied: 1
shipped: 0
run_id: shift-skill-effect-measured
siblings: 1
rescan_when: "the repository publishes a comparison run made after its prompt-leak correction, or a with/without result for its own skill; or 8 weeks elapse (2027-02-02)"
---

# better-harness, mined under /shift, 2026-12-08

Plan `plan-awesome-20261208`, cluster `skill-effect-measured`, with [[2026-12-08-skillopt]] and
[[2026-12-08-caliper]]. MIT. About 14,300 of 511,898 in-tree markdown words read, plus the comparison and
cleanup code. Nothing from the clone was run. `fetches`: three by the miner, one by the lander. The 5 untriaged
items are apart from the 8 extracted rows.

**Boundary finding.** The kit is careful about what its evidence can claim, and its own effect is not measured
in anything read. The useful row came from its correction log: a comparison whose shared prompt contained the
treatment, repaired into one whose grader asks for what only the treatment says.

## Design record

- decision: derive the moved variable from lane configuration; an author may not declare it
  forces: an author can call a confounded comparison controlled
  buys: no verdict when two variables moved
  rejects: author-declared axes
  where: `packages/harness/src/experiment/axis.ts:4 "Attribution is a property of the configuration, not a claim an author makes."`
  stage: before scoring
  corpus: agent-benchmark-design, `comparable-cell-construction`
- decision: a recorded session is context unless its full identity matches
  forces: a past session answered its own prompt in its own context
  buys: history cannot stand in for a control arm
  rejects: using the observed run as the baseline by default
  where: `packages/harness/src/experiment/axis.ts:106 "The usual case. A historical session answered its own prompt inside its own"`
  stage: arm admission
  corpus: agent-benchmark-design, implied and not named
- decision: cleanup needs a complete census, and disables before it deletes
  forces: one workspace cannot show that a user-wide asset is unused
  buys: non-use is not inferred from a partial window
  rejects: treating configured and unobserved as unused
  where: `scripts/coding-agent-practices/checkup/scan.mjs:358 "covered-window-no-use-observed"`
  stage: retention
  corpus: agent-instruction-files, `sibling-floor-ownership`

Routing count: no NONE entries, so no forge handoff.

## Triage

Accept bar +3 (/intake Phase 5). Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | A with/without score shows benefit only on checks the task itself requires | 3/0/2 | **accepted**: technique `checks-the-task-requires` |
| 2 | Verify that the treatment's text reached the model, not only that it was recorded as delivered | 2/0/1 | lead |
| 3 | Derive the moved variable from the two configurations | - | covered: `comparable-cell-construction` |
| 4 | A net win over a few pairs is not evidence | - | covered: `agent-benchmark-design`; the source is a counterexample |
| 5 | An infrastructure failure is not a task failure | - | covered: `outcome-conditioned-cost` |
| 6 | Use, selection and benefit are different claims | - | covered: `treatment-election-rate` |
| 7 | "Not used" supports removal only after a complete census | 1/0/1 | lead |
| 8 | A recorded session is not a baseline | 1/0/1 | lead |

Rows 3 to 6 are the miner's catches; the lander re-read their sources only in part and changed none.

**Row 1.** New technique outside `librarian-scan`'s top 15 (2), +1 convergence. The miner had read SkillsBench
(arXiv 2602.12670) through a summariser, so the lander opened its full text. Section 3: "if a Skill can encode
task-specific answers, the measurement collapses into instruction-following". Its appendix asks for instructions
solvable "without access to the paired Skills", and it calls its strongest self-written skill leakage. That is a
second voice for the rule, reached by screening the skill where this source moved the prompt. It does not label
single checks; that step is ours.

**Technique, or a condition on `unaided-baseline-screening`?** A technique. The screen's unit is a scenario and its
output is admission. This one's unit is a check, it applies after the screen, and its output is which of two claims
the difference supports. The screen's sentences all stay true; it gained one that links across.

**Changed from the draft.** Cut "every check was mandatory" and softened "could not avoid", because no run was
published after the correction. Added the section on labels, from our own seam.

**Row 4, recomputed.** The accept rule takes a candidate that wins more pairs than it loses. With identical arms
that clause fires 26.9% to 37.7% of the time at 5 pairs and 39.3% to 43.7% at 20, for pass rates of 10% to 90%.
It assumes independent trials and ignores the score and cost clauses.

## Proof (Phase 7.5)

Seam: this registry's `scripts/experiments/library-vs-cold.mjs`. Mode code, verdict **unmeasurable**.

- **Labelling rule, written before the run note was opened.** `task`: the task text asks for the decision, and an
  answer without it fails something the task states. `treatment`: a good answer could lack it. Several decisions in
  one rule are `task` only if all are. A stated reason is not a decision. Doubt goes to `treatment`.
- **Not blind.** The script's header listed the seven missed rules, and the labeller had read it.
- **Before:** one total, 14/21 to 21/21. **After:** 12/13 to 13/13 on `task` rules, 2/8 to 8/8 on `treatment`
  rules. The parts sum to the recorded totals. Under a looser rule (the task raises the question at all) it is 14/19
  to 19/19 and 0/2 to 2/2. So 1 to 5 of the 7 points are benefit.
- **Instrument that would decide it:** a reader with the three task texts and neither the documents nor the results.
- **Faults fixed in the same change,** shown by running both versions on one fake fleet with no model calls. A retry
  could put the two arms on different models, an empty answer was graded, and a missing grade was summed as -1.
  On identical failures the old script printed 21/21 against 13/21. The new one reports one usable task, level, and
  2 unusable.
- **Claims corrected.** A search of the repository finds the result in two places, the script's header and the run
  note `librarian/runs/2026-08-23-4.md`. Both now say what the split supports. The raw answers are not in the
  repository, so the recorded grades could not be checked again.

## Leads

- **Row 2.** Return: a second source, or a fleet runner that records a skill as loaded without reading the prompt sent.
- **Row 7.** Return: the next catalog audit that proposes a removal.
- **Row 8.** Return: a fleet comparison that uses a past session as an arm.

## Untriaged

Not declined. None was mapped for prior art.

| Item | Where | Missing |
| --- | --- | --- |
| Evidence level caps a skill's score: static only, at most 59; no baseline, at most 74 | `references/agent-customize/skill-review.md` | the numbers have no stated source |
| An intervention names two candidate causes, a guardrail and a revert condition before it has a result | `scripts/harness-analysis/intervention-ledger.mjs` | no real entries found; sample size not recorded |
| Commit windows of 30, 90 and 180 days collapsed to one sample under a commit cap | `docs/specs/2026-10-24-harness-analysis-defects.md` | outside the cluster |
| Counting lifecycle records as calls gave 13 tool entries for 4 requests | `docs/specs/2026-09-08-session-compare-evidence-fidelity.md` | a telemetry subject, not opened |
| SkillsBench itself: curated skills +16.6 points over 87 tasks | arXiv 2602.12670 | its own intake. Read first: it rejects tasks "with no measurable separation between conditions", which can select for the effect it reports |
