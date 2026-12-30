---
layer: technique
type: technique
subject: swarm-development
technique: refusal-is-a-report
status: forged
laws: [silent-state-is-ungoverned, verdict-survives-boundary, failure-not-empty-success]
shared_with: []
use_when: [an agent ended without changing anything, the same mend has been tried three times by fresh agents, a mender may not touch the file that holds the cause, a person is asked to decide and is not told what the agents found]
---

# A refusal is a report

Systems that run agents learn early not to believe them. "Done" is checked against the work, and the
agent's own account is put aside. That is right, and it has a blind spot: the agent that **changed
nothing**. There is no work to check, so the try counts as empty, its words are thrown away with the
rest, and a fresh agent is sent with the same brief to find out the same thing. The third one costs as
much as the first, and what the person is finally asked says none of what two agents knew.

## Hear it

An agent that ends without a change is asked for one thing: why. The answer is kept and handed on:

- **to the next agent** that is sent for the same thing, as something a predecessor said, to be looked at
  and not to be obeyed;
- **to whoever replans**, since "the cause lies in a file I may not change" is a reason to change the plan,
  not to repeat it;
- **to the person**, inside the question they are asked, in the agents' words.

This does not weaken the rule against believing agents. A claim about work done competes with the work,
and the work wins. A refusal claims nothing: accepting it marks nothing as finished. The worst that a wrong
one can do is send the next agent to look at the wrong place first
([silent-state-is-ungoverned](../../../../_laws.md#silent-state-is-ungoverned)).

Give it an outcome of its own. "Changed nothing, and says why", "changed nothing and said nothing" and
"broke off" are three different things, and a counter that adds them up as failed tries hides the one that
carries information ([verdict-survives-boundary](../../../../_laws.md#verdict-survives-boundary)).

## Most refusals were made by the plan

When many tries change nothing, read them together. They usually say one of two things, and both are faults
of the brief:

- **"This is somebody else's."** A reader looked at one piece and asked for something that another piece
  brings, or for the removal of something that a later piece removes. Tell everyone, readers included,
  which files belong to the piece at hand and what the other pieces do. A remark that only another piece
  could act on is passed to that piece, or dropped.
- **"I may not touch that."** The limits of a piece were drawn for building and are now applied to mending.

## A mender goes where the cause is

Building is confined: each piece has its area, and work outside it is refused. That is what lets pieces go
on side by side. **Mending the whole is a different job and gets a different limit.** What a new behaviour
breaks is often an old test that stands for the old behaviour, and it lies in nobody's area. An agent that
may change everything but that has been given an impossible task.

So whoever is sent because the checks of the whole fail may change another file when the cause lies there.
Three conditions keep it honest:

1. It works alone on the line, or at least nobody else works on the file it reaches for.
2. Its reader sees the change outside the area **first**, with the question whether this was the cause or
   only the obstacle. Changing a test until it agrees is the shortest way to green, and it is exactly what
   has to be told apart from a test that stood for what the plan changed on purpose.
3. The change is named where the work is signed.

## When to stop sending

A mend that two agents declined for the same reason is not sent a third time unchanged. Something has to
be different: the limits, the plan, or the question, which now goes to the person with both reasons in it.
An unattended swarm that asks a person at night waits for hours, so what can be settled by a wider limit
under the three conditions above is settled that way first.

## Boundary

[completion-claim-verification](../../../../llm-agent/orchestration/fleet-orchestration/techniques/completion-claim-verification.md)
owns whether a "done" is true. This technique owns the opposite ending, for which that one has no evidence to
read.
