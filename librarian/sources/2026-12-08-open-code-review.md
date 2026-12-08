---
source: "github:alibaba/open-code-review @ c135e05f"
kind: vendor-repository
url: https://github.com/alibaba/open-code-review
title: "Open Code Review"
author: "Alibaba"
words: 1855
waves: 1
fetches: 8
extracted: 18
accepted: 1
declined: 0
leads: 6
already_covered: 5
untriaged: 6
currency: 0
dispatched: 0
applied: 1
shipped: 0
run_id: shift-review-checks-plus-model
siblings: 2
commit: c135e05f5658e5e2c4366d3ff18c10a0fe9399fe
rescan_when: "per-PR benchmark results are published, the comment filter is measured on held-out data, or a benchmark row appears for v1.14 or later; or 8 weeks elapse (2027-02-02)"
---

# Open Code Review, mined under /shift, 2026-12-08

Plan `plan-awesome-20261208`, cluster `review-checks-plus-model`, with [[2026-12-08-sem]]. Apache-2.0. A code
reviewer in which code picks files, rules and line numbers and a model writes the findings. Nothing from the clone
was run. The clone is shallow, so commit messages came from the GitHub API. `words` is the README.

**Boundary finding.** The docs argue for structure. The commit messages record what structure broke: a checking step
that deleted real findings, and a grouping step that raised precision while the review got worse.

**Figures.** Recomputed from the published counts. Against Claude Code on the same five models the tool used 5.4 to 14.7
times fewer tokens and matched 8% to 31% fewer known issues. Against Codex on one model it matched 234 to 74, with 1.2
times fewer tokens, so "structure costs recall" holds for one baseline and not the other. The benchmark is the vendor's, a
judge model does the matching, no per-PR results are published, and the rows describe v1.3.1 and v1.8.7, not this tree.

## Triage

Bar +3. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| C2 | Reasoning field before the verdict, in the order actually generated | 4/1/2 | landed: `reasoning-field-before-the-verdict` |
| C1 | A checker that sees less than the finder may remove only what it can disprove | 2/0/2 | lead, held at +2 |
| C4 | A quote missing from its file may be misfiled; re-file only on one hit | 2/0/1 | lead |
| C3 | Precision can rise because a reviewer says less; compare the dropped comments with the base rate | 1/0/1 | lead, near `false-positive-economics` |
| C7 | Secondary files starve in a grouped review | 2/2/1 | lead |
| C9 | The vendor's benchmark changed its matching mode, and rows carry no mode | - | lead |
| C11 | A plan acts as a ceiling on later rounds | 1/2/1 | lead |
| C6 | Extra rounds with earlier findings in view, and a cap | - | covered: `recall-passes-with-a-declared-cap` |
| C8 | A finding whose file was not reviewed is not resolved | - | covered: `finding-lifecycle` |
| C10 | Preview and run share one selection | - | covered: `dry-run-preview` |
| C12 | Unknown enum values go to a declared default | - | covered: `llm-assisted-scanning` |
| C13 | The model quotes, code computes the line | - | covered: `graded-span-grounding` |

Only C1, C2, C8 and C12 had their owners re-read by the lander; the other rows are the miner's.

### C2: what the miner had wrong, and why it still passes

- **The first half was already in the corpus.** The miner found no technique that states it. One in another bundle does:
  `blind-rubric-scoring-by-another-family` asks for a reason before each score, "a reason written after the number is a
  rationalisation of it". What no document held is that the order can be lost on the way to the model.
- **Reading the serialized request is not enough.** The draft stopped there. Google's structured-output guide says that
  without `propertyOrdering` the model does not strictly follow the order of the schema, and that for most clients properties
  come alphabetically, required first. So the check moved to the raw response, and "make the reasoning field required" is
  a new rule: an optional one is written after a required verdict.
- **Points.** Technique in a `librarian-scan` top-15 subject (3). Convergence (+1) on the new half: this source met the
  sorting in its own client, Google documents it at the provider, and a fleet project pins the order for the same reason.
  Risk 1: the home is contested with `structured-output`. It is here because the order changes what a verdict means.
- **No effect size.** Field order and the removal grounds changed in one commit, scored on the data they were tuned on.

### C1: held, and what is missing

The rule is stated clearly in the prompt: `internal/config/template/prompts/review_filter_task_user.md:48 "You cannot confirm it. Unverifiable is not incorrect."`
The second voice was our own census, which separates "unverifiable" from "cleared". Its judges can open the code, so it does
not speak about a narrower view. Without that point the row is +2. The evidence is also thin. The author reports 22
removals, 8 of them real defects, and 0 after the fix. Two changes were made together, and the new grounds were derived
from the same cases. The "36% precision" beside it does not fit: 14 correct removals of 22 would be 64%.

Text ready if it returns: compare the two views first; a removal carries the disproving line, which code looks up; an error
removes nothing; removed findings are stored with their ground and graded by reading them.

**Return:** a second reviewer whose checker sees less than its finder and that counts real findings lost, or the author's
hold-out.

**Census seam, held with it.** In the daybreak census an upheld accusation needs a quote that code checks, and a clearing
verdict needs nothing. It cannot be measured on recorded data: the 1.5.2 figures (86.9% accuracy, 74 of 81 accusations right)
are summaries, the judge outputs are not on this machine, and the old outputs lack the new field anyway. Spec for a later
run: a `clears` field with one exact line of code or one sentence of the standard, looked up by the two existing checks;
without it the part becomes `unverified`. Measure on three pooled golden runs: true accusations cleared, with both golden bars
and the size of the `unverified` pile as the floor. Expect little: the 1.4.1 audit found 0 of 10 `not-governed` rows wrong.

