---
layer: technique
type: technique
subject: swarm-development
technique: only-new-failures-count
status: forged
laws: [failure-not-empty-success, count-carries-predicate, gate-sees-target, unknown-is-not-a-value]
shared_with: []
use_when: [an agent keeps being sent to mend a test it never touched, a check was red before the agents began, tests fail only while other agents are working, every try comes back with its tests do not pass, a suite turned red overnight and nobody changed anything]
---

# Only new failures count

A failed check starts work in a swarm without anybody looking at it. That is the point of a swarm, and
the reason its instruments have to be better than a person's: a person shrugs at the test that always
fails on this machine, and an agent sent to mend it will try, and try again, with nothing it could do.
Before a failure is given to anybody, answer one question: **is it this work's failure at all?** Four
other causes are common, and each has its own cheap test.

## Red before it began

Run the project's full checks on the starting commit, while the first agents are already working, and
keep what fails **by name**. Afterwards a failure is the swarm's when its name is new.

Names are what matters. Keeping only "this command was red" is worse than keeping nothing: the command
is then excused as a whole, and what the swarm breaks inside it is mended by nobody, because it fails
just as it did before ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)). If a
program does not name what failed, or names fewer than it counts, then this check can say nothing about
the swarm's work, and that is said openly rather than guessed in either direction
([unknown-is-not-a-value](../../../../_laws.md#unknown-is-not-a-value)). Then narrow the command until it
can be read.

The best starting point is a project whose checks are green. A swarm started on a red one inherits an
argument about every failure.

## Red by the date

A night's work crosses midnight, and somewhere there is a test that compares with today. It turns red
for everyone at once, outside every file the swarm may change. So the list from the start is not final:
**before the work is blamed for a new failure, run that check on the starting commit once more.** What
fails there too, now, is added to the list by name and is nobody's fault. It is also a finding for the
person, since their own version has just turned red.

## Red under load

Tests that measure time, wait for a window, or allow a program five seconds to start will fail while
several agents run test suites. The same code passes a minute later. Two rules:

- A check that failed **quickly** is run again at once. One that ran long is not: repeating it costs more
  than it tells.
- When the whole suite names only a **few files** as newly failed, those files run once more by
  themselves. When it names many, it is not the load.

What passes the second time goes on, **and says so**. The note travels with the work to the signature and
into whatever register the project keeps of unsteady tests. Repeating without a trace is how a real race
gets through; [flake-lifecycle](../../../build-and-release/test-harness/techniques/flake-lifecycle.md)
owns what happens to such a test over weeks, and this technique owes it the sighting.

A whole computer can slow down in the night, for example when its screen goes dark, and then healthy
suites run past every limit. Many timeouts at the same moment in unrelated pieces are a statement about
the computer. Wait, and do not mend.

## Nothing was found

The command that runs single test files may not reach every folder; a part of the repository with a setup
of its own is often left out by the one at the top. It then fails, saying that it found no test. That is
not "the tests do not pass". It is an instrument that did not look
([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)), and no agent can mend it by
changing its work. Recognize the message and treat it as its own outcome: try the project's other agreed
ways to run tests, and if none reaches the file, let the project's full checks stand in for it, with at
least one test having really run.

This one is expensive because it hits a class of pieces and not a single one. **When several tries in one
folder fail with the same words, stop sending tries.** Identical failure across different work is evidence
about the instrument.

## Order of the questions

1. Did the check run at all, and did it find what it was to test?
2. Was this name on the list from the start?
3. Does it fail on the starting commit now?
4. Does it pass when it runs again, alone?
5. Only then: which piece brought it in, and who mends it?

The first four are done by code and cost minutes. The fifth costs an agent.

## Who mends what is left

A failure that belongs to the swarm and to no single piece goes to somebody who may change the cause
wherever it lies ([refusal-is-a-report](./refusal-is-a-report.md)), or to the closing turn. Giving it to
the author of the piece that came in last is a guess about blame, and that agent is bound to files that
may not hold the cause.
