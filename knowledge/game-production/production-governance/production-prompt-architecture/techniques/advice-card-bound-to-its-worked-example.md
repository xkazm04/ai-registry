---
layer: technique
type: technique
subject: production-prompt-architecture
technique: advice-card-bound-to-its-worked-example
status: forged
laws: [law-and-check-share-one-source, declaring-an-input-is-not-consuming-it, unmeasured-is-not-a-pass]
shared_with: []
use_when: [a builder is given advice for a kind of game or artifact, prose build advice names calls or parts that were renamed, deciding where a brief's acceptance thresholds come from]
---

# Advice bound to its worked example

Advice for building a kind of thing ("how to make a two-player duel", "how to make a team
sport on a rink") is the part of a production prompt that rots fastest. It is written as
prose once, it names the calls, parts and settings that were current that week, and it is
never checked again. When a call is renamed or a part is removed, nothing fails: the
builder is sent to copy something that is not there, invents a substitute, and the
mismatch surfaces as a weak artifact, blamed on the builder.

The technique replaces that prose with a **versioned advice record bound to one worked
example**: a complete, working instance of the kind of thing in the project itself. The
record may only name what exists and what its example actually uses, and a fast gate step
proves both on every commit.

## What the record holds

- **Identity and version.** A stable id and a version raised whenever the advice changes,
  so an assembled prompt can say exactly which advice it carried.
- **When it applies, and when it does not.** The request features that make it the right
  record, and the look-alike requests it does not cover, with where to go instead. The
  planner picks one or two records from these; the builder's brief carries exactly those.
- **One worked example.** Exactly one, by name. Two examples let the advice drift between
  them; none makes every reference unverifiable.
- **The named references.** The part kinds, the interface members, the configuration keys
  that carry the win condition, the data files to write first, the test to copy. Each is a
  checkable name, not a sentence.
- **Do, don't, and acceptance.** The craft advice and the known mistakes, in prose, plus
  the acceptance list the job will be held to. The acceptance list comes from the record,
  so the bar shown to the builder and the bar the verifier runs share one source.
- **Pass bounds, each with the row it came from.** See below.

## The gate step

Every named reference is checked in two directions on every commit:

1. **It exists.** The part is in the part catalogue, the member is declared by the
   interface, the key is a known configuration key, the file is present.
2. **The example uses it.** The part appears in the example's data or build calls, the
   member in its scripts or tests, the key in its configuration. A name that exists but the
   example never touches is advice nobody demonstrated, and the builder has nothing to copy.

Because the check runs as part of the fast gate, a rename, a removed part or a changed
example turns the gate red **at the commit that causes it**, not weeks later in a builder's
output. And because every worked example must be covered by at least one record, a new
example arrives with its advice, and an example nobody wrote advice for is visible.

## Pass bounds come only from the example's measured rows

A record may carry bounds a built artifact must meet: how often a player who presses
nothing wins (it should not), how often a scripted player of a stated skill wins over a
fixed set of seeds. Each bound is derived from the worked example's own measured run, and
from nothing else:

- **A floor is the lower end of a 95% Wilson interval** on the example's measured win rate,
  times the number of seeds, rounded down, and it is set only when that comes to at least
  one. Requiring the built artifact to match the example's point estimate would fail a
  correct build on sampling noise.
- **A ceiling of zero** is set only where the example itself measured zero.
- **A bound with no measured row is not set.** An unmeasured skill level carries no bound
  rather than a plausible one. A typed-in threshold is a guess presented as a standard.
- **Each bound names its row,** so a re-measure of the example visibly retires the bounds
  computed from the old one.

## Decision rules

- **When the advice must name something the example does not show, change the example
  first.** Variant parts the example does not use may be listed separately as optional
  swaps, checked for existence only, and kept out of the instructions to copy.
- **When a request fits no record, say so in the brief.** Fall back to the generic
  questions and do not stretch the nearest record; its acceptance list will hold the build
  to the wrong game.
- **Render the record into the brief deterministically.** The same record version yields
  the same text, so a change in builder output can be attributed to an advice change.
- **When copies are handed to the builder, map paths in one line above the record text**
  rather than rewriting the record per job.

## What the gate does not prove

The check proves that the names are real and demonstrated. It does not prove the prose is
right: "do", "don't" and the acceptance wording are present, not validated. Their test is a
measurement: the same requests with and without the records, several runs each, compared
on first-try verified rate, workarounds counted, size of the build and spend. Until that has
run, report the records as checked for reference integrity and unmeasured for effect.

## When not to use this

- **For a kind of thing with no worked example yet.** Build the example first. Advice
  without one is the prose this technique replaces.
- **For standing project rules that hold for every kind of build.** Those belong in the
  baseline sections, not in a per-kind record.
- **When the producer can read the example directly and the example is small.** Handing it
  the example and the acceptance list may beat any summary of it; keep the record for the
  checked names and the bounds.
