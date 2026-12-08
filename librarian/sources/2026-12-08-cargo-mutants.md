---
source: "github:sourcefrog/cargo-mutants @ 6c720ae8"
kind: repository
url: https://github.com/sourcefrog/cargo-mutants
title: "cargo-mutants"
author: "Martin Pool (sourcefrog)"
words: 26230
fetches: 4
extracted: 16
accepted: 1
declined: 0
leads: 6
already_covered: 6
untriaged: 1
currency: 1
dispatched: 0
applied: 0
shipped: 0
run_id: shift-tests-that-catch-bugs
siblings: 2
commit: 6c720ae82a1784b84cfa06066f7b0d59ed1798d0
rescan_when: "a release adds or removes a mutation operator with a measured reason, or changes how timeouts or test-only diffs are counted; or 8 weeks elapse (2027-02-02)"
---

# cargo-mutants, mined under /shift, 2026-12-08

Plan `plan-awesome-20261208`, cluster `tests-that-catch-bugs`, with [[2026-12-08-fast-check]]. A mutation testing tool by its own
author, MIT. `words` counts all tracked markdown; the changelog and the design documents were read whole, about 20 of
46 manual pages, and the main modules whole or in part. Nothing from the clone was run and no code was copied.

**Boundary finding.** The changelog was worth more than the manual. Its best entries are removals: kinds of fault the
author shipped, saw produce noise, and took out. The source never measures the noise.

## Triage

Bar +3. Phase 7.7: gate=skipped. Row 2 ran under the corroboration table.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | Choose which faults to plant by what their survivors lead to | 2/0/2 | **held**, below |
| 2 | The shard flag now gives neighbouring mutants by default | table | currency: the yoagent application names the flag |
| 3 | A change that only weakens tests selects no mutants and passes | 1/0/1 | lead |
| 4 | A skip written in the code does not go stale with line numbers | 1/0/1 | lead |
| 5 | A hang is its own outcome | - | one line in each of two techniques, on the supervisor's instruction |
| 6 | Sliced shards can be empty while the manual says plus or minus one | - | lead |
| 7 | On Windows a timeout kills only the direct child | - | lead |
| 8 | A test process killed by a signal fits no outcome | - | lead |
| 9 | A run where no mutant builds exits 0 | - | covered: `gate-liveness` |
| 10 | A clean baseline must pass first | - | covered: `mutation-lane-with-a-triaged-baseline` |
| 11 | Derive the time limit from the baseline | - | covered: `golden-output-mutation-oracle` |
| 12 | Snapshots that accept their own output pass under a fault | - | covered: `approval-snapshots-with-guarded-update` |
| 13 | Coverage shows reach, not checking | - | covered: `mutation-lane-with-a-triaged-baseline` |
| 14 | Tests outside the mutated package need a wider scope | - | covered: `gate-liveness` |
| 15 | Results carried between runs assume tests never get weaker | - | untriaged |
| 16 | Assert the behaviour, not the mutant | - | folded into row 1 |

**Row 5.** The corpus did not contradict itself. One technique asks whether a test run would notice the fault, and a hang is
noticed. The other scores what one comparison can see, and a hang never reached the comparison.

## Held: `fault-kinds-earn-their-place`

The miner scored 3/0/2 with a convergence point. The lander struck it:

- The second voice is a study of mutation testing at Google (arXiv 2102.11378v2, opened by the lander). It already states the
  rule: operators are ordered "by their perceived productivity", and its own example of a fault not worth planting is a
  collection's initial capacity. The tool stopped mutating capacity arguments in 24.11.1, years later. Nothing shows
  that its author reached this without the study.
- The check that would be new, drop a kind only when no gap depends on it alone, is in neither source. It is ours, from one
  run on three modules whose survivors one reader labelled after seeing them. That is evidence, not a second voice.

Return: the same table from a second run on other modules, or a source that measures what dropping a kind lost.

## The run on our own tests

The miner planted 406 faults of eleven kinds in scratch copies of three shift modules: 333 caught, 73 missed, none timed out.
Of the missed, 20 were real gaps from 11 causes, 25 low value, 14 equivalent, 6 covered by other tests and 8 not judged.
**One reader labelled the survivors, after seeing them.** Number and boundary faults gave 35 of the 59 judged survivors and
9 of the 20 gaps. Dropping the boundary kind alone loses no cause; dropping both loses 4 of 11. The lander did not repeat
the 406.

No product fault was found by this run. Seven tests were proposed and all seven landed, one of them cut: an assertion on the
exact idle threshold pinned a boundary nobody relies on. The lander planted 12 faults again, one at a time, and each
was caught by the new test and by no other in the tests run.

## Leads

- **Row 3.** Return: a fleet repository that runs mutation testing on diffs, or a second source.
- **Row 4.** Return: the next edit of `mutation-lane-with-a-triaged-baseline`.
- **Row 6.** Return: a fleet lane that shards.
- **Row 7.** Return: before any run of this tool on a Windows machine.
- **Row 8.** Return: a case seen in a real run.

## Design record

- decision: a fault kind is removed when its survivors are mostly not worth acting on
  forces: every survivor costs a person a decision
  buys: most reported survivors deserve a look
  rejects: the largest possible set of kinds
  where: `NEWS.md`, `book/src/goals.md`
  corpus: NONE, held as row 1

## Untriaged

Nobody verified this. It is not declined.

| Item | Where |
| --- | --- |
| Results carried between runs assume tests never get weaker | `book/src/iterate.md` |
