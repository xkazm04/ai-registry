---
layer: technique
type: technique
subject: swarm-development
technique: background-priority-over-reserved-cores
status: forged
laws: [limits-are-derived, count-carries-predicate, gate-sees-target]
shared_with: []
use_when: [agents make the person's own computer slow, deciding how many agents one computer can carry, processor cores are to be set aside for the person, timing tests fail while a swarm is working]
---

# Background priority, not reserved cores

An agent spends most of its life waiting for a model and then, together with all the others, runs the type
check and the tests. The load is bursts, and on a person's own computer they are felt as a window that opens
late. There are two ways to protect the person, and the one that looks more careful is the wrong one.

## Give way

Start everything an agent starts **below the priority of the person's programs**, and see that it is
inherited by the whole tree of processes, inside a sandbox too. The scheduler then does what no allotment
can: when the person does nothing, the agents have the entire machine, and when the person opens something,
it goes first. It costs no work done, and it takes most of the wait away.

## Do not set cores aside

Pinning agents to some cores, with others kept free for the person, promises a guarantee and delivers two
losses. The free cores stand idle whenever the person is not using them, which at night is always. And the
agents' programs, crowded on what is left, now and then hold up a program of the person's for whole seconds, so
the **worst** wait gets longer while the middle one looks fine. Combining both measures is no
better than the pinning alone.

If you believe your machine is different, measure it the way below. The mistake is common because the usual
figure, the average load, looks better with pinned cores: the processor is less busy. It is less busy because
less is being done.

## Measure what the person feels and what gets done

Two numbers decide, and processor load is neither
([gate-sees-target](../../../../_laws.md#gate-sees-target)):

- **how long a small program of the person's takes to start**, several times a second for as long as the load
  lasts, with the middle, a high percentile and the worst reported together. The worst is what is remembered;
- **how many checks are finished** in the same time.

Then raise the number of agents that check at the same time. Finished checks grow, stop growing, and fall.
**The number of agents is set where they stop growing**
([limits-are-derived](../../../../_laws.md#limits-are-derived)), and it is usually lower than memory would
allow. Free memory is a condition for starting another agent. It is not a reason.

This is a measurement of the worst case, in which every agent checks at once. Real agents think in between,
so a few more may be carried. What must not happen is that the number grows because the machine did not
complain: a crowded machine first shows up as tests that measure time and fail
([only-new-failures-count](./only-new-failures-count.md)).

## Keep the load itself small

- Members run the tests of their own part, a file at a time. The full suite runs once, at the end.
- Several package installs at once each take several times as long as one alone. Install once, copy
  afterwards ([ready-work-joins-together](./ready-work-joins-together.md)).
- A new agent starts only while memory, disk and processor have room, asked at that moment.

## Before leaving it alone for a night

A computer that nobody touches is a different computer. It may sleep, or stay awake and work much more slowly
once the screen goes dark. Look at this before the first long run: let the screen go dark with a known suite
running, and time it. A slow night otherwise looks like a broken build, and agents will be sent to mend it.

## Boundary

[shared-resource-arbitration](../../../codebase-stewardship/concurrent-vcs/techniques/shared-resource-arbitration.md)
owns resources that only one can have at a time, with their locks and their staleness.
[parallel-dispatch](../../../../llm-agent/orchestration/fleet-orchestration/techniques/parallel-dispatch.md)
owns the door that holds to a cap. This technique supplies the number for that door, and the manners behind it.
