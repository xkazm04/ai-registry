---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: behaviour-ships-flagged-off-then-one-re-pin
status: forged
laws: [a-verdict-is-bound-to-its-content]
shared_with: []
use_when: [a change to the rules will move replay or parity goldens, several behaviour changes are queued against the same recorded runs, a golden digest changed and nobody can say which change moved it]
---

# Behaviour ships flagged off, then one re-pin

The named concern: changing what a deterministic game does without losing the ability to tell a
deliberate change from an accident. Goldens (recorded runs and their digests) are the game's
regression net. A change that moves them, landed together with the updated goldens, makes the
net say nothing: the accident and the intent look the same in the diff.

## The sequence

1. **Land the behaviour behind a flag that defaults off.** The new code is present, compiled and
   reachable, and the default path does exactly what it did before.
2. **Prove the default path byte-identical.** Run the recorded scenarios with the flag absent
   and with the flag explicitly set to its off value. Both must reproduce the previous result
   byte for byte, against a named earlier revision. Name the seed, the scenario and the size
   of the result compared. Setting it explicitly off matters, because a flag read at the wrong
   moment during startup can differ between "absent" and "off".
3. **Measure the on path as an experiment.** Paired runs on the same seeds with the flag off and
   on, with the figures the change was meant to move. A change that misses its figures stays
   off, and that is recorded too.
4. **Turn it on in one change that re-pins.** The change flips the default and updates every
   golden it moves, in the same commit. Nothing else changes in that commit.
5. **Record the re-pin as a dated decision.** Name the scenario, the old digest and the new
   digest, and say in words what changed in the run: how many contacts became misses, which
   agent survived that did not before. The words are the evidence that someone looked at the
   new run rather than accepting whatever it produced.

## Why each step earns its place

- **Flag off first** separates "the code landed" from "the behaviour changed". A regression in
  the first is a bug. A change in the second is a decision.
- **Byte identity of the default** is the only proof that the new code did not leak into the old
  path through shared state, a moved iteration order or an extra random draw.
- **One re-pin per decision** keeps each golden's history readable: every move of a digest has
  exactly one reason. Two changes re-pinned together cannot be told apart afterwards.
- **Old and new digest in the decision** binds the verdict to the content it judged. A later
  reader who finds a different digest knows something else has changed since.

## Changing what the digest covers

Widening the digest itself, to add the generator's position or the input state, moves every
golden at once without any behaviour changing. Treat it the same way: one dated change, every
old and new value recorded in a report, the documentation of the digest updated in the same
change.

## Decision rules

- **When a change moves a golden and the change was not meant to change behaviour**, stop. It
  is a defect until the cause is named.
- **When several behaviour changes are ready**, turn them on one at a time, each with its own
  re-pin, even if that costs several runs.
- **When a flag stays off after its experiment**, keep the verdict and its figures beside the
  flag, so the next attempt starts from them.
- **When a flag has been on for a release with no reason to turn it off**, remove the flag and
  the old path. A permanent flag is a second rule set nobody tests.

## When not to use it

- **Changes with no golden to move**, such as presentation outside the digest.
- **A first implementation with no prior behaviour.** There is no default path to protect; pin
  the first goldens with a decision and start the sequence from the next change.
