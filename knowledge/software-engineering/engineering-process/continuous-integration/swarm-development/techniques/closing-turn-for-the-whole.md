---
layer: technique
type: technique
subject: swarm-development
technique: closing-turn-for-the-whole
status: forged
laws: [deletion-is-not-repair, claimant-does-not-adjudicate]
shared_with: []
use_when: [every part is green and the result does not feel like one thing, two agents wrote the same helper, a project rule broke and it lies in nobody's part, an agent is asked to tidy up after others]
---

# A closing turn for the whole

Everybody in a swarm has seen a part. The faults that remain are the ones between parts, and by
construction no member can find them: two helpers that do one thing, four pages with four kinds of
heading, a map of the repository that nobody updated because it lay in nobody's area. So the last
piece of every swarm is an agent **without a part of its own**, whose task is the whole.

## Two jobs, depending on how the crew stood

**After a shared copy** the closing turn finishes the goal. Its brief is the goal, what each member was
to do, and how each one ended. It goes through the goal point by point: what is asked for and not
there, it builds; where two parts do not fit, it makes them fit; what exists twice becomes one. Then
it runs the project's full checks for the first time. It is told what the members said, and told that
this counts for nothing until it has looked at the change itself
([claimant-does-not-adjudicate](../../../../_laws.md#claimant-does-not-adjudicate)).

**After separate copies** the goal is already met piece by piece, and the closing turn tidies: it makes
the project's own checks pass, brings together what was written twice, takes out what nobody uses, and
makes alike what a person will see side by side. Nothing is added. It is a portion of its own that
the person can leave out, so a bad tidying costs only itself.

Skip it after a single piece. Do not skip it because the tests are green: they were green before,
which is the condition this turn exists for.

## What tidying may not take away

An agent told to make code smaller will succeed. What it removes first is whatever no test misses,
and that is not the same as what nobody needs. Two kinds go regularly: a name that some document
gives to the outside, and the comment that says **why** a thing is the way it is. A size rule makes
it worse, since a file that is a few lines too long can be brought under the limit by deleting its
explanation, and every check turns green
([deletion-is-not-repair](../../../../_laws.md#deletion-is-not-repair)).

So the brief names what stays: behaviour, names that a document gives, limits, and explanations. When a
file is over a size rule, the answer is to divide it, not to thin it.

## It needs a reader more than building does

Building fails loudly. Taking away fails in silence, with everything green. The closing turn is
therefore read by somebody else ([one-reading-by-a-stranger](./one-reading-by-a-stranger.md)), and
that reader is given a different question from the usual one: not "does this do what was asked" but
"what was here before and is gone, and did somebody rely on it". The removed lines come first in what
the reader is shown.

If the result has pages, somebody has to open them. Agents in a sandbox often cannot, and the kind of
fault that is left at this point (a word cut off on a narrow screen, a row that runs over its edge)
passes every test there is. When nobody has looked, say so where the work is signed.

## Order at the end

The closing turn comes before the full checks and before the work is laid out for signing, not after.
Run the full checks once, on everything together, and let their failures go to this turn. Checking
each portion in full, one after another, is the second place where a swarm's time disappears
([ready-work-joins-together](./ready-work-joins-together.md)).

## Decision rules

- After more than one part, always one closing turn, held by an agent that built none of them or that
  begins a fresh session.
- Its brief is the goal and the list of parts, not the members' reports.
- It may change any file of the swarm's work. A mender confined to one part's files cannot do this
  job.
- Its removals are read by somebody else, removed lines first.
- When it does not come or fails its checks, the work before it stands as it was.
