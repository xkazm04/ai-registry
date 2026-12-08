---
source: "github:ashishpatel26/500-AI-Agents-Projects @ e48f78cc"
kind: reference-index
url: https://github.com/ashishpatel26/500-AI-Agents-Projects
title: "500-AI-Agents-Projects"
author: "ashishpatel26 (curator)"
words: 2838
refs_found: 266
refs_distinct: 149
refs_ranked: 31
refs_read: 4
refs_untriaged: 27
waves: 1
fetches: 4
extracted: 22
accepted: 2
declined: 0
leads: 4
already_covered: 6
untriaged: 10
currency: 0
dispatched: 0
applied: 3
shipped: 1
run_id: shift-agent-projects-index
siblings: 0
rescan_when: "Decepticon's design and benchmark documents can be read under a larger size cap, or the index adds a repository that publishes raw evaluation cells; or 8 weeks elapse (2027-02-02)"
---

# 500-AI-Agents-Projects, mined under /shift, 2026-12-08

Plan `plan-repos-20261208`, cluster `agent-projects-index`. 112 catalogue links lead to 31 repositories and
one docs site, and 85 of the links are four frameworks' examples. 35 links are dead: every agno and langgraph
path. The weekly link check excludes exactly those two path prefixes. "500" is only the title.

**Boundary finding.** Popularity and place in the list predicted nothing. Both accepted rows came from
repositories that publish their own failures: one keeps raw benchmark cells that can be analysed again, the
other wrote down why a log had to be split.

