---
source: "github:Continuum-AI-Corp/OrcaReplay @ a9178ca2"
kind: vendor-repository
url: https://github.com/Continuum-AI-Corp/OrcaReplay
title: "OrcaReplay"
author: "Continuum AI Corp"
words: 32202
fetches: 4
extracted: 16
accepted: 1
declined: 0
leads: 4
already_covered: 4
untriaged: 6
currency: 0
dispatched: 0
applied: 0
shipped: 0
run_id: shift-replayable-agent-runs
siblings: 1
rescan_when: "the fidelity corpus holds a recording from a real coding agent, or forks serve tool results; or 8 weeks elapse (2027-02-02)"
---

# OrcaReplay, mined under /shift, 2026-12-08

Plan `plan-awesome-20261208`, cluster `replayable-agent-runs`, with [[2026-12-08-shepherd]]. Apache-2.0, trace format
CC BY 4.0. It records an agent through a proxy in front of the model, replays the run, and forks it onto another
model. Nothing from the clone was run. `words` counts the English documents; not all were read. The matcher was read
whole, the replay command and the proxy in part.

**Boundary finding.** The yield was in comments that record a failure, and where the project's own rule stops. Its
guide calls the part of a fork before the checkpoint "identical by construction". That holds for the model's answers, not
for files and tool results.

## Triage

Bar +3. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 2 | A fork's agent, files and tool results name one step | 3/0/2 | **landed**, merged with Shepherd's row 1: `a-fork-names-one-step` |
| 3 | A fork comparison shows divergence before the fork point | - | folded into row 2 |
| 1 | A tolerant matcher can serve another request's answer, and the recording is its own test set | 2/0/2 | lead, held at +2 |
| 4 | A replay refuses with a status clients do not retry | 1/0/1 | lead |
| 5 | Deterministic calls are looked up by key and counted apart | 1/0/1 | lead |
| 6 | An unrepeatable payload is set aside only below the exact rung | 1/2/1 | lead |
| 7 | Redaction spares values the protocol sends back | - | covered: `recorded-interaction-fixtures` |
| 8 | Redact both sides and compare the kind of secret | - | covered, mostly: `correlation-preserving-redaction` |
| 9 | Replay may leave the recording unnoticed | - | covered: `recorded-interaction-fixtures` |
| 10 | An answer from a recording is marked | - | covered: `substituted-result-attribution` |

The lander re-read `recorded-interaction-fixtures`, which covers rows 7 and 9. Rows 8 and 10 are the miner's catches.

### Row 2: why two projects count as two voices

- **Independent.** This is a company's recorder in TypeScript. Shepherd is a university research system in Python. No
  shared author was found, and neither tree mentions the other; nor does the paper.
- **One statement.** Each project says it in its own words: here "a fork from the wrong state is the failure this machinery
  exists to prevent", there "The agent and its environment are forked atomically." Each has one path that breaks it, in
  opposite directions: here the files are ahead of the agent, there the agent is ahead of the files.
- **Points.** New technique outside the `librarian-scan` top 15 (2), convergence (+1). Both paths opened by the lander (0).
- **Read, not run.** Neither failure was reproduced. A toy model of the three tool kinds was rerun: from the files of step 2, with
  the agent started over, an append gives `abab` for `ab`, a text replacement errors twice, and an overwrite shows nothing.
- **Vendor documents**, wording confirmed on the pages on 2026-12-08. LangGraph, time travel: "Nodes before the checkpoint are
  not re-executed (results are already saved)." Temporal, workflow definition: "An Activity that already completed doesn't run
  again during replay. The Workflow gets the result recorded in Event History." Each is one consistent row of the
  technique's table; neither states the rule, so neither was counted as a voice.
- **Prior art.** `time-travel-replay` is about watching a finished run, and sends "fork from step N" away as a new run. The four
  older techniques of `execution-state-checkpointing` do not mention a conversation position. `checkpoint-mode-custody` forks
  conversation state only.

### Row 1: held, and what is missing

Half of it is already here. `similarity-keyed-admission` says a resemblance key can return an answer to another
request, and asks for a labelled negative set. `mismatch-vetoes-the-merge` has the shared-template cause. What is new is that a
recording already holds that negative set: no recorded request may match another's entry. Only this source speaks to
that, through one fixture test. Our own model is evidence, not a second voice. So +2, and nothing was written in `test-harness`.

