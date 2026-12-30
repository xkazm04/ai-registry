---
layer: technique
type: technique
subject: swarm-development
technique: one-reading-by-a-stranger
status: forged
laws: [claimant-does-not-adjudicate, silent-state-is-ungoverned, limits-are-derived]
shared_with: []
use_when: [deciding whether another agent should write the tests first, a reviewer agent sends the same piece back again and again, an agent's work passes all its own tests, a good part was thrown away because it was sent back too often]
---

# One reading by a stranger

An agent that builds and tests its own work passes its own tests. Two stricter arrangements offer
themselves: let somebody else write the tests beforehand, or let somebody else read the work afterwards.
They sound alike and cost very differently. **The builder writes the tests, a stranger reads the change,
once.**

## Why not tests by somebody else

Tests written before and apart are a second interpretation of the goal, and a swarm has to agree on it
before anything can start. In practice three things happen. Everything waits for the tests. The tests have
faults of their own and go back and forth, as the work would. And where the goal leaves a name open, two
agents choose two names, and nothing can pass. The strictness is real and it is paid at the most expensive
place, the front of the line.

Published studies are cool on tests by agents in either form: whether an agent writes them changes the
outcome little. So do not expect the tests to be the proof. They hold the ground for what comes after. The
proof that somebody else has looked is the reading.

Keep tests apart where a test **is** the contract: an interface that others build on at the same time, a
format, a rule with legal or financial weight. Then they are part of the plan and are signed with it.

## How the reading is done

- **By a reader who did not write it**, in a session that has nothing of the author's.
- **It sees the goal and the whole change.** Not the author's account of it. A change read in pieces brings
  remarks about what stands in another piece.
- **It has no tools and changes nothing.** That makes a reading short, cheap and safe to do for every piece
  of work, including a single agent's. Against the price of the work it is nearly free.
- **It names faults that must be mended before anybody relies on the work, all at once.** Wishes are said
  and do not send anything back.

Reading finds what tests do not look for: the walk over linked records that never ends when they form a
circle, the limit that holds for the packed size and not for the unpacked.

## Once, and then the person

A reader asked again finds something again. It is always rarer and always defensible, and no reader ever
says that it has finished. Without a limit this loop eats a good piece: its tests pass, it is sent back for a
smaller thing each time, and in the end it is dropped at the limit of tries, with the best work of the run
in it. So:

1. **One round of mending.** The author, or a fresh agent, gets all remarks and is told to look whether each
   is a fault, and to leave alone what is not.
2. **The second reading sees the answer** beside the change, as a claim to look up. Otherwise a wrong remark
   is simply repeated.
3. **A mend can only help.** If it fails the checks or breaks off, the version before it stands.
4. **What is still open does not hold the work back.** It stands at the signature in the reader's words. A
   person can weigh an objection. Nobody can weigh what was thrown away.

The number of rounds is a setting with a reason written beside it
([limits-are-derived](../../../../_laws.md#limits-are-derived)). More than one is for work where a rare fault
costs more than an evening.

## In a swarm: mend beside, not before

A piece whose tests pass goes in at once. What the reader finds becomes a piece of its own that is done
beside what follows, so nothing waits for the discussion. Tell the reader whose the other files are, or it
will ask one piece for what another brings ([refusal-is-a-report](./refusal-is-a-report.md)).

## What it is not

It is not proof. The reader is a model, reads what a model wrote, and can be talked to by the text it reads,
so that text is fenced off as material. "Read, nothing found" is said together with the reminder that a reader
can miss something. Where the reader and the author are the same model, say so.

[verifier-seat-capacity](../../../../llm-agent/orchestration/fleet-orchestration/techniques/verifier-seat-capacity.md)
owns verification as a post that has to be staffed and can fall behind. A reading that runs by itself as part
of every run has no post and no queue. It becomes that technique's subject as soon as its verdict is what
closes the work.
