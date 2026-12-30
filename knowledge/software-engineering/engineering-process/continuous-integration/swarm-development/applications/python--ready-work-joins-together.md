---
layer: application
type: application
subject: swarm-development
technique: ready-work-joins-together
stack: python
verified_on: 2026-12-30
---

# A conductor that puts everything ready on the line at once

Read in `athena-muse` at local revision `fcca20b4` (Python 3.12), which was not on the project's public line on the day of
writing. Measurements are from the exercises described in
[plan-shape-before-fan-out](./process--plan-shape-before-fan-out.md), one run each.

## Before

A swarm of four mended 23 small faults and joined them one at a time, each with a fresh copy of all packages and every test
so far. One piece went in every seven to eight minutes, however many agents worked. Its twelve main pieces were in after 102
minutes.

## The join

- The group is built on commits alone, without touching a checkout: `src/athena/swarm/conductor.py:1004 "def _together(self, looks: ahead.Ahead, kept: Kept, first: SwarmPiece, stop: threading.Event) -> bool:"`
  walks over the pieces that have passed their reading, and
  `src/athena/swarm/join.py:24 "def onto(git: Git, top: Path, head: str, work: str, base: str, message: str) -> str | None:"`
  puts each one as its own commit on the one before. A piece that meets another in the text gives nothing and is passed over.
- Only the last state is tried, once (`src/athena/swarm/conductor.py:1043 "_, why = judge.passes(sight, head, plan.as_one(sight.ways, [*row.commands(kept, joined), *own]))"`).
- When the group fails, half as many go together the next time
  (`src/athena/swarm/conductor.py:1045 "self._most_together[kept.id] = len(chain) // 2"`). Fewer than two is no group, and that piece is
  tried by itself and told what it broke.
- Several tries for one piece and the tidying piece never join a group.

Readings run ahead of the desk, as many at once as there are agents (`src/athena/swarm/ahead.py`). Packages are installed once for the
starting commit and then copied, with three copies made ahead and none below 40 GB of free disk
(`src/athena/swarm/ready.py:34 "SPARES, _BEHIND, ROOM = 3, 8, 40 * 1024**3"`). Several installs at once had taken five minutes each, where one alone
took 80 seconds.

## After

A swarm of eight, on a third group of 23 faults, had eight pieces in after 43 minutes, four of them in one go. The first run was
twelve pieces from four agents, so the two are not the same measure, but joining was no longer what the agents waited for.

## What it did not repair

The swarm of eight still took 244 minutes in all. Eight agents kept the processor at its limit 63 percent of the time in the first
hour, about 55 minutes passed with a dark screen, and after the last piece each portion was tried once more by itself with all
checks. The last one has since been changed to one full check of everything. A better join made this swarm less slow. It did not
make it faster than one agent.

## Sorting a failure first

The questions of [only-new-failures-count](../techniques/only-new-failures-count.md) have their code in the same tree:

- names of what failed, or nothing when a program names fewer than it counts:
  `src/athena/runs/output.py:102 "def failures(raw: bytes) -> list[str] | None:"`;
- a command that found no test, kept apart from one that failed: `src/athena/runs/output.py:58 "def found_none(raw: bytes) -> bool:"`;
- run again when it failed within three minutes, and marked: `src/athena/swarm/here.py:59 "AGAIN_S = 180.0"` and
  `src/athena/swarm/here.py:194 "came["second"] = True"`;
- at most eight newly failed files once more by themselves: `src/athena/swarm/judge.py:44 "ALONE_MAX = 8"`;
- the start commit asked again, as it is today: `src/athena/swarm/conductor.py:1343 "def _breaks(self, kept: Kept, sight: judge.Sight, check: RunCheck) -> bool:"`.

What each had cost before it was there: twenty tries and 45 M tokens for a folder whose tests the command did not reach; three agents and
7 M tokens for an older test that failed after midnight; up to seven timing tests that failed only while four agents worked.
