---
layer: golden-path
type: golden-path
subject: swarm-development
status: forged
use_when: [deciding whether one goal in one codebase should go to several coding agents or to one, a swarm of agents is slower or dearer than a single agent was, designing what happens between a signed plan and the finished work of many agents, agents working at the same time keep waiting for each other's merges]
techniques:
  - plan-shape-before-fan-out
  - crew-in-one-copy
  - closing-turn-for-the-whole
  - ready-work-joins-together
  - only-new-failures-count
  - refusal-is-a-report
  - one-reading-by-a-stranger
  - background-priority-over-reserved-cores
  - narrow-writes-on-a-shared-record
---

# Swarm development

A person has one goal for one codebase and signs one plan. Several coding agents then work on it
at the same time, without that person, until there is a result to sign. That is a swarm, and this
subject owns everything between the two signatures: whether the goal should be divided at all, how
the agents stand beside each other, how their work becomes one change, how a failure finds its
cause, and who looks after the whole when every agent has only seen a part.

The thesis is one sentence, and it is not the one people start with:

> The work of a swarm is cheap to divide and dear to put together, so **one agent is the default,
> and every design choice after that is about making the putting together smaller.**

The naive reading is that agents are like build workers: twice as many, half the time. It fails on
three costs that a single agent never pays. Each agent **reads itself in anew**, because what the
first one learned about the codebase is not in the second one's context. Each separate copy has to
be **joined**, and each join has to prove the whole again. And **nobody minds the whole**: an agent
that runs the tests of its own part and stops has done what it was told, and the rule its part broke
somewhere else is nobody's. A single agent that already knows the project starts the next small
fault at once, for nearly nothing. That is why a list of many small, truly independent tasks, which
looks like the perfect case for a swarm, is so often one agent's work.

## Decide before dividing

The first question is asked of the plan, not of the machine, and the plan's shape answers half of
it. Count the parts and find the longest chain of parts that wait for each other. When most parts
wait, the swarm is a single file of agents, each reading the project anew where one agent would
simply have gone on. The layers of one feature, from the core through storage and routes to the
pages, are always such a chain, however independent they are called in the plan.

The shape can say no with confidence. It cannot say yes. A wide plan of small parts still loses,
because the fixed price of a part (read in, set up, join, check) is larger than the part. So the
second half of the question is size: is each part large against what it costs to have it done apart?
Both halves, and what to do when neither is clear, are
[plan-shape-before-fan-out](./techniques/plan-shape-before-fan-out.md).

What a swarm buys when it does pay is **time**, and with time sometimes a place to work: a second
computer, or work the person wants to sign in separate portions. It does not buy quality by itself.
Published comparisons and the measurements behind this subject agree on the direction: the gain in
quality is small and comes mostly from checking more and from fresh contexts, and both can be given
to a single agent for less.

## Two ways to stand beside each other

There are two arrangements, and choosing between them settles most of the cost.

In the first, **each agent has a copy of its own**, and a joining step puts the copies together one
after another. It gives clean blame, separate portions to sign, and safety from each other. Its
price is the joining, which grows with the number of agents while the work per agent shrinks.

In the second, **the whole crew stands in one copy**, made for this goal and separate from
everybody else's. Each has a part, each knows the others' parts by name, nobody commits, and one
agent goes over the whole at the end. What two agents would have to reconcile later, they see at
once, when they read the file again. For a goal that is only to be done sooner, this is the
arrangement to try first: [crew-in-one-copy](./techniques/crew-in-one-copy.md). It is also
useful where parts need each other, provided that the names they share are written down before
anybody starts.

Copies of their own remain right where work has to be told apart: goals that do not touch and are
signed one by one, several attempts at the same piece, agents on different computers, an agent whose
output is evidence. There the joining is designed as the bottleneck it is, and everything that is
ready goes through it at once ([ready-work-joins-together](./techniques/ready-work-joins-together.md)).

## The whole needs an owner

In either arrangement one more turn comes after the last part, held by an agent that has no part of
its own. In a shared copy it is the turn that makes the parts one thing. After separate copies it is
the turn that makes the project's own checks pass, puts in one place what two agents wrote twice,
and takes out what nobody uses. Left out, its absence is invisible: every part is green and the
result has four kinds of heading. And it needs a reader more than building does, because an agent
that tidies under a size limit will meet the limit by removing the explanation nobody tested.
[closing-turn-for-the-whole](./techniques/closing-turn-for-the-whole.md) owns it.

## A failure must find its cause

A red check in a swarm has more possible causes than in a session that works alone, and most of them
are not the last change: it was red before anybody began, the calendar turned, eight agents were
using the processor, or the command never found the tests it was asked to run. Every one of these
read as "the work is broken" sends agents to mend what is not broken, and they will spend without
limit, because no change of theirs can make it pass. Sorting causes before assigning a mend is
[only-new-failures-count](./techniques/only-new-failures-count.md).

The other half of finding the cause is listening. The agent that was sent and changed nothing often
knows exactly why. A system built to distrust what agents say about their own work tends to throw
that away together with the self-praise, and the next agent begins at nothing. A refusal is not a
claim about work, and it travels: [refusal-is-a-report](./techniques/refusal-is-a-report.md).

## Reading, once, by somebody else

Tests written by whoever builds, and one reading of the whole change by a reader who did not write
it: that is the pair that has earned its price. A second agent to write the tests beforehand sounds
stricter and makes everything wait for a document that then has to be corrected too. A second and a
third reading find something each time, always rarer, and the loop has no natural end, so the number
of rounds is fixed and what is still open is put in front of the person who signs
([one-reading-by-a-stranger](./techniques/one-reading-by-a-stranger.md)).

## The computer belongs to somebody

A swarm on a person's own computer is a guest there. Agents mostly wait for a model, and then all of
them run the test suite at the same minute. The answer that looks careful, setting processor cores
aside, wastes them; letting the agents' programs run below everything else costs nothing. The number
of agents is found by measuring finished work, not by the memory that is still free:
[background-priority-over-reserved-cores](./techniques/background-priority-over-reserved-cores.md).

And where the agents share not a tree of files but a store of records behind tools, the tools decide
whether they can work side by side at all. An agent that cannot search for a word will miss the
places that no link leads to, and one that can only write whole records will undo its neighbour
([narrow-writes-on-a-shared-record](./techniques/narrow-writes-on-a-shared-record.md)).

## The boundary, against neighbours that own the adjacent halves

[fleet-orchestration](../../../llm-agent/orchestration/fleet-orchestration/fleet-orchestration.md)
owns many sessions as a population: the registry that knows them, their lifecycle, slots, run totals,
and the harvest of their results, whatever they are working on. This subject begins where all of
them work toward **one change of one codebase** and asks how that change comes out whole. Its
`delegate-by-net-benefit` decides whether a single step leaves the current session, and its
`parallel-dispatch` how many sessions a door may admit; here the question is whether a signed goal is
divided and into what. `completion-claim-verification` says from which evidence a "done" is believed,
and `verifier-seat-capacity` treats verification as a seat with a queue; both are assumed here, and
only the number of readings and what becomes of an open remark is added.

[concurrent-vcs](../../codebase-stewardship/concurrent-vcs/concurrent-vcs.md) owns collisions
between sessions that do **not** know of each other: worktrees, private indexes, claims, the
serialized door back into the shared line. A swarm is the easier case that subject does not assume,
because one plan names all of its members. So a crew may share a copy without claims, and a joining
step may take several pieces at once. The moment the crew's result meets anybody else's work, that
subject's rules apply unchanged.

[machine-paced-delivery](../machine-paced-delivery/machine-paced-delivery.md) begins at the
other end, where finished changes arrive at a gate faster than a person can read, and
[plan-review](../../../llm-agent/orchestration/plan-review/plan-review.md) owns what the person sees
before signing the plan. The rule for picking: before the first signature it is plan-review, after
the last piece is in and the result waits it is machine-paced delivery, and between the two it is
this subject.

## What a principal practitioner checks first

- **Ran the same goal with one agent?** Without that, no statement about a swarm means anything.
  Compare at equal results, and count time and tokens together, since a swarm trades one for the
  other.
- **Where did the time go?** Take the wall-clock apart into agents working, work waiting to be
  joined, and checks. In a swarm that disappoints, the middle term is the large one, and adding
  agents makes it larger.
- **What did the tries that changed nothing cost?** They are the clearest sign of a wrong division or
  a wrong instrument.
- **Who saw the whole?** If the answer is "the tests", nobody did.

## The techniques

- [plan-shape-before-fan-out](./techniques/plan-shape-before-fan-out.md) - parts against the longest
  chain, the size of a part against its fixed price, and one agent as the default.
- [crew-in-one-copy](./techniques/crew-in-one-copy.md) - several agents in one working copy, with
  declared parts, names first, no commits, and when a copy each is right instead.
- [closing-turn-for-the-whole](./techniques/closing-turn-for-the-whole.md) - one agent without a part
  of its own at the end, what it may and may not take away, and the reader it needs.
- [ready-work-joins-together](./techniques/ready-work-joins-together.md) - joining as the bottleneck:
  everything ready in one go, halved when it fails, checked in full once.
- [only-new-failures-count](./techniques/only-new-failures-count.md) - red before, red by the date,
  red under load, and nothing found, each told apart before anybody is sent to mend.
- [refusal-is-a-report](./techniques/refusal-is-a-report.md) - why nothing was changed is passed on,
  and a mender may go where the cause is.
- [one-reading-by-a-stranger](./techniques/one-reading-by-a-stranger.md) - tests by who builds, one
  reading by who did not, and open remarks before the signature.
- [background-priority-over-reserved-cores](./techniques/background-priority-over-reserved-cores.md) -
  agents give way to the person, and the number of agents is where finished work stops growing.
- [narrow-writes-on-a-shared-record](./techniques/narrow-writes-on-a-shared-record.md) - word search,
  bulk reading and changes that name their fields, so many agents can work on one store.
