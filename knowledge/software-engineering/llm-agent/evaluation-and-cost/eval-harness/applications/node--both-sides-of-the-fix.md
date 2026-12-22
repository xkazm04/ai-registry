---
layer: application
type: application
subject: eval-harness
technique: both-sides-of-the-fix
stack: node
status: forged
verified_on: 2026-12-22
verified_against: node@24
---

# A stale-ticket check measured on 42 issues, before and after their fix

Dowser, an open-source app that reads a repository and says which tickets of a backlog are already done, read
at commit `7186148` (2026-12-22). Paths are relative to the repo root. The engine under test is the product's
own, driven over local ports. The model was Claude Haiku 5.5 at its default effort.

## The cases

`tools/audit-eval/cases.json` holds 52 closed issues from 18 public projects: 10 to tune and 42 held out, the
held-out ones from 17 projects. Each issue gives two cases. The open side is
`tools/audit-eval/score.mjs:26 "issue, truth: 'real', sha: issue.before"`, and the other takes the same issue at the
commit of the fix. No project belongs to the owner, `tools/audit-eval/README.md:60 "none gives more than five issues"`,
and seven issues left out after reading are named there with the reason.

The split is by issue: `tools/audit-eval/README.md:72 "Both cases of an issue are on one side"`. The score also
counts the pairs, `tools/audit-eval/score.mjs:58 "both sides of one issue right"`.

## The bar, in code, before the run

`tools/audit-eval/score.mjs:15 "falseBuilt: 0.05, minN: 40"`. The runner refuses the held-out part without a flag that
says what it costs: `tools/audit-eval/run.mjs:118 "held-out issues are for the final measurement only"`.

## The one pass

| | |
| --- | --- |
| Right | 75 of 84 (89.3%; 95% interval 80.9% to 94.3%) |
| "Already done" said about open work | **3 of 42 (7.1%; 2.5% to 19.0%)**, bar 5%, missed |
| Finished work not recognised | 4 of 42 |
| Quotes not found in the file | 0 of 177 |

Before it, six tuning passes on the 10 tuning issues scored between 15 and 20 of 20. The best of them, 20 of 20 with no
false "done", says how far tuning went and not how good the check is.

## Two of the three were labels

`tools/audit-eval/README.md:30 "Two of the three are errors of the data, found after the pass."` In both, the commit
taken as "before" was the first of the fix's own two commits. The rule became a command,
`tools/audit-eval/mine.mjs:102 "function check()"`, which asks the forge whether the earlier commit belongs to the
fixing pull request. Put to all 52 issues it named those two and no other. Without them the rate is 1 of 40. The project
prints that figure, does not claim it as a pass, and has left the case file, the answers and the log as they were. The
builder of the next set now refuses such a commit at the door.

## What the number controls

The product has a path that closes finished tickets. The missed bar keeps it off:
`forge/src/core/audit/apply.mjs:28 "export const CLOSE_BAR_MET = false;"`. The app posts the proof as a comment and a person
closes. Three details are worth copying:

- **The rate is part of the product's own words.** The comment it posts says
  `forge/src/core/audit/apply.mjs:59 "Dowser can be wrong: in our test it called"`, with the numbers.
- **The words are tied to the measurement by a test.** `forge/test/audit-apply.test.mjs:195 "tools/audit-eval/held-out.json"`
  reads the result file and compares it with the constant the comment uses, so neither can change alone.
- **The switch is set by hand**, with the condition written beside it. A program that flipped it on a good run would
  let a lucky pass close people's tickets.

## Limits of this realization

One model, one pass, each case once. The issues were read by an agent and not by a person. Twelve of the 52 fixes
name their issue number in the code, and are marked. The repositories are libraries and command-line tools with clear issues, so a
product's backlog will do worse. All 84 cases ran through a local transport and not through the host the product uses.
