# Lessons - llm-bench

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets.

## 0.2.1 - 2026-12-28 - ai-registry

- Text review for 0.3.0. No run under this skill is recorded. Everything it knows comes from one manual benchmark on 2026-09-05 (five arms, one prompt, one run per arm) that happened before the skill was written. The bullets marked "2026-09-05" are moved here from the body.
- 2026-09-05: at a 16,000-token cap two models failed with two different adapter messages ("Empty response", "not an assessment object") and one cause, `finish_reason: "length"`. The first diagnosis was wrong and would have passed a cut-off scratchpad to the judge as an answer. This is why trap 4 comes first.
- 2026-09-05: one arm died with a transport error at about 307 seconds in two runs with different caps, and answered a shorter prompt in 36 seconds. That is the provider's request window, trap 5.
- 2026-09-05: the prompt asked for nine dimensions it never defined, and every model invented its own mapping, so scores per dimension could not be compared.
- That run had one repeat per arm. Judge runs measured since (daybreak LESSONS 1.5.0) moved by 3 points of accuracy between identical runs, so 0.3.0 asks for 3 repeats and calls a gap inside an arm's own spread a tie.
- Added: a cost estimate and a yes before any paid call, a planted bad answer to test the judge, and definitions for the four modes, which had none.
- Proposal, not applied: retire this skill or merge it into the benchmark flow of the LLM platform the projects use. That platform now runs graded datasets against several models itself, which is a stronger test than one prompt. The five traps are the part worth keeping.
