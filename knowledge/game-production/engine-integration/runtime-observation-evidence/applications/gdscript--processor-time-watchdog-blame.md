---
layer: application
type: application
subject: runtime-observation-evidence
technique: processor-time-watchdog-blame
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A watchdog that asks the operating system whose time it was

Read against a fixed-step game kernel that runs generated game packs headless and feeds
their verdicts to an unattended builder (`third-life`), at `e80533f4` on the checkout's
branch `fix/test-temp-cleanup`. The engine version is witnessed by
`engine/project.godot:11` "4.7". The repository's `main` (`2689d4cb`) is a separate line
of history 410 commits away; it carries the same watchdog with shifted line numbers and was
not the tree these anchors were resolved against.

## The incident that made the split

Every limit in the kernel once counted wall time, and the tree records what that cost:

- `docs/PERF.md:3` "On a machine with ten to twelve engine processes healthy code failed"
- `docs/PERF.md:4` "the 250 ms watchdog and the 8 ms frame budget again and again"

The orchestrator measured it the day before the fix, a `smoke` run ending as a watchdog trip
three times in ten on content that was fine, every one of them headed for a builder:

- `foreman/src/foreman.ts:929` "Observed on 2026-11-10 with the real engine under CPU load"
- `foreman/src/foreman.ts:930` "in 3 of 10 runs and as its true result in the other 7"

## Confirmed: the three-way classification

The runner contract states the rule in the technique's terms — runaway, starved and counted,
starved past the cap and never the pack's:

- `contracts/RUNNER.md:117` "A call that used its limit is a runaway script"
- `contracts/RUNNER.md:117` "was starved by the machine: it is counted in"
- `contracts/RUNNER.md:117` "A starved run is never the pack's failure."
- `docs/PERF.md:24` "call that ran over its limit in wall time but used less processor time was"
- `docs/PERF.md:30` "It is never the pack's failure and never"

The code realizes it in two places. The watchdog thread's verdict names both clocks for a
runaway, and names the machine for a capped starvation:

- `engine/kernel/host/cpuclock.gd:166` "did not return within %d ms of processor time"
- `engine/kernel/host/cpuclock.gd:26` "a guarded call the machine starved for this long is given up (reason: starved)"
- `engine/kernel/host/cpuclock.gd:170` "the machine, not the pack, stopped it"

The call-return path counts a wall-only overrun as a stall and lets the run go on; the host
re-runs a starved run twice at most; a third starvation is an engine error with no verdict
on the pack:

- `engine/kernel/runner/worker.gd:335` "over it in wall time only was starved by the machine: noted in cpu.stalls, the run goes on."
- `engine/kernel/host/host.gd:41` "STARVED_RETRIES: int = 2"
- `engine/kernel/host/host.gd:416` "says nothing about the pack: it is started again by the runner itself."
- `engine/kernel/host/host.gd:566` "no verdict on the pack"

## Confirmed: the clock is asked only when a call is already suspect

The operating system query costs `docs/PERF.md:14` "230 ms each" when asked per question,
so a long-lived helper is kept and consulted only for a call that is already slow. The
unseen prefix of the call is read pessimistically, with a cap, and the overshoot on a
deliberate endless loop is published:

- `engine/kernel/host/cpuclock.gd:7` "It is asked only while"
- `engine/kernel/host/cpuclock.gd:16` "a guarded call younger than this is not asked about"
- `engine/kernel/host/cpuclock.gd:18` "is counted as used up to this much, never more:"
- `engine/kernel/host/cpuclock.gd:19` "a call that the machine starved until the helper was ready must not look like a runaway"
- `docs/PERF.md:26` "a real endless loop is stopped at 250 ms to 280 ms of its own processor time"
- `docs/PERF.md:27` "10,013 ms of 10,047 ms for"

## Upward lessons the technique took

**No clock, no blame** (step 5). While the helper is still starting, a wall overrun is
recorded without a verdict: `engine/kernel/runner/worker.gd:358` "the helper is still starting: no judgement yet"

**Position corroborates when the clock cannot** (step 6). For a deterministic pack the
orchestrator reads where the stall happened:

- `foreman/src/foreman.ts:940` "at DIFFERENT places -> the machine"
- `foreman/src/foreman.ts:941` "that stalls in its own code stalls at the same frame every time"

**The median rules out the machine; the reference run is weak evidence** (decision rules).
A frame-budget failure whose median frame is already over half the budget goes straight to
the builder; when nothing separates the two, a reference pack is run right after:

- `foreman/src/machine.ts:103` "which machine load does not explain"
- `foreman/src/foreman.ts:944` "a passing reference run is evidence about the moment after, no proof"

**Machine outcomes never reach the author** (step 7). The round is held, not charged:

- `contracts/JOB.md:164` "A busy-machine failure is never sent to a builder as feedback."
- `foreman/src/foreman.ts:885` "the builder gets no feedback for it, and nothing is merged"
- `foreman/src/foreman.ts:946` "A builder never gets it as feedback."

**The blocking-wait precondition holds by fence** (decision rule). Processor time cannot
separate starved from blocked, so the split is sound only where content cannot block. The
pack lint forbids the doors a blocking wait would come through — the operating system
object, threads, semaphores:

- `engine/kernel/runner/lint.gd:34` "OS"
- `engine/kernel/runner/lint.gd:49` "Thread"
- `engine/kernel/runner/lint.gd:51` "Semaphore"

## Deviations

**The wall-time fallback still blames the pack.** Where no processor-time source exists,
the limits revert and the verdict is the pack's outcome, labelled but not withheld. On such
a machine a busy moment is again a content failure; the technique's step 5 asks for a stall
without blame until the position test or a re-run ties it to the content. The
orchestrator's two-run and position checks soften this for builder feedback, but a direct
runner invocation gets the bare verdict:

- `contracts/RUNNER.md:117` "the limits count wall time as before and the report says so"
- `engine/kernel/host/cpuclock.gd:168` "runaway script; no process-time source on this machine"

**The headline law is stale.** The per-call watchdog counts neither frames nor wall time;
it counts processor time, per the runner contract's amendment. The behaviour is right, and
the one-line summary a new reader meets first describes an older design:
`CLAUDE.md:30` "Tests, bots, captures, watchdogs count frames, never wall clock."