Read in part: SethGammon/Citadel `3c317a0` (MIT), tam159/next-role `f54b347` (MIT at the root, the server
directory's provenance is unclear, no code copied), OWASP/www-project-agent-memory-guard `ffa908f`
(Apache-2.0), microsoft/OptiGuide `c0f3a86` (MIT). Opened, not swept: AleksNeStu/ai-real-estate-assistant
`80687a2` (MIT). Nothing from a clone was run. `fetches` counts web pages: two by the miner, two by the
lander, the same two papers' abstract pages.

## Triage

Accept bar +3 (/intake Phase 5). /shift's `authority.md` still says +2; /intake wins. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | A routing policy is scored on the calls it diverted; calls both arms sent to the same model are not a saving | 4/0/2 | **accepted**: technique `score-a-router-on-the-calls-it-diverts` |
| 2 | One ceiling for all event kinds lets text deltas push out the events that carry the outcome | 3/0/1 | **accepted as an append** to `agent-ui-event-stream` |
| 3 | A verifier that fails on unrelated lint measures nothing (Citadel) | - | covered: `null-and-reference-controls` |
| 4 | A cell that failed setup is unknown, not failed (Citadel, 36 of 120 cells) | - | covered: `outcome-conditioned-cost` |
| 5 | Public benchmark answers are often wrong (OptiGuide) | - | covered: `null-and-reference-controls` |
| 6 | A scanner's depth cap or crash must not read as clean (memory-guard) | - | covered: `inspection-coverage-is-a-verdict` |
| 7 | Summariser and subagent calls must reach the spend meter (next-role) | - | covered: `housekeeping-calls-obey-the-ceiling` |
| 8 | A green link check that excludes the broken links (the index) | - | covered: `gate-liveness`, matching passages read |
| 9 | A finding is masked by the detector that reported it; with no masker, quarantine (memory-guard) | 1/0/1 | lead |
| 10 | Turn a capability off at the backend and drop its parameters from tool schemas (next-role) | - | lead |
| 11 | One client library reports cache writes only in per-lifetime fields, so first calls bill about 20% low (next-role) | - | lead, currency |
| 12 | The same sentence is suspicious in memory only when a tool wrote it (memory-guard) | - | lead |

Rows 3 to 8 are the miner's catches; the lander re-read their sources only in part and changed none.

**Row 1.** New technique in a `librarian-scan` top-15 subject (3), +1 because Citadel's author and a fleet
project's author each separated changed from unchanged calls without seeing the other. Prior art checked by
three queries and a text search across all bundles: nothing scores a policy that mixes targets.
`treatment-election-rate` is the nearest and covers a candidate that chooses for itself.

**Row 2.** The miner proposed replacing the bullet. That is a rewrite (+2 risk) and scores +1, so it did not
pass. The landed form leaves every sentence standing and adds one bullet: boundary case (1), convergence (+1:
next-role split its log by class, and `eviction-priority-classes` in another category already held the ladder),
and it refutes (+1) the application that recorded a one-ceiling buffer as the model for this rule. The ladder
is linked, not restated.

### What the lander changed in the row 1 draft

Recomputed from the published cells with a separate script that classifies by requested model. All six
studies match the miner's split and their parts sum to the headline. Four things in the draft were wrong or
too strong:

- **Break-even.** `h - r` assumes a retry costs what the first strong call would have. In one study it cost
  2.44 times as much, and the formula gave -21% against -63% measured. The technique now carries that term and
  takes `h` as a share of cost; by call count one study read +14.7% against +7.1% measured.
- **The null.** The draft called the same-route group "the noise of the comparison". It holds the harder
  cases, so it is not the diverted calls' noise, and it is zero only when the arms share no state.
- **A false loss the split cannot see.** The prospective pilot's -53.9% is one stalled pair worth 63.6 points;
  without it the router saved 10.8%. The stall is in an escalated pair, so the same-route group stays quiet.
  The technique now also asks for the headline without its largest pair.
- **Held is selected.** Held and escalated are known only after the cheap attempt, so neither is an effect
  alone. The draft did not say so.

Also cut: a link into another bundle, and the claim about how the papers treat untriggered units beyond what
their abstract pages support. Only those pages were read.

## Proof (Phase 7.5)

| Landing | Where | Mode | Verdict | What was read |
| --- | --- | --- | --- | --- |
| Row 1 | Citadel's published cells, six studies, 120 pairs | experiment | better | A reads the headline, B the split, on the same cells. Target: headlines whose sign comes from calls the router did not change, 1 of 6 found by B and 0 by A. Floor: the parts sum to the headline in 6 of 6. B missed the stalled pair in another study, which changed the technique |
| Row 1 | personas, its recorded model-mix runs 6 and 8 | experiment | unmeasurable | Recorded costs only, one run an arm: $3.18 to $2.20, a 31% headline. $0.77 (24 points) sits on the two changed roles and $0.21 (7 points) on the unchanged ones. The decision does not move, because the cheaper release role lost the team's work. Instrument: the outcome event in the builder spec below |
| Row 2 | athena-muse, the remote turn's buffer | code | better | Fix `ddb9455`, pushed by a builder seat. At 1,998 deltas and above the finish was lost, and from 2,500 the card too; after, both are kept with the whole text at 1,500 / 1,998 / 2,500 / 6,000. Floor: the repository's Python suite is green on the pushed commit (1,169 passed) after one failure in an unrelated file that also failed once in six runs at the base. Re-run by the lander at both commits |

Row 1 is not applied to a live seam: the first row reads a source's data and the second reads a record. The
target was named after the miner had seen the split. For row 2 the streams are synthetic, and how often a
real reply passes 2,000 deltas is not known.

## Builder spec: one outcome per routed call, in personas

Not done here. Seam: `with_escalation` in the engine crate's `cli_process` module.

- **Gap.** The helper logs under `model_routing` only when it escalates, so there is no denominator. The
  Haiku calibration document says the escalation rate is measurable from real runs. Of 11 production call
  sites, 10 use a class that can escalate and 2 of those book a tagged spend row.
- **Smallest change.** Emit exactly one `model_routing` event per call of the helper, on every return path:
  class, first model, escalation model if used, and an outcome from a closed set: `held`,
  `escalated_accepted`, `rejected` (no escalation left), `rejected_twice`, `fatal_first`, `fatal_escalated`.
  Compute it once around the existing match. Keep the current warning, which carries the reason. No call site
  changes, no new table, and no prompt or output text in the event.
- **Before and after.** Escalatable call sites whose held and escalated counts are both recorded by the
  helper: 0 of 10 before, 10 of 10 after. Prove it with a test that captures events and drives all six
  outcomes, asserting one event each; today none of the six records its outcome, and three log nothing. Floor: the two existing
  escalation tests stay green and no model call is added.
- **Then.** After a week, read the hold rate per class from the logs. Check first that the log level and
  retention keep the event in a release build; if not, the event needs a stored row and the change is larger.
- **What it will not show.** The bench puts the cheap model about 94-95% below the strong one per call, so
  cost is safe at most hold rates. The value is in latency, and in classes whose parser accepts wrong answers.
- **Caution.** That checkout carries other sessions' uncommitted work; use a worktree from the remote tip.

## Leads

- **Row 9.** Return: a second redactor with per-detector masking, or a fleet redactor with custom detectors.
- **Row 10.** Return: a second source, or a fleet tool surface with a capability switched off in one layer.
- **Row 11.** Return: the next `/deepen` of `llm-call-telemetry-model`, against the library's current release.
- **Row 12.** Return: an arm that measures false positives by writer, or a second source.

## Untriaged

Not declined. Each lacks a prior-art read, a second voice, or both.

| Item | Where | Missing |
| --- | --- | --- |
| Replay compared stderr byte for byte and broke on a random workspace path | Citadel, representative-operation-pilot abort note | `rebase-the-varied-input` not opened |
| Durable intent before each paid cell; stop on an ambiguous one | Citadel, operation recovery | owner not opened, likely covered |
| Repository-configured hook commands need machine-local approval the agent cannot grant | Citadel changelog 1.4.5 | `ci-execution-trust` not opened |
| File-scope claims must normalise case and separators | Citadel changelog 1.4.4 | prior art not mapped |
| A judge that acts scored 1.0 against 0.625 for prose only, on 8 cases | Citadel, experiments | too small; its own preregistered test failed |
| A leased merge steward: 0 interventions against 421 | Citadel, experiments | merge-queue prior art not mapped |
| A policy loader ignored per-agent fields, so every agent was allowed | memory-guard changelog 0.4.0 | `must-ignore-unknown` not opened |
| One critical breach caps a benchmark grade | memory-guard, memory-systems benchmark | prior art not mapped |
| A reward function scores "no answer" as correct when the truth is also missing | OptiGuide, reward utilities | whether its empty answers reach that branch |
| A safety check passes any reply that lacks the word DANGER | OptiGuide, what-if | owner not opened, likely covered by fail-direction rules |

## Ranked tail

Unread sources, not claims, so they stay here: the harvest queue holds candidates with a claim and a home.
Tree facts are the miner's, from the GitHub API on 2026-12-08.

| Rank | Reference | Why | Evidence |
| --- | --- | --- | --- |
| 1 | BitterSecurity/Decepticon | Best unread engineering record in the list. 322 MB, over the 300 MB cap. An offensive security tool: read only its design and evaluation documents | Apache-2.0; 20 ADRs, 42 design documents, 423 benchmark result files, 603 tests |
| 2 | up2itnow0822/agent-wallet-sdk | Spending policy for agents | MIT, 134 files, 39 tests |
| 3 | microsoft/RecAI | Evaluation of recommender agents | MIT, 410 files, 46 evaluation files |
| 4 | agno-agi/agno | Large evaluation tree; its own source | Apache-2.0, 340 MB, over the cap |
| 5 | langchain-ai/langgraph | Same | MIT, 524 MB, over the cap |
| 6 | AleksNeStu/ai-real-estate-assistant | Its gate against agent-added suppressions | MIT, 2,190 files |
| 7 | microsoft/autogen | Archived; 84 evaluation files | CC-BY-4.0 reported, check the code licence |
| 8 | NirDiamant/GenAI_Agents | Tutorials, 3 tests | licence unclear, 266 MB |
| 9 | sentient-engineering/jobber; ahmadvh/octochains | Small, some tests | 12 and 5 tests |

Skipped, no licence found: Stockagent, driVLMe, MIRAI, MirrorGPT, legalai, cyber-security-llm-agents, Lina,
crewAI-examples. Skipped as small demos: hia, EduGPT, LLM4IAS, LLM_Agri_Bot, ai-travel-agent, LLM-agent-game,
ShoppingGPT, MediSuite, TrustBoost.
