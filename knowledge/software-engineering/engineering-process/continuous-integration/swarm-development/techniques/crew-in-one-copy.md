---
layer: technique
type: technique
subject: swarm-development
technique: crew-in-one-copy
status: forged
laws: [gate-sees-target, creation-names-reaper, one-validation-door]
shared_with: []
use_when: [one goal should be done sooner than one agent can do it, joining the agents' branches takes longer than their work, parts of one feature need each other's names while they are being written, choosing between a worktree for each agent and one for all of them]
---

# A crew in one copy

Give each agent its own working copy and you have bought safety from collisions, paid for at the
join. For agents that belong to **one plan** there is a cheaper purchase: one working copy, made for
this goal, in which all of them stand at once. It is isolated from everybody else, and shared only
by a crew that knows its members by name.

## Why this is not the shared checkout everybody warns about

The recorded damage of shared trees comes from three things: sessions that do not know of each other,
commits made from a tree that holds other people's work, and a head that one session moves under the
rest. A crew's copy has none of them. The plan names every member. **No member commits, stages,
switches or resets anything**: the copy becomes one commit after the last turn, made by whoever runs
the crew. And nobody outside works there. What is left is two agents writing in one file, and for
that the edit itself is the guard: an editing tool that changes a named passage refuses when the
passage is no longer what the agent last read. The agent reads again and sees its neighbour's work,
which is the reconciliation, done at the cheapest possible moment. Check that the agents' tool really
does refuse. One that writes whole files gives no such protection, and then this technique is not
available.

## What each member is told

Its brief is the goal, as a single agent would get it, and four things more:

1. **Its part, and the others' parts by name.** "Do your part and no other" only works when it says
   what the others are.
2. **What others build on is written first.** Shapes, names and signatures in the first minutes, the
   filling afterwards. What a neighbour has not written yet is used by the name the plan or the
   goal's document gives it, and looked for before it is made.
3. **How to edit.** Read a file again right before changing it, change only the lines that are meant,
   never put back, reformat or overwrite what is not yours.
4. **How to read a failure.** What fails and was not touched by you is somebody in the middle of
   something. Look again later, and leave it.

And one restraint: **run the tests of your own part, a file at a time.** The full suite in a tree that
four agents are changing proves nothing about any of them
([gate-sees-target](../../../../_laws.md#gate-sees-target)), and four full suites at once are the
heaviest thing the computer will be asked to do.

## Cutting the parts

Parts need not be independent, but they need places of their own. Where one part uses another, the
name it uses is written in both. Fewer is better, and "this goal is not to be cut" must be an answer
the cutter can give: a single change that runs through many places, or a fault whose cause is not
known yet, stays with one agent, and nothing is lost by it.

The rule that a worker who needs another's output has to wait
([delegate-by-net-benefit](../../../../llm-agent/orchestration/fleet-orchestration/techniques/delegate-by-net-benefit.md))
is loosened here on one condition: **the names both sides use are fixed in writing before the start.**
Without that document the old rule holds, and the crew will invent the contract four times.

## Then one minds the whole

When all have finished, one agent without a part goes through the goal point by point in the same
copy. This is not optional and not small; expect it to be a large share of the time. It is what the
join was, done by somebody who can think
([closing-turn-for-the-whole](./closing-turn-for-the-whole.md)). An agent that broke off early fails
nothing: the closing turn is told, and takes over what is missing. The copy is removed by the run that
made it, when its commit is safe ([creation-names-reaper](../../../../_laws.md#creation-names-reaper)).

## What it buys, honestly

Time, for more tokens. Not quality: a stranger's reading finds about as much in a crew's work as in a
single agent's. Compared with copies of their own it is better on both counts wherever the parts
belong to one goal. Compared with one agent it is quicker and dearer, so it is a choice for when
somebody waits.

## When a copy each is right

- **The parts are to be signed or refused one by one.** A crew delivers one change, and nobody can
  say afterwards whose line is whose.
- **Several agents try the same thing**, so that one can be chosen. They must not see each other.
- **The output is evidence**: a check, an audit, a benchmark. It needs a tree that nobody changes.
- **The agents are on different computers**, or one of them is not trusted with the others' work.
- **There is work of the person's in the copy already.** A crew starts from a clean commit.
- **The project cannot stand a half-written moment**: when one unfinished manifest stops every
  member's tests, that file belongs to one part and is written whole in one step.

[physical-isolation](../../../codebase-stewardship/concurrent-vcs/techniques/physical-isolation.md)
decides between trees for sessions that arrive independently, and its bright line still holds for the
crew as a unit: the crew takes a worktree, and its members share it.
