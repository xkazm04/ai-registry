---
layer: technique
type: technique
subject: machine-builder-kit
technique: counted-bypass-as-drift-figure
status: forged
laws: [a-number-carries-its-unit-and-basis, no-gate-self-certifies]
shared_with: []
use_when: [measuring whether machine builders use the engine vocabulary or work around it, deciding whether a hand-made pattern should fail a build, a feedback round may have made builders use the kit less]
---

# Counted bypass as a drift figure

For every artifact a builder produces, count each place it hand-made what an engine
primitive already provides — a body created directly, a material or light made by hand, a
mesh built from raw geometry, a timer or a score kept in a local variable. Report the count,
with the location of every hit and the primitive that exists for it, beside the count of
vocabulary uses. Never gate a build on it. Promote a single row to an error only when harm is
shown, and record the promotion.

## Why count instead of refuse

A gate on every hand-made pattern is strict on day one and dead by week three. The first
legitimate exception blocks a build, the rule is weakened under pressure, and from then on
nobody knows what builders are doing. A count survives exceptions: a builder that needs a raw
mesh for a shape no part gives makes it, the count records it, and the vocabulary's owners see
the request in aggregate. Drift becomes a figure that moves, and a figure can be watched over
jobs, compared between builder configurations, and plotted before and after a change to the
brief.

The count is read from the produced artifact by the engine's own linter, never reported by the
builder. A builder that says it used the kit has made a claim; the linter that read its code
has made a measurement, which is the distinction
[`no gate self-certifies`](../../../_laws.md#no-gate-self-certifies) draws.

## Procedure

1. **Write each counting rule as a triple:** the pattern, the primitive that exists for it,
   and the label a report shows. A rule with no named primitive is a style opinion, not a
   bypass.
2. **Strip comments and string literals before matching,** so a word in a comment or a quoted
   label is never a hit, and treat line continuations as whitespace so a split call is still
   seen.
3. **Count each hand-made thing once.** Where geometry built in a builder's own generator is
   already counted as a part the builder added, do not count its raw mesh calls a second time
   as bypasses. Double counting turns one decision into a cliff in the figure.
4. **Report the basis beside the count.** Lines of builder code per area, vocabulary calls,
   distinct kinds used, parts added. A bypass count without the use count beside it has no
   basis; three bypasses in a large package that uses forty parts and three in a small one
   that uses none are different findings, as
   [`a number carries its unit and its basis`](../../../_laws.md#a-number-carries-its-unit-and-basis)
   warns.
5. **Report every hit with file and line.** A total alone cannot be acted on; the vocabulary's
   owners need to see which shape was missing.
6. **Keep the figure out of the verdict.** The verdict is pass or fail on the build's own
   rules; the composability block travels beside it and is never read as either.

## Promotion to an error

A counted pattern becomes an error only with evidence that it causes harm the figure cannot
contain: a hand-made timer that runs off the clock and breaks replay, an input handler that
races the simulation's own input. Promote that row alone, write the date and the reason in
the contract, and remove it from the count so it is not reported twice. Do not promote a row
because the count is high; a high count is a request for a primitive.

A second, narrower error is legitimate: in the packages kept in the tree as exemplars that
builders learn from by analogy, a bypass is refused at the commit boundary, because an
exemplar is copied. Builders' own working output stays counted.

## Reading the figure

- **A use count that falls after a feedback round** means the feedback taught builders the
  wrong thing, even if the critic's score rose. This is the most useful single reading.
- **One pattern that dominates across builders** is a missing primitive. Build it, then
  watch the pattern's count fall.
- **A pattern that appears only with one builder configuration** is a briefing problem, not
  a vocabulary problem; it belongs to how builders are briefed.

## When not to use this

- **Where a pattern is unsafe, not merely redundant.** Reaching outside the sandbox, writing
  the world, calling the network: those are fence violations and must fail, uncounted.
- **Before a vocabulary exists.** A count of bypasses of primitives that do not yet exist
  measures nothing. Build the first primitives, then start counting.
- **Human-authored code reviewed by people.** Review already sees the hand-made box; the
  count earns its keep when nobody reads every line.
