---
layer: application
type: application
subject: swarm-development
technique: plan-shape-before-fan-out
stack: process
verified_on: 2026-12-30
---

# The same goals, given to one agent and to swarms, over three days

Source: the exercises of an open-source desktop agent (`athena-muse`), 28 to 30 December 2026, on one
20-core computer with 64 GB. The agents were contained Codex sessions on one ChatGPT plan. The first goal was
built in a clone of the agent's own repository, the others in a web application for game design (`pof`). Hidden
tests were written before the runs and shown to no agent. The record is that project's `docs/concepts/swarms/`:
`README.md` and `EXERCISES.md`; its sections on small faults and on several agents in one copy were still a
draft on the day this was written.

**Each row is one run (n = 1 per kind).** Read directions, not rates. Tokens are input and output together, and
most of the input was served from the provider's cache.

| Goal | Shape | One agent | Swarm, a copy each |
|---|---|---|---|
| Five modules for a project export, some 500 lines | not written down | **8 min, 1.0 M**, 49 of 49 hidden tests | 37 min, 9.1 M, 46 of 49; again on corrected code 26 min, 7.8 M, 8 of 49. Both ended at a limit |
| A game's own design rules, about 1,500 lines in 25 files | a row of five | **41 min, 11.4 M**, 40 of 40 | tests by others: 182 min, 43.0 M, 40 of 40. Each part with its tests: 130 min, 28.4 M, 40 of 40, but without its pages |
| What a change affects, 63 files | a row of five with two at its end | **44 min, 24.5 M**, 23 of 23 | stopped after 32 min with one part of six in |
| Four pages on ground that was laid first | wide | **32 min, 7.8 M**, 25 of 25 | all pages in after **18 min**, handed over after 49, 12.5 M, 25 of 25 |
| 23 small faults, each with a failing test | wide | **20 min, 11.4 M**, 23 of 23 | four agents: 186 min, 76.0 M, 23 of 23. Eight agents: 244 min, 67.3 M, 23 of 23 |

## What it says about the technique

- **The shape said no to the second and third goal and was right.** Most of their parts waited for another.
  The planner had called them parts. The rule in code now is fewer than two parts at once on the average
  (`src/athena/swarm/plan.py:209 "def one_would_do(found: Plan) -> Said | str:"`), and the plan shows it before the
  signature.
- **The shape did not say no to the 23 faults, and there the swarm lost by most.** That is where the second half
  of the technique comes from: the fixed price of a part.
- **The one place where the swarm got the work in sooner was four separate pages** on ground laid by hand
  beforehand. It lost the lead at the end: 22 of its 49 minutes went into the full checks of four portions,
  one after another.
- **"Too large for one" was tried twice and refuted twice.** Two plans for the largest goal, a feature that several
  games share, came out as six parts with five in a row, both times, and were not run. One agent then built it in
  42 minutes.

## What weakens it

- The three groups of 23 faults were alike in kind and size and were **not the same faults**.
- The swarm of eight worked about 55 of its 244 minutes with the computer's screen dark, which slowed test runs to a
  fraction of their speed. The swarm of four waited two hours for a person who was asleep.
- The swarm's program was being repaired between runs, so its later rows are not the same program as its earlier
  ones. An earlier run of the swarm of four on the first 23 faults took 94 minutes and 66.4 M tokens and handed over
  nothing, because of a fault in how it looked for tests.
- One model family, one computer, two repositories.

## Outside evidence that agrees

A study of single agents against a main agent with parallel subagents on building whole repositories
([arXiv 2611.33893](https://arxiv.org/abs/2611.33893), abstract read on 2026-12-30) reports a gain of about 1 to 5
percentage points in hidden tests at up to 3.8 times the cost, larger on hard tasks, and finds that one sentence
asking a single agent to probe first recovers most of it. Another
([arXiv 2610.08647](https://arxiv.org/abs/2610.08647), abstract read on the same day) names the two costs a serial agent
avoids, exploring again and aligning afterwards, and reports that models estimate output tokens better than time. It
also reports a mean speedup of 2.6 times when both costs are designed away. So the finding here is about swarms whose
agents start from nothing in copies of their own, not about parallel work as such.
