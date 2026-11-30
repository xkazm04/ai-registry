---
layer: application
type: application
subject: unattended-build-loop
technique: no-gate-self-certifies
stack: process
status: forged
verified_on: 2026-11-30
---

# An unattended game builder whose verifier decides, and the one line that lets the builder overrule a measurement

third-life is a small-game engine with an orchestrator that plans a requested game as
packages, sends each package to an LLM builder in its own workspace, verifies the result and
merges it. The contract for that loop is a prose specification the orchestrator's tests are
written against. Read at third-life `e80533f40` on 2026-11-30; every anchor below was
re-opened at that commit. This is a process application: the realization is the contract,
with two source lines cited where the contract defers to them.

## Who may say done

The contract gives the verdict to the verifier in one line:

contracts/JOB.md:62 "Done is decided by the verifier"

A builder's own success moves a package one state, not to done:

contracts/JOB.md:63 "to `verifying`, not to `promoted`."

The builder is told the same thing in its own prompt, so the rule is visible to the producer
as well as enforced on it:

foreman/prompts/builder.md:44 "It decides; your own statement of success is not read."

The shared tree is protected by the same rule at the merge, so no state that a sibling reads
was certified by its author:

contracts/JOB.md:77 "`pack/` never holds unverified files."

## An environment failure is not a defect to repair

The golden path's third branch says an unverifiable result must not be sent to repair. The
contract does that for clock-based checks on a loaded machine: it re-runs, measures the
machine against a reference pack, and pauses rather than charging the builder.

contracts/JOB.md:164 "A busy-machine failure is never sent to a builder as feedback."

## The deviation: a stated reason overrides a measured regression

The orchestrator measures kit use every round, counting library parts used and hand-built
workarounds, and fails a round whose figures got worse:

contracts/JOB.md:153 "Failure cause `kit_regression`: a round raised the bypass count or lowered kit use against the pack before the"

The next line lets the builder's own words turn that failure into a pass:

contracts/JOB.md:154 "A `KIT:` line under the builder's `DEVIATIONS:` lets the round pass and is recorded as a `note`."

The source is looser than the contract. The check that a reason was stated accepts a
labelled line, and also any sentence that mentions the kit or a bypass at all:

foreman/src/conduct.ts:62 "if (/\b(kit|bypass\w*|TLKit|TLRigs|by hand|hand[- ]built|hand[- ]made|kernel primitive)\b/i.test(deviations)) return true;"

This is the shape [no gate self-certifies](../../../_laws.md#no-gate-self-certifies)
forbids: a measured drop is the verdict, and the producer's statement is an input to it,
never a replacement for it. The rule records the reason, which is good, but the round then
merges on the builder's word with no other party having agreed. A builder that learns the
phrase can remove library parts every round and pass.

What the standard asks instead:

- The stated reason routes the round to a second party (the critic, the reviewer, a person
  at the next milestone) with the figures beside the words. The round is held or merged as
  provisional, never passed.
- The merge record keeps the measured regression and the reason as two fields, so a run
  summary can count rounds that merged on a stated reason separately from rounds that met
  the measure.
- The reason check accepts the labelled line only. A keyword match on free prose turns an
  explanation into a password.

## What is not yet checked here

contracts/JOB.md:370 "A look without a verdict (no critic, no usable answer) closes the milestone."

A look with no critic verdict lets the milestone close. The contract does not say that the
closed milestone is labelled as unjudged. If it is not, this is the unmeasured-as-pass shape
the golden path warns about; the record was not traced to settle it.
