---
layer: application
type: application
subject: swarm-development
technique: crew-in-one-copy
stack: process
verified_on: 2026-12-30
---

# Four agents in one copy, then one for the whole

Source: the same exercises as in
[plan-shape-before-fan-out](./process--plan-shape-before-fan-out.md), 30 December 2026. After two nights in which the
joining of copies had been the slow part, four contained agents were put into one working copy, and a fifth went over
the whole when they had finished. The first two runs were driven by hand. The arrangement then went into the product as
a setting that is off by default (decision record 0198). A third run used it from there, to mend 21 points in the feature below:
33 minutes, 23.4 M tokens, all of its checks green, four remarks of the reader still open. It has nothing to be compared with.

**One run of each kind.**

| Goal | Who | Time | Tokens | Result |
|---|---|---|---|---|
| 23 small faults, third group | swarm of eight, a copy each | 244 min | 67.3 M | 23 of 23 |
| the same faults | **four in one copy, then one** | **12 min** | 14.5 M | 23 of 23, all checks green |
| 23 others like them | one agent | 20 min | 11.4 M | 23 of 23 |
| A feature of 2,000 to 2,800 lines whose parts need each other | one agent | 42 min | 16.6 M | all checks green |
| the same feature | **four in one copy, then one** | **29 min** | 29.2 M | all checks green |

- **About one and a half times as fast as one agent, for a quarter to three quarters more tokens.**
- **Nobody overwrote anybody** in either run. The agents' editing tool refused a change to a passage that a colleague
  had changed, and they read the file again. What was not written yet they took by the name the goal's document gave it.
- **The closing turn was 13 of the 29 minutes** and 9.3 M tokens in the feature. That is where the parts were made to
  fit.
- **No gain in quality.** Three readings of each version named about ten points each, mostly different ones. The crew's
  version was the clearer page and lacked one step the single agent's had.

## How it is told to the agents

The brief for each member and for the last one is in `src/athena/runs/together.py` at local revision `fcca20b4`, which was
not on the project's public line on the day of writing. The load-bearing sentences:

- `src/athena/runs/together.py:82 "Read a file again right before you change it, change only "`, continued with never
  putting back, reformatting or overwriting what is not yours;
- `src/athena/runs/together.py:84 "What others build on, write first: shapes, names and signatures within your first minutes"`;
- `src/athena/runs/together.py:87 "When something fails that you did not touch, somebody is in the middle of it."`;
- `src/athena/runs/together.py:107 "Mind the whole. Go through the goal point by point: what is asked and not there, build it; where "`.

The cut may be refused by the one who makes it: a goal that one agent holds in its head is answered with no parts
(`src/athena/runs/together.py:36 "Fewer is better. A goal that one agent holds in its head, that is one change through many places, or whose"`).

## The closing turn after separate copies

The tidying kind of closing turn was measured once, after the four pages: 24 minutes and 5 of checks, 7.3 M tokens, 173 lines
added and 266 removed. The repository's checks were green afterwards, and two had been red. It also lost two things with
every check green: a function that a document names, and a comment that explained why something is so. Both went to meet a
limit of 400 lines to a file. That is the origin of the rule that its removals are read by somebody else.

## What this does not show

- The full checks of the subject repository ran beside the four agents for about three minutes of the feature's run and slowed it a
  little.
- The single agent's 20 minutes were for a different group of 23 faults.
- Every agent was contained in a sandbox and could write only in the copy. A crew without that has not been tried.
- Four was the only number tried.