## Proof (Phase 7.5)

| Landing | Where | Mode | Verdict | What was read |
| --- | --- | --- | --- | --- |
| C2 | gravitone, the schemas its text engine sends to Google | experiment | unmeasurable | Static, no model call. The ideas schema says its field order is the stage order: proposition and truth first, the long list before the expanded ideas. The engine sends no ordering field. Under the documented default the ideas come before the long list, the proposition and the truth, and each idea's five gates before its title and hook. In 9 schemas, 15 of 22 objects with two or more keys would change order |

The default is documented for Google's cloud platform, and this engine calls the developer API, so it may not apply
there. Instrument: the raw text of one native reply, before parsing.

## Builder spec: pin the field order in gravitone's Google text engine

Not done here. Seam: `toResponseSchema` in the Google text provider. The local branch is behind its remote and carries
other sessions' work, so use a worktree from the remote tip.

- **Check first, one call.** Read the key order of one raw native reply for the ideas turn. If it already follows the schema,
  record that with the date and stop.
- **Smallest change.** While translating, give every object with `properties` a `propertyOrdering` equal to its own key order,
  at every depth. The repository's Python probe already sends this field to the same API. No schema or prompt changes.
- **Test.** The translated ideas schema carries the authored order at all depths, and a schema that falls back to prompted
  enforcement is unchanged. It fails today, because no ordering is sent.
- **Measure.** Objects whose generated order equals the authored order, before and after, on the same prompt. Floor: the reply
  still validates. Whether the ideas get better is a separate question, and these models also reason before they reply.

## Proposal for the operator: pof's content judge

The judge's output contract asks for dimension scores, the overall score, the verdict, and only then the findings. The
change is to ask for findings first and derive the verdict in code, since it follows from the score. The parser reads by
name and needs no change.

- **Cost.** It is a contract change: the rubric version goes from 4 to 5, and every standing verdict becomes provisional until re-judged.
- **Order of work, if wanted.** Run the repository's own A/B probe first, the same cells with a median of three per arm, and
  bump only if it helps. Target: agreement with confirmed labels, and findings that contradict their score. Floor: parse
  failures and the spread between repeats. It needs paid calls.
- **It may show nothing.** The judge may already reason before it replies. No builder should start this without a decision.

## Design record

- decision: code selects files once, for preview and run
  forces: the two had drifted apart
  buys: a preview that tells the truth
  rejects: outcomes known only at run time
  where: `internal/agent/selection.go:38 "It is pure"`
  stage: selection
  corpus: `dry-run-preview`
- decision: the checker removes only what the diff disproves
  forces: it sees less than the reviewer did
  buys: real findings survive
  rejects: filtering by value
  where: `internal/config/template/prompts/review_filter_task_system.md:5 "remove only the comments that this diff **proves** to be factually wrong"`
  stage: verification
  corpus: NONE (C1, held)
- decision: analysis is written before the ids, and the field names carry the order
  forces: the language's serializer sorts map keys
  buys: a decision that can follow its reasoning
  rejects: free renaming
  where: `internal/agent/agent.go:1651 "Field order matters and is load-bearing."`
  stage: verification
  corpus: `reasoning-field-before-the-verdict` (this run)
- decision: a quote missing from its file is searched for in the other diffs before a model is asked
  forces: the fallback model saw only the wrong file and had to answer
  buys: the evidence is kept
  rejects: guessing between several hits
  where: `internal/diff/resolver.go:94 "Zero hits and multiple hits both decline, leaving cm untouched"`
  stage: positioning
  corpus: `graded-span-grounding`, partly (C4)
- decision: later rounds drop the plan and keep the confirmed findings
  forces: a plan limits what is looked for
  buys: a fresh look
  rejects: one plan for all rounds
  where: `internal/agent/agent.go:1546 "Round 2+ strips the plan to avoid it acting as a coverage ceiling."`
  stage: review
  corpus: `recall-passes-with-a-declared-cap`, the rounds only

## Leads

- **C1.** Above.
- **C4.** Return: a second source, or a fleet store holding findings dropped for a missing quote. The miner's replay over our own
  quoted anchors found 6 of 155 unresolved quotes in exactly one other file, one of them a false match.
- **C3.** Return: a fleet reviewer or filter with two versions scored on the same cases. From the commit's counts, precision
  rose from 33.9% to 38.7% while recall fell from 20.0% to 12.7%.
- **C7.** Return: findings per file from one of our own grouped reviews.
- **C9.** Return: the benchmark republishes rows with their mode.
- **C11.** Return: an arm with and without the plan in round two.

## Untriaged

Not declined. None was mapped against the corpus.

| Item | Where | Missing |
| --- | --- | --- |
| A model returns indices, not paths, so a long list does not truncate | `internal/agent/grouping.go:42` | `output-budget-signal` not opened |
| The re-location prompt has no way to answer "not here" | `re_location_task_user.md` | likely covered by abstention rules |
| A quote repeated inside its own file binds to the first match | `internal/diff/resolver.go:230` | a defect `graded-span-grounding` already describes |
| Grouping thresholds of 4 files and 200 lines "from measuring" | commit da102ec2 | no data published |
| The coverage manifest, resume and budget states | `internal/session` | not read beyond comments |
| The shipped rule documents and how their false positives are tracked | rule docs | not read; the largest unread part for this cluster's question |
