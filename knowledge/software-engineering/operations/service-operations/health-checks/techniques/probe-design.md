---
layer: technique
type: technique
subject: health-checks
technique: probe-design
status: forged
laws: [gate-sees-target]
shared_with: []
applied: experiment
ab_verdict: better
use_when: [deciding whether a check observes the target or a proxy, timed-out probes leave orphaned children behind, deciding if a probe may change anything, a worker has no port or request surface to probe, a resource preflight or admission gate reads CPU and memory for a workload that runs in a VM or container]
---

# Probe design

A probe is the part of a health check that touches the world. Its design
answers four questions: *what* does it observe, *how long* may it take, *what
must it never change*, and *who else is asking the same thing right now*.

## Observe the target, not its shadow

The single most common probe defect is observing a proxy
([gate-sees-target](../../../../_laws.md#gate-sees-target)). The proxy is always
cheaper to check than the target, which is exactly why it gets checked — and
it diverges from the target in precisely the failure modes the check exists
to catch:

| Proxy checked | Target it stands in for | The divergence that burns |
| --- | --- | --- |
| install path exists | tool executes and answers | corrupted, wrong-architecture, or half-updated tool |
| process is running | process is serving | wedged process; deadlocked event loop; full queue |
| port accepts connection | service completes the protocol | listener up, backend down behind it |
| config value is set | configured thing responds | value points at something dead, moved, or misspelled |
| version file says N | running thing reports N | upgrade written to disk but old instance still live |
| memory and core count read where the probe runs | room in the place the workload will run | a VM, a container limit or a CPU quota sits between the two |

The honest probe performs the **smallest real interaction the verdict
requires**: execute the tool and parse its self-report; complete the
handshake and issue the cheapest genuine request; ask the running instance
its version rather than reading it off a shelf. "Smallest" matters as much as
"real" — a probe that runs an expensive representative workload is measuring
performance, a different discipline; health asks only *does it work at all*.

Depth is a dial, and the check names its setting: existence → executes →
answers correctly → answers within tolerance. A probe that stops at a
shallower depth than its verdict claims is proxy-checking with extra steps.

### A resource reading belongs to a vantage

A check that asks "is there room for this workload" reads a number from
one layer, and three layers can each give a different answer: the host,
a VM the runtime runs in, and a resource limit applied to the process
group inside it. Each standard reader answers for one specific layer,
and often not the one the name suggests:

- **A VM answers for itself.** A check run inside a VM reports the VM's
  memory, not the host's. A preflight that runs inside the runtime is
  right to do so, because the VM's memory is the room the workload gets.
  The host's figure is the proxy.
- **A container limit is not visible in the usual readers.** Inside a
  memory or CPU-quota limit, the memory table and the plain core count
  still report the whole VM or host. Only the limit's own files, and the
  process's CPU affinity when cores are pinned, show the real room. A
  preflight that reads the memory table approves a workload many times
  too large, and the kernel kills it partway through the run.

So the check reads from the place the workload will run, takes the
smallest of the layers it can see (total memory against the memory
limit, core count against affinity and against quota divided by period),
and names the layer each figure came from. With no limit set, every
reader agrees. Any disagreement between readers means a limit is in
place, and the check should report that.

## Timeout discipline

Every probe carries an explicit deadline, chosen per target, and the deadline
expiring concludes **unverifiable** (or, where the target's contract makes
slowness itself a failure, **failed** — but that is a deliberate per-check
decision, not a default). Three rules:

- **No unbounded waits, ever.** A probe without a deadline turns one wedged
  dependency into a wedged diagnostic layer — the checker inherits the
  outage it was meant to report. The hang propagates upward into whatever
  awaits the check.
- **Deadline ≪ caller's patience.** A probe embedded in a startup sequence
  or a pre-flight gate budgets its worst case against the total the caller
  can spend; ten checks × their timeouts is the real number to design.
- **Timeout is evidence, not just absence.** Record that the deadline
  expired and at what threshold — "no answer within 2s" and "refused
  immediately" are different facts that route to different remedies, even
  though both end non-green.
- **A timeout must reap what it abandoned.** Giving up on *awaiting* a probe
  is not the same as *stopping* it: a spawned process, an open connection, a
  held handle keeps running after the deadline unless explicitly terminated.
  A scheduled sweep that times out against a hung dependency and merely stops
  waiting leaks one orphan per run — invisible for months, until the machine
  runs out of the resource being leaked. On deadline expiry, kill the child
  work and confirm it is gone; belt-and-suspenders cleanup on every
  cancellation path besides.

## Side-effect-free, by construction

A probe must be safe to run at any frequency, from any surface, concurrently
with real work — which means it **changes nothing**: no writes, no state
transitions, no quota-consuming operations beyond the trivial, no lock
acquisition that real work contends on. The test: if the probe ran a
thousand times against a healthy system, the system afterward is
indistinguishable from before, minus log lines. Probes that cannot meet this
bar (some dependencies offer no side-effect-free interaction) do not get
quietly downgraded to a proxy check that *pretends* to meet it — they surface
as structurally unverifiable (see
[three-state-outcomes](./three-state-outcomes.md)), or run only with explicit
consent at explicit moments.

Read-only is also what makes caching and dedup legitimate: only a probe with
no effects can be transparently coalesced or replayed from cache without
changing program meaning.

One capability is the principled exception: **when the thing under test is
the write path itself** — can this store persist? does this secure enclave
actually retain what it is given? — a read-only probe is a proxy by
definition (reading proves nothing about writing, and a write layer that
silently no-ops is precisely the failure worth catching). The honest form is
a **scratch round-trip**: write a throwaway artifact under a reserved,
recognizable name, read it back, verify the value, delete it. The scratch
artifact is created infrastructure and names its reaper — deletion is part
of the probe, including on the failure paths — and it never touches real
entities. "Side-effect-free" precisely stated is: *no durable effect on any
state the system cares about*.

## The consuming probe: a pulse for a process with no door

A worker with no request surface — a queue consumer, a batch loop, a
scheduled runner — offers the probe nothing to handshake with, and the
"process is running" row of the table above is the only proxy left. The
honest instrument inverts the direction: **the target produces a token and
the probe consumes it.** The worker touches a file (or bumps a counter,
or writes a row) from its own loop; the probe deletes the file and reports
healthy on the deletion, unhealthy when there was nothing to delete. The
deletion is the whole design, and it is the second principled side effect
beside the scratch round-trip: the only state the probe changes is a token
the target minted for exactly this purpose.

- **A stale pulse cannot pass twice.** A timestamp probe compares an age
  against a window, needs a clock both sides agree on, and needs a declared
  cadence to compare against — which drifts the first time someone changes
  the loop. Consumption needs none of that: the target must have written
  *between two probes*, and the probe's own interval is the only parameter,
  held by the checker.
- **The pulse is honest exactly when the loop that does the work emits it.**
  A token written by a timer thread beside a wedged worker is the
  heartbeat-from-a-corpse failure the
  [liveness technique](../../../../llm-agent/runtime-and-io/subprocess-lifecycle/techniques/liveness-and-heartbeats.md)
  ranks weakest; a token written at the end of each iteration — after the
  poll, after the batch — stops the moment the worker does. Idle iterations
  must write it too, or a quiet queue reads as a dead consumer.
- **Warm-up is declared, not discovered.** A consumer that rebalances,
  loads a model, or replays a log before its first iteration needs a start
  period an order of magnitude longer than a server's, or the probe cries
  wolf at the same minute of every restart. The window is the target's
  known quiet phase, and it lives in the check's configuration next to the
  interval.
- **Interval times retries is the longest one unit of work may take.** Size
  it against the worker's own maximum poll interval, and prefer a runtime
  that enforces that maximum itself, so the two bounds cannot silently
  diverge.

Keep the consuming probe apart from an **ownership** heartbeat. A lease
renewal proves *this worker still holds this job*, and it runs on its own
timer, deliberately independent of progress, so that a slow honest run is
not reclaimed mid-work
([loop-supervision](../../../../backend-platform/work-execution/background-jobs/techniques/loop-supervision.md)
owns that claim). A consuming probe proves *this worker is still making
progress*. The two answer different questions, want opposite couplings to
the work, and a system that has only the first has an operator surface
that cannot tell stuck from busy.

## Real work is the strongest probe

A synthetic probe is a rehearsal; actual work is the performance. When real
usage of a dependency observes a definitive health fact — an authentication
definitively rejected, a store definitively refusing writes — that is
*better* evidence than any scheduled probe will ever produce, because it is
the exact operation, under the exact conditions, that health checking exists
to predict. The design consequence: **the health record accepts evidence
from in-band observation, not only from its own probes.** A system whose
scheduled sweep can mark a dependency unhealthy while the live failure path
merely logs and moves on has its evidence hierarchy inverted — the weakest
observer writes the record and the strongest one whispers into a log. Route
both to the same store, through the same vocabulary; the probe schedule then
becomes the *floor* of detection latency, not the ceiling.

## Probe identity and dedup

Two callers asking "is X healthy?" within the same breath must not launch two
probes. That requires probes to have **identity**: a key derived from the
target and the parameters that would change the verdict — and nothing else.
Same key → same in-flight probe; concurrent askers await the one execution
and share its result. The dedup window and the result cache (see
[probe-caching](./probe-caching.md)) are two halves of the same economy:
dedup collapses *simultaneous* demand, the cache collapses *repeated* demand.

Identity keys discipline the parameter space too: if two call sites build
different keys for what is semantically the same question, the dedup silently
stops deduplicating — a drift worth an occasional audit, because its symptom
is only cost, never wrongness.

## What the probe emits

A probe returns evidence, not just a verdict: what it exercised, what came
back, how long it took, at what time. The classification of a failure into
kind — refused, absent, timed out, rejected, malformed answer — reuses the
product's one failure taxonomy (the
[error-handling](../../../../backend-platform/resilience/error-handling/error-handling.md) subject) rather than
inventing probe-local categories; the verdict layer and the remediation
lookup both branch on that classification, and they must branch on the same
one.
