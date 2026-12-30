---
layer: technique
type: technique
subject: swarm-development
technique: plan-shape-before-fan-out
status: forged
laws: [limits-are-derived, silent-state-is-ungoverned]
shared_with: []
use_when: [a planner has cut one feature into core storage routes and pages, a goal looks too large for one agent, a long list of small independent fixes seems made for many agents, a plan is about to be signed for several agents]
---

# The plan's shape, before the fan-out

A planner asked for parts will deliver parts. It does not say that the third cannot begin before the
second is in, or it says so in a field that nobody adds up. This technique adds it up, in code,
before a person signs, because the answer is in the plan already and costs nothing to read.

## The shape: parts against the longest chain

Take the building parts and the waits between them. Find the longest chain. The number of parts
divided by the length of that chain is how many agents can work at once on the average. **When it is
under two, give the goal to one agent.** At that width the swarm is one agent after another, and each
of them pays for reading the codebase again, for a setup and for a join that a single agent, simply
going on, does not pay.

Compute this, do not ask for it. A planner's own estimate of independence is an unstated belief
([silent-state-is-ungoverned](../../../../_laws.md#silent-state-is-ungoverned)): the same planner
that calls five layers "parts" has written down, one line lower, that each needs the one before.

**Layers of one feature are always a row.** The core, its storage, its routes, its tools and its
pages depend on each other in that order, whoever plans it. Asking for a better plan gives the same
row with other names. If the goal is one feature, expect the answer "one agent", and treat a plan
that says otherwise as a claim to look into: usually an edge is missing, not found to be unnecessary.

## The size: a part against its fixed price

Width is necessary and not sufficient. Every part done apart pays a fixed price: an agent reads
itself in, a working copy is set up, the result is joined, the checks run again. A part that is small
against that price loses, no matter how independent it is. A list of many small faults in one
repository is the trap: perfectly wide, no two of them touching, and still one agent's work, because
the agent that has just mended one already knows the project when it begins the next.

So ask of each part whether it would be a sitting of its own for a person who knows the codebase. If
it is minutes, put parts together until it is not, and look at the shape again. Going the other way,
cutting finer to raise the number of agents at work, raises exactly the cost that sinks swarms.

An agent's estimate of time is a poor instrument for this. Estimates of the amount of work, in tokens
or in lines, hold better; compare those with the measured fixed price of a part in your own setup
([limits-are-derived](../../../../_laws.md#limits-are-derived)), and take that price from your own
last runs.

## "Too large for one" is a claim to test

The commonest reason given for a swarm is that no single agent could hold the goal. It is usually
said without trying. A capable agent holds more than its operator expects, and the attempt is the
cheapest experiment there is: its result is the baseline every later statement needs, and often
simply the finished work. Try one agent first whenever the goal is one feature. If it stops too early
or goes in circles, first give it what helped swarms in published comparisons: an instruction to
check its own work against the goal, or a new session that starts from the written state.

## When several agents are right

- **Several goals that do not touch**, each a real sitting, on ground that is already there. If the
  parts share a frame, a route or a format, that ground is laid first, by one agent, and is in
  before the others start.
- **The project's checks are green before it begins**, so that what breaks later has an owner
  ([only-new-failures-count](./only-new-failures-count.md)).
- **Somebody waits for it.** The swarm costs more tokens. When nobody needs the result sooner, that
  is a loss.

If time is the only reason, do not go from "one agent" straight to "a copy each":
[crew-in-one-copy](./crew-in-one-copy.md) removes the join, which changes the fixed price and with it
the answer. A row of layers can be worth sharing there, because the later layers can be written
against names that a document gives.

## Say it where it is signed

The verdict stands in the plan, in words, beside the parts: how many there are, how many of them wait
in a row, and that one agent would do. It does not forbid the signature. The person may want separate
portions to sign, or a second computer to share the load. But a plan that a computation has already
judged must not be shown without that judgment.

## When not to use it

Several attempts at the **same** piece, to pick the best, are not a division of the goal and have no
shape. Neither has research, where many readers look for different things and nothing is joined but
findings; there width is real and the fixed price is small.
