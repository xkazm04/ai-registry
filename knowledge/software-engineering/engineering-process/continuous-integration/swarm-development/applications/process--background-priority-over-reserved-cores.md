---
layer: application
type: application
subject: swarm-development
technique: background-priority-over-reserved-cores
stack: process
verified_on: 2026-12-30
---

# What a 20-core computer carries, with and without a guard

Source: the exercises of `athena-muse`, 28 December 2026, on a 20-core ARM computer with 64 GB and Windows 11. Each "agent" here is
only its checks, one after another without a pause: a type check and a slice of the subject project's tests. A real agent thinks most
of the time, so this is the worst case. Each row ran 45 seconds. "A start" is how long a small program of the person's own took to
start and end, measured twice a second.

| Checking at once | Guard | Processor | Checks ended | A start, middle | one in twenty over | slowest |
|---|---|---|---|---|---|---|
| 1 | none | 46 % | 15 | 34 ms | 61 ms | 78 ms |
| 3 | none | 87 % | 26 | 69 ms | 232 ms | 416 ms |
| 5 | none | 92 % | 27 | 116 ms | 367 ms | 698 ms |
| 8 | none | 90 % | 23 | 228 ms | 475 ms | 616 ms |
| 5 | **lower priority** | 92 % | **28** | **47 ms** | **162 ms** | 656 ms |
| 3 | both, 8 cores each, 4 kept free | 64 % | 19 | 41 ms | 298 ms | 2,561 ms |
| 5 | both, 8 cores each, 4 kept free | 77 % | 21 | 46 ms | 481 ms | 3,076 ms |
| 8 | both, 8 cores each, 4 kept free | 71 % | 12 | 52 ms | 2,390 ms | 3,528 ms |
| 5 | both, 4 cores each, 4 kept free | 68 % | 21 | 41 ms | 442 ms | 1,876 ms |

The deciding rows were run a second time, 40 seconds each:

| Guard | Checks ended | middle | one in twenty over | slowest |
|---|---|---|---|---|
| lower priority | 26 | 46 ms | 168 ms | 533 ms |
| none | 25 | 109 ms | 314 ms | 469 ms |
| cores set aside alone | 20 | 48 ms | 645 ms | 1,814 ms |
| both | 17 | 47 ms | 763 ms | 4,586 ms |

- **Lower priority cost no finished checks and took more than half of the middle wait away.** It did not shorten the very slowest
  start.
- **Setting cores aside had been built first**, because it looked right. It ended about a quarter fewer checks and held single starts for
  seconds. It was taken out again.
- **The knee is between three and five.** From three to five the finished checks hardly grew, and at eight they fell. Memory was
  not the limit: 31 GB stayed free.

The priority is set on the job object that holds the agent's process and everything it starts, so it is inherited
(`src/athena/runs/process.py:161 "if background:"`, `src/athena/runs/process.py:163 "held.PriorityClass = _BELOW_NORMAL"`, read at local revision
`fcca20b4`). It works inside the sandbox too.

## The dark screen

In the night to 30 December the computer's screen went dark at 06:27 while a swarm of eight was working. The computer had not slept.
A run of 4,000 tests took more than 12 minutes instead of 85 seconds, and for an hour nothing could be joined. A program that kept the
computer awake had been running all the time. Being awake was not enough.

## What this does not show

One computer, one operating system, one kind of load, and 40 to 45 seconds per row. Hold the method, and measure your own knee.