- **The source's figure**, 24 of 30 requests given another document's answer with exit 0, has no raw data.
- **Our model, rerun by the lander:** 30 paragraphs of this registry behind one instruction, tolerance 15% of the request,
  arrival shuffled in windows of 10. One seed.

| Instruction | Sibling pairs admitted | Wrong, first match | Wrong, nearest | Own entry removed, sibling served |
| --- | --- | --- | --- | --- |
| 1,000 characters | 0 of 870 | 0 of 30 | 0 | 0 of 30 |
| 3,000 | 668 | 24 | 0 | 27 |
| 6,000 and 12,000 | 870 | 28 | 0 | 30 |

  The miner reported 12 wrong and 244 pairs at 3,000. The script draws its paragraphs from whatever files it is
  given, so the middle row depends on the sample. The two ends did not change. The model leaves out the source's
  separate check on the last message, so it shows the mechanism and not this tool's rate.
- **Two gaps, read in code.** A request with no recording of its own can still get a sibling inside the tolerance. The tool-server
  mock falls back to the method name, which all tool calls share, and reports nothing:
  `packages/mcp-shim/src/mock.ts:165 "exact ?? byMethod.get(method) ?? []"`.
- **No seam.** No wired project was found that serves recorded answers by tolerance.

**Return:** a second replay tool or cache that tests its matcher against its own recording, or a fleet replay
that accepts a request that is not identical. Text ready if it returns: compare every recorded request with every other under
the shipped tolerance, then remove each request's own entry and ask again; both counts should be zero.

## Claims checked

- The fidelity table (3 exact, 0 unmatched) rests on one recording, the project's own quickstart agent.
- "7 of 7 reused" on the first real agent was 2 exact and 5 diverged. No trace is published.
- No run was found behind the four-model comparison table. Treat it as an illustration.
- `docs/architecture.md` says there is no CA mode; SECURITY describes the shipped flag.

These four are the miner's and were not repeated by the lander.

## Design record

- decision: intercept the model call, not the agent
  forces: the agent is often not yours to edit, and every request resends the conversation
  buys: capture with no patch
  rejects: a client wrapper
  where: `docs/architecture.md:10 "This is why OrcaReplay does not patch your agent."`
  stage: capture
  corpus: `recorded-interaction-fixtures`
- decision: exact replay, fork and compare are one proxy with a cursor
  forces: three subsystems would drift
  buys: a fork of a fork needs nothing new
  rejects: separate engines
  where: `docs/architecture.md:87 "one proxy with a **cursor**"`
  stage: replay
  corpus: `a-fork-names-one-step` (this run); the cursor places the answers and not the agent
- decision: approximate, and name the rung that matched
  forces: ids, clocks and paths change on every run
  buys: real agents replay at all
  rejects: equality only
  where: `packages/proxy/src/matching.ts:690 "An exact match somewhere else outranks an approximate one here."`
  stage: matching
  corpus: `recorded-interaction-fixtures`, in part (row 1, held)
- decision: deterministic calls are looked up by key and scored apart
  forces: an embedding is a function of its input and a completion is sampled
  buys: easy calls do not inflate the fidelity number
  rejects: one ladder for all calls
  where: `packages/proxy/src/retrieval.ts:19 "The fidelity numbers stay separate for the same reason."`
  stage: matching
  corpus: `count-carries-predicate`, the reporting half

## Leads

- **Row 1.** Above.
- **Row 4.** Return: a second replay tool that hit client retries, or a fleet replay server.
- **Row 5.** Return: a fleet pipeline that replays both completions and embeddings.
- **Row 6.** Return: raw request pairs from a browser agent.

## Untriaged

Not declined. None had its prior art read.

| Item | Where | Missing |
| --- | --- | --- |
| Fold a volatile token only when it is the whole value of a labelled line | `packages/proxy/src/matching.ts` | a second voice; near `prove-a-fold-on-what-it-must-keep` |
| Exempt a payload from secret scanning only if every byte is accounted for | `packages/core/src/redaction.ts` | prior art in secret scanning |
| Recorded causal edges are stored, inferred ones derived on read | `docs/proposals/action-graph-and-reasoning.md` | compare with `timeline-derivation` |
| A replay writes its own run and stores only what it discovered | `packages/cli/src/commands/replay.ts` | prior art |
| A replay over a working tree restores it on every exit path | `packages/cli/src/commands/replay.ts` | only part of the code read |
| A scrubber that cannot rewrite a store searches it and withholds the all-clear | `SECURITY.md` | likely `inspection-coverage-is-a-verdict`, not opened |
