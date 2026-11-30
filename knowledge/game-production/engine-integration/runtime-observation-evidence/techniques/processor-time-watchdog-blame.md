---
layer: technique
type: technique
subject: runtime-observation-evidence
technique: processor-time-watchdog-blame
status: forged
laws: [unmeasured-is-not-a-pass, a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [a watchdog limit on guest code trips healthy content on a loaded machine, deciding whose fault a timed-out script call is, a timeout verdict is about to be sent back to an automated author]
---

# Processor-time watchdog blame

The concern: a host that runs untrusted or generated content puts a limit on each guarded
call — one tick of the content's script, one setup call — so that an endless loop cannot
hang the run. The limit exists to answer one question, *did the content run away*, and a
limit read on the wall clock cannot answer it. Wall time is the content's work plus every
moment the machine gave the processor to something else. On a machine running a dozen
parallel builds, healthy content trips a wall limit again and again, and the verdict lands
on the content. When the author is an automated builder, the damage compounds: it is told
to fix code that is fine, and it does, by deleting work until the machine's load no longer
reaches the limit.

The remedy is to judge the limit on the clock that measures the content's own work — the
processor time its process or thread consumed — and to treat the gap between the two
clocks as a separate observation with its own outcome.

## Procedure

**1. State the clock in the limit.** A limit is a number with a unit and a basis: *one tick
may use at most 250 ms of the guest's processor time*, not *a tick may take 250 ms*. The
verdict names both readings, processor time used and wall time elapsed, every time
([a-number-carries-its-unit-and-basis](../../../_laws.md#a-number-carries-its-unit-and-basis)).

**2. Classify an overrun by the two readings.**

- **Runaway** — the call used its limit in processor time. The content consumed the time;
  stop it, record both figures, and the failure is the content's.
- **Starved** — the call ran over the limit in wall time and used less than the limit in
  processor time. The machine did not schedule it. Count it (number of stalls, wall time
  lost, the worst one) and let the run continue; the count is evidence about the lane.
- **Starved past a wall cap** — a much larger wall ceiling, set far beyond any plausible
  work, at which the run gives up waiting. The outcome is the machine's, not the content's.

**3. Re-run a starved run, a bounded number of times, then report could-not-run.** The
same run with the same inputs, typically twice. Count the re-runs in the result. A run that
starves past the cap once more after its last re-run ends as *could not run* with a reason naming starvation —
a distinct outcome and exit status from a content failure, never folded into it
([unmeasured-is-not-a-pass](../../../_laws.md#unmeasured-is-not-a-pass)).

**4. Read the processor clock only when a call is already suspect.** Asking the operating
system for a process's processor time can cost more than a frame. Ask only once a guarded
call has passed a short suspicion age, never per frame. Count the part of the call before
the first reading as used — the pessimistic reading, so a real endless loop is stopped near
its limit — but cap that assumed prefix, so a call the machine starved before the clock
could answer never looks like a runaway. Measure the overshoot on a deliberate endless loop
and publish it beside the limit.

**5. No clock, no blame.** While the processor-time source is still starting, a wall
overrun is recorded as a stall with no judgement. Only after a bounded grace for the source
does a wall limit apply, and only where no processor-time source exists at all; then every
verdict it touched says so in its own text.

**6. Corroborate by position when the clock is missing or the content is deterministic.** A
fixed-step deterministic run does the same work at the same frame every time, so a stall
the content causes recurs at the same frame and call in every run, while a stall the
machine causes lands somewhere different each time. Two runs that stall at different places
are the machine's, whatever else is reported; two that stall at the same place are the
content's, reported with the frame.

**7. Route a machine outcome away from the author.** A starved or could-not-run outcome is
never sent to an automated author as a defect. The round is not lost and not charged: the
work waits, blocked on the machine, and the same files are verified again later without a
new authoring round. Only a runaway, or a clock failure the evidence ties to the content,
becomes feedback.

## Decision rules

- When a guarded call used its limit in processor time, it is a runaway whatever the wall
  time says; a busy machine never excuses a call that consumed its own budget.
- When the guest's interface allows a blocking wait — a lock, a file, a socket — a call can
  use no processor time because it is blocked, not because it was starved, and processor
  time alone cannot tell the two apart. Either fence blocking waits out of the guest's
  interface, or add another reading (the machine's spare capacity, or the scheduler's own
  wait time) before calling a low-processor overrun starved. A call that used no processor
  time on an idle machine is a hang, and it is the content's.
- When a clock-based check other than a per-call limit fails — a frame budget — and the
  median frame alone is over a large fraction of the budget, the content is slow in every
  frame; machine load does not explain a median, and the failure goes to the author.
- When nothing else separates content from machine, run a known-light reference workload
  right after. Busy means the machine; not busy means report the failure as measured, and
  say that the reference is evidence about the moment after the failure, not proof about
  the moment of it.
- When starved stalls are counted in a run that passed, keep the count in the result. A
  lane whose passing runs carry a rising stall count is losing headroom before it loses
  verdicts.

## When not to use

Do not judge a limit on processor time when what it protects is the player's experience.
A frame deadline the player feels is a wall-time deadline by definition, and a frame that
was late because the machine was busy was still late; that is a delivery bar, and its clock
is the display's. Processor time is the right clock for blame, not for experience.

Do not use processor time for a guest whose work legitimately happens elsewhere — on a
graphics processor, in a service it called, in a helper process. Its own processor time
undercounts its cost, and the limit has to be set on the resource it actually consumes.

Do not let the starved outcome swallow a hang. The re-run budget is small and fixed so that
a call that starves every time, at the same place, is examined rather than re-run forever;
the positional rule above is what turns a repeated starvation back into a content verdict.
