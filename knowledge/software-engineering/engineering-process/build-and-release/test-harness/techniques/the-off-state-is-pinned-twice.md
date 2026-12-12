---
layer: technique
type: technique
subject: test-harness
technique: the-off-state-is-pinned-twice
status: forged
laws: [absent-guard-is-loud, failure-not-empty-success, gate-sees-target]
shared_with: []
applied: experiment
ab_verdict: better
use_when: [a step rewrites data the operator owns and someone asks whether it should be on by default, a tool's default invocation writes and an unrecognised flag falls through to it, writing the test that pins a refusal or an off switch, a refusal test asserts only the exit code and the message, a pass-through test asserts only that nothing changed]
---

# The off state is pinned twice

Some steps rewrite what somebody else owns: a middleware that edits a request body
before it goes upstream, a normaliser that rewrites records on the way in, a
generator whose default run overwrites a published file, a command whose default
mode spends a budget. Two decisions follow, and the second is the one that is
usually skipped.

## The mutating path is asked for by name

The person who owns the data decides when it changes. So the mutating behaviour is
**off unless named**: a flag, a mode, a setting someone wrote down. A deployed fleet
runs the default ([absent-guard-is-loud](../../../../_laws.md#absent-guard-is-loud)
says this about guards; it holds the other way round for mutations). A mutation
that is on by default runs on every installation whose owner never read the switch.

The common way this goes wrong is not a default someone chose. It is a **fall
through**: the tool does not recognise an argument (`--help`, a typo, a mode it
dropped), ignores it, and runs its default, which happens to be the write. Three
tools in one tree did this within a day: a help flag regenerated a published map
from a partial machine, a typo in a mode flag started a paid model run, and a
misspelt check flag ran every write phase. Two repairs are sound:

- **Make the mutating mode explicit.** No mode, or more than one, is a usage error
  before any work. Use this when the write costs money or touches data the tool
  does not own.
- **Where writing is the tool's whole job** (a generator), keep the write as the
  default, but refuse every argument the tool does not know before any work. An
  unknown argument must never reach the default.

## The off state needs two assertions

A test for the off state (the refusal, the pass-through, the disabled switch) has
two things to check, and they catch opposite regressions:

1. **The declared outcome**: the exit status, the message, the setting's default
   value as defined.
2. **The data is untouched**: the output files are byte-identical afterwards, no
   sentinel exists, no phase ran, the payload left unchanged.

Each assertion alone passes half the regressions:

| regression | declared outcome only | untouched only | both |
| --- | --- | --- | --- |
| the step mutates, then returns the declared refusal | **passes** | fails (caught) | caught |
| the refusal becomes a silent success that does nothing | fails (caught) | **passes** | caught |

The first row is the dangerous one: the status and the message are right, and the
data changed anyway. The second row is a no-op that looks like a clean run
([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)): the
caller asked for something, got exit 0, and nothing happened.

So the test checks both, on the same invocation. Add a control that reaches the
mutating path on purpose and shows the untouched check can fail. Without it, a
"nothing changed" assertion may be watching a file the code never writes
([gate-sees-target](../../../../_laws.md#gate-sees-target); see also
[negative-control-tests](./negative-control-tests.md)).

**Measured.** Three real refusal tests from one tree were each cut into three
versions: declared outcome only, untouched only, and both. Each version was run
against two seeded regressions: mutate-then-refuse, and a silent exit 0. On the
unmutated code all nine versions were green. Declared-only caught 3 of 6
regressions, all of them silent successes. Untouched-only caught 3 of 6, all of
them mutate-then-refuse. Both caught 6 of 6. On none of the three tools did a
message or status give away the write, so the second assertion did work the first
could not.

## Where this stops

- A setting's default value, asserted where it is defined, is the declared half
  only. It also needs a behavioural check: run the step with the setting absent
  and compare the payload byte for byte.
- [unreached-decisions-pin-nothing](./unreached-decisions-pin-nothing.md) covers
  a test that never reaches the decision. This technique assumes the decision is
  reached and asks whether one assertion can see both ways it goes wrong.
- This does not choose the default for a feature whose off state is the risk, like
  a guard or a validator. Those default on, by the same law.
