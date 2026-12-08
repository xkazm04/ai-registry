---
layer: golden-path
type: golden-path
subject: measurement-honesty
status: forged
use_when: [reporting a computed number to a user, deriving a rate from a small sample, a metric changed and you must decide whether to announce it, an ingestion or fetch step partly failed]
techniques:
  - unmeasurable-vs-zero
  - minimum-sample-floors
  - noise-band-and-hysteresis
  - renormalize-over-present
  - incomplete-not-verdict
  - lower-bound-disclosure
  - co-published-numbers-must-reconcile
  - instrument-exposure-control
  - tuning-corpus-disjointness
  - unelidable-measurement
  - control-failure-is-not-a-datum-state
  - speed-figure-names-its-endpoints
  - the-baseline-is-the-untouched-path
  - admit-the-baseline-before-the-ratio
---

# Measurement honesty

Every number a system reports is a **claim about evidence**, and the claim is
almost always larger than the evidence. Not because anyone lied — because the
arithmetic has no way to be uncertain. A division still returns a quotient
when the denominator is four. A weighted mean still returns a mean when three
of its inputs never arrived. A percentage still renders two decimal places
when the underlying collection succeeded for a third of its sources. In each
case the output is a well-formed number, indistinguishable in type, format,
and rendering from a number that earned every digit it shows. Measurement
honesty is the discipline of closing that gap deliberately: making the
computed value carry exactly the confidence its inputs support, and making it
**refuse** — visibly, in the type system and on the screen — where they
support nothing.

The failure has a signature worth learning to recognize. A dishonest number is
not usually *wrong*; it is **unfalsifiable**. Nobody can tell, from looking at
it, whether it is a strong finding or an artifact of a broken collector,
because the two render identically. Everything downstream — a ranking, a
gate, an email, a customer's decision — then inherits confidence that was
never measured, and the error propagates *silently and with authority*. This
is why honesty is structural rather than editorial work: you cannot fix it by
adding a caveat to the copy, because by the time the copy is written the
laundering has already happened three layers down.

## Where this subject sits

Three neighbors own adjacent ground, and this subject deliberately does not
re-derive any of it.

[Scoring rubrics](../../../operations/service-operations/scoring-rubrics/scoring-rubrics.md) own the *composite*:
which dimensions participate, what each weighs, how raw signals become
comparable, and — in their
[unmeasured-honesty](../../../operations/service-operations/scoring-rubrics/techniques/unmeasured-honesty.md)
technique — how a rubric handles a dimension it could not measure. That is the
same law applied inside one artifact; **this subject owns the general
epistemics of a number**, composite or not: a single rate, a tally, a
confidence value, a classification, a badge count. Most dishonest numbers in a
system are not composites at all.

[Metrics rollups](../../../backend-platform/platform-observability/metrics-rollups/metrics-rollups.md) own the *mechanics of
aggregation* — bucketing, windowing, where the fold runs, what it costs. This
subject owns what the fold is permitted to *say* once it has run.

[Quality gates](../../../engineering-process/standards-and-gates/quality-gates/quality-gates.md) own *enforcement* — which
checks can refuse, at what severity, in which pipeline stage. This subject
supplies the honest input a gate reasons over, and stops at the point where
the decision to block belongs to the gate.

## A datum has seven states, not two

The naive model of a measurement has two states: present, or null. That model
is the root cause of most of this subject's failure modes, because it forces
five genuinely different facts through one channel. A system that reports
honestly can distinguish:

1. **Measured, non-zero** — the ordinary case.
2. **Measured as zero** — we looked, the thing was there to find, there was
   none of it. A real, actionable finding: zero automated checks, zero review
   comments, zero releases in ninety days.
3. **Unmeasurable** — we looked and the instrument *structurally cannot* see
   this, for a reason we can name. Not a gap in effort; a gap in visibility.
4. **Not yet measured** — a pending state. The instrument exists and will run.
5. **Measurement failed** — the instrument ran and errored, or the source
   refused. An incident, not a datum.
6. **Refuted** — the instrument ran, returned a well-formed value, and another
   number the same system publishes proves that value cannot be true. A joint
   frequency larger than its own marginal; a part exceeding its whole; a rate
   that does not recompute from the numerator and denominator printed beside
   it.
7. **Compromised** — the instrument ran, returned a well-formed value, nothing
   the system publishes refutes it, and the value is invalid anyway, because
   the *subject* was exposed to the instrument before it was measured. A score
   on a test whose answers the candidate had already read; a capability
   benchmark whose cases circulated in the material the model was trained on.

States 2 and 3 are the pair that costs the most, because they are the pair
that arithmetic conflates by default and that *look* identical to a reader:
"0 automated tests" reads as an indictment whether the repository has none or
whether the tests live in a place the collector cannot reach. Separating them
is [unmeasurable-vs-zero](./techniques/unmeasurable-vs-zero.md), and the
separation is only trustworthy when *unmeasurable* is gated on a **named,
concrete invisibility mechanism** rather than on absence of evidence — a
generous "probably can't see it" rule turns the honest escape hatch into a
laundering machine that excuses every genuine zero as an instrument problem.
The bar is: name the mechanism, or the zero stands.

States 4 and 5 differ by whether anyone is on the hook. Collapsing them
produces the worst operational outcome available — a broken collector that
looks like a queue, forever.

State 6 is the one the other five cannot absorb, and it was added late because
it is invisible from inside a single number. Nothing errored, so no incident
fires; the value is well-formed and in range, so it renders exactly like a
measurement that earned every digit; and the instrument that produced it has no
way to know, because the number that refutes it was produced somewhere else.
The honest handling is unlike all five above: the value cannot be published,
but it also cannot be called unmeasurable or failed, and — critically — **you
do not yet know which of the two conflicting numbers is the wrong one**, so the
finding is the *pair* rather than either member of it.
[co-published-numbers-must-reconcile](./techniques/co-published-numbers-must-reconcile.md)
covers the constraints worth asserting, why a joint frequency bounded by its
marginal is an identity rather than a heuristic, the related defect of
evidencing a metric with an object it is not defined over, and why this is the
class of error that review reliably fails to catch.

State 7 is the one that defeats every instrument in this subject, and it is
worth being precise about why. State 6 is invisible from inside a single
number but perfectly visible from inside the *system*, because the number that
refutes it is published a few lines away. State 7 is invisible from inside the
system altogether: the value is measured, non-zero, well-formed, in range, no
collector errored, nothing was imputed, the denominator is honest and every
co-published number reconciles. It passes all six of the states above and each
technique below in turn. The corruption is not in the arithmetic and not in
the pipeline — it is in the relationship between the instrument and the thing
it measures, which no amount of internal discipline can reach.

Two consequences follow, and both are counter-intuitive enough to state. The
first is that **only a second instrument the subject has not been exposed to
can detect it**; there is no self-check, and a system reporting on its own
validity here is reporting on the one question it structurally cannot answer.
The second is that **exposure accumulates with an instrument's usefulness**: a
measure becomes compromised in proportion to how widely it is published,
studied and optimised against, so the most cited, most carefully curated
instrument in a field is the likeliest to be the compromised one. That
inverts the ordinary prior, under which a well-maintained popular measure is
the trustworthy one.
[instrument-exposure-control](./techniques/instrument-exposure-control.md)
covers what a second instrument has to satisfy to be one, why the *gap*
between paired populations is the reading rather than either level, and the
drift signature that separates a subject improving from an instrument decaying.

A second mechanism sits outside the seven states for a different reason: it is
not a property of a datum at all. When two measurements are taken in order to
be *compared*, a condition that was supposed to hold across them can fail —
the load moved, the population drifted, one arm ran warm — and the contrast is
then worthless while both values remain measured, well-formed, unrefuted and
uncontaminated. Every state above is checked per value and none of them fires,
because nothing is wrong with either value. This is a confound rather than
measurement error, and the honest handling inverts the instinct to quietly drop
the axis: the axis and its failed control are published and only the contrast is
withheld, because a comparison that silently omits the axes whose controls
failed reports a selected set while looking exactly like one reporting a
measured set.
[control-failure-is-not-a-datum-state](./techniques/control-failure-is-not-a-datum-state.md)
covers why the four plausible existing states are each the wrong home, and why
this refusal must not be worded like the noise-band refusal.

One mechanism sits outside the seven states entirely, because it corrupts the
value before any of them applies. Every state above treats the instrument as a
*reader* of a subject that exists independently of it. A harness that measures
the **cost of performing work** does not read its subject — it hosts it, inside
a system entitled to remove work whose result nobody observes. The harness
requests the work, discards the result because only the cost was wanted, and
the optimizer deletes the work on exactly that evidence; the reported figure is
then the cost of *not doing the work*. It renders as an implausibly fast,
perfectly well-formed number with no error and no warning, and it passes every
technique in this subject because none of them asks whether the work happened.
The repair is to make the subject's result observable to the optimizer, and to
give the measurement a floor below which it reports an instrument fault rather
than a record:
[unelidable-measurement](./techniques/unelidable-measurement.md).

## The denominator decides how many digits you own

A rate is a number over a denominator, and the denominator is usually invisible
in the output. "Review coverage: 75%" is a different claim over four samples
than over four hundred; over four, a single additional item moves it twenty-five
points, which is more than the width of most classification bands. A metric that
can be swung across a decision boundary by one more observation is not measuring
the subject — it is measuring the arrival order of the sample.

The discipline is a stated **minimum sample floor** per derived rate, below
which the system reports *insufficient data* rather than a number.
[minimum-sample-floors](./techniques/minimum-sample-floors.md) covers where the
floor comes from, why "some number is better than nothing" is false here, and
how to make the refusal useful rather than a blank cell. The related habit:
**never render more precision than the sample supports**. Two decimal places on
a rate over seven items is a lie told in typography — it claims a resolution of
one part in ten thousand from evidence that resolves to one part in seven.

## Every instrument has a noise band

Re-run the same measurement over the same subject a day later, with no
behavioral change, and the number moves. Sources paginate differently, caches
expire, a detector's threshold sits near a boundary, a timestamp crosses a
window edge. The **width of that movement under no real change is the
instrument's noise band**, and it is a property of the instrument that must be
measured, written down, and honored — not a nuisance to be smoothed away.

A system ignorant of its own noise band commits two errors at once. It
*announces* changes that did not happen ("your score improved!" — it did not),
and it *flip-flops* around every threshold, so a subject sitting near a
boundary oscillates between classifications on consecutive runs and every
consumer of that classification churns with it. The correction is a declared
band plus **asymmetric hysteresis**: it takes a larger move to enter a
classification than to remain in it, so a boundary-adjacent subject stays put
until the evidence is unambiguous. Crucially, hysteresis belongs on the
**announcement and display**, not on the stored classification — a system that
suppresses the underlying value creates two disagreeing sources of truth,
while a system that suppresses the *notification* stays truthful and merely
stops shouting about noise. That distinction, and how to measure a band you do
not yet know, is [noise-band-and-hysteresis](./techniques/noise-band-and-hysteresis.md).

## Compute over what was actually observed

When part of what you intended to measure is absent, there are exactly two
honest arithmetics: refuse to report, or **renormalize over the present
subset** and disclose the subset. Everything else — imputing zero, imputing the
mean, imputing the ceiling, or silently letting the absent input contribute its
type's default — fabricates evidence at precisely the point where you have
none.

Renormalization is a mechanical move: drop the absent contributions, divide by
the weight (or count) actually observed, and carry the observed fraction
alongside the result. Its value is that a detector going dark stops deflating
the headline number, which removes a perverse incentive: under zero-imputation
the cheapest way to raise a number is to break the collector that lowers it.
The mechanics, the null-preserving aggregation rules that keep absence from
being coerced at every hop, and the point where renormalization stops being
honest, are [renormalize-over-present](./techniques/renormalize-over-present.md).

## An incomplete collection is not a verdict

The most damaging dishonest number is the one produced by a pipeline that
mostly failed. Fetches time out, an authorization scope is missing, a rate
limit truncates a listing at the first page — and the analysis stage,
downstream, receives an object with the right shape and empty fields, and does
its job faithfully. It reports low activity, no tests, no reviews. The output
is not a measurement of the subject; it is **an ingestion failure wearing a
verdict's clothes**, and it is the most likely thing to be believed, because
it looks exactly like a damning result.

Every reporting pipeline therefore needs an explicit completeness predicate
between collection and interpretation: a check that asks *did we acquire enough
to interpret*, and short-circuits to a distinct "incomplete" outcome — not a
low score — when the answer is no.
[incomplete-not-verdict](./techniques/incomplete-not-verdict.md) covers what that
predicate reads, why it must be evaluated on the acquisition record rather than
on the derived values, and why the incomplete outcome must be a different
*kind* of result rather than a flag on a normal one.

The associated correction to a common instinct: **coverage confidence is a
function of acquisition success rate, not of how much you collected**. Fifty
artifacts retrieved out of fifty attempts is high confidence; fifty out of five
hundred attempts is fifty successes and four hundred fifty unknowns, and the
count alone cannot tell the two apart. Confidence derived from volume is a
number that rises as a source gets larger and says nothing at all about whether
you saw it.

## Under-claim on purpose

Where evidence is genuinely ambiguous, honest systems round *down*, and say
that they do. Two rules follow:

- **When two levels are arguable, assign the lower one.** A staged ladder is a
  floor — the level the evidence guarantees — not a guess at the true level.
  Stated that way, the ladder becomes a claim the subject can never be
  embarrassed by, and a subject that clears the next rung has a real,
  demonstrable step to take.
- **When a count can only be undercounted, publish it as a lower bound and say
  why.** Any tally assembled from sources that absorb, cache, deduplicate, or
  block observation is structurally an undercount; presenting it as a total
  invites the one comparison it cannot survive, against a source that counts
  differently. Declared as "at least N, measured this way", the same number is
  unassailable and *more* persuasive.
  [lower-bound-disclosure](./techniques/lower-bound-disclosure.md) covers how to
  tell which side a number's bias falls on, and how to phrase the bound so it
  survives being copied into a slide without its footnote.

The same discipline applies to the figure an intervention publishes about
itself. A saving is a ratio whose denominator is the consumer's untouched path,
and the two ways that arm drifts - measuring against an input the intervention
constructed for itself, and dividing two estimates whose error is not shared -
both inflate the claim without a single wrong sum.
[the-baseline-is-the-untouched-path](./techniques/the-baseline-is-the-untouched-path.md)
covers both, with the per-item decisions an aggregate-grade estimate must not
make.

Where the other arm is nobody's real path, because somebody wrote it for the
benchmark or only implied it by dividing by the raw size, it has to be admitted
first: a baseline weaker than a competent consumer is published as the tool's
advantage.
[admit-the-baseline-before-the-ratio](./techniques/admit-the-baseline-before-the-ratio.md)
holds the checks.

## Failure modes of the naive reading

- **"A number is better than a blank."** It is not, when the number is
  fabricated: a blank prompts a question, a fabricated number ends one. The
  substitute for a blank is a *labeled refusal* that names what is missing and
  what would fix it.
- **"We'll add a disclaimer."** Disclaimers do not survive the copy-paste into
  a report, an email, or a slide. Honesty has to live in the value's type and
  in the rendered string that travels with it, or it does not travel.
- **"Defaulting to zero is defensive programming."** Defaulting to zero at a
  read site is the single most common laundering point in a reporting system,
  and it is invisible in review because it looks like caution. Every coercion
  of absence to a default is a place where a fact is destroyed; the defensive
  move is a type that cannot be coerced.
- **"Smoothing hides real regressions."** Only if the band is set from taste
  instead of from measurement. A band measured from repeated no-change runs
  suppresses exactly the movement that is not evidence, and nothing else.
- **"Refusing to report makes us look like we can't measure."** The opposite,
  reliably: readers who catch one fabricated number discount every number the
  system produces, including the good ones. Refusal is the cheapest possible
  purchase of credibility for the numbers you do report.
- **"Guard the trust boundary later."** A confidence or ratio arriving from any
  computation you do not own can be non-finite, negative, or out of range, and
  a non-finite value propagates through arithmetic silently until it renders.
  Values that gate honesty decisions are validated where they enter, and an
  invalid one is treated as *unmeasured*, never as its numeric coercion.

## What good looks like, compressed

- Absence is a distinct value end to end, and *unmeasurable* is separated from
  *measured zero* by a named mechanism, not by a hunch.
- Every derived rate declares a minimum sample size; below it the output is a
  refusal that names what is missing, not a number.
- The instrument's noise band is a measured, checked-in constant; changes
  inside it are not announced, and classification boundaries carry asymmetric
  hysteresis on the announcement path.
- Partial observation is handled by renormalizing over the present subset, with
  the observed fraction disclosed beside the result.
- Collection completeness is asserted before interpretation, and an incomplete
  run produces a distinct outcome kind — never a low score.
- Confidence derives from acquisition success rate; counts that can only be
  undercounts are published as declared lower bounds.
- Where two readings are arguable, the lower one ships.
- Numbers published together are checked against each other before release, by
  assertions living beside the emitter; a pair that cannot both be true blocks
  on the pair, not on a guess about which half is wrong.

## The techniques

- [unmeasurable-vs-zero](./techniques/unmeasurable-vs-zero.md) — the measured,
  unmeasurable and pending states of a datum, and the conservative
  named-mechanism test that separates "we cannot see it" from "there is none".
- [minimum-sample-floors](./techniques/minimum-sample-floors.md) — the stated
  denominator below which a derived rate is not reported, how to set it, and
  how to refuse usefully.
- [noise-band-and-hysteresis](./techniques/noise-band-and-hysteresis.md) —
  measuring an instrument's own repeat variance, and applying asymmetric
  thresholds to announcements rather than to stored values.
- [renormalize-over-present](./techniques/renormalize-over-present.md) — the
  arithmetic of partial observation: null-preserving aggregation, dividing by
  what was seen, disclosing the subset.
- [incomplete-not-verdict](./techniques/incomplete-not-verdict.md) — the
  completeness predicate between collection and interpretation, and why an
  incomplete run must be a different kind of result.
- [lower-bound-disclosure](./techniques/lower-bound-disclosure.md) — publishing a
  structurally undercounting tally as an explicit floor, the under-claim rule for
  ambiguous levels, and the smaller-effect quote (never a floor) when one comparison
  replicates at two sizes with the cause unisolated.
- [co-published-numbers-must-reconcile](./techniques/co-published-numbers-must-reconcile.md)
  — the arithmetic constraints a set of numbers published together creates, the
  identity that bounds a joint by its marginal, and why a failed reconciliation
  is a finding about the pair rather than about either number.
- [instrument-exposure-control](./techniques/instrument-exposure-control.md) —
  the compromised state of a datum whose subject had already met the instrument,
  the deprived-input control that probes for it, and why every probe here
  convicts but none acquits.
- [unelidable-measurement](./techniques/unelidable-measurement.md) — the
  instrument that hosts its own subject: work elided because its result is
  unobserved, the implausibly-fast well-formed number it produces, the opaque
  sink and the liveness floor that close it, and the inverse case where the
  elision is the behaviour under test.
- [tuning-corpus-disjointness](./techniques/tuning-corpus-disjointness.md) — the
  inverse case, where the exposure is one you caused at build time and can
  therefore prove absent: the canonical-form check over the workload an artifact
  was fitted on, and the shape-class residual that must be disclosed because it
  cannot be enforced.
- [speed-figure-names-its-endpoints](./techniques/speed-figure-names-its-endpoints.md) —
  the two events a duration is measured between and the two kinds a speed claim
  can be, why an observer's first observable event is not the one its name
  implies, and the comparison that breaks when the end event differs per arm.
- [the-baseline-is-the-untouched-path](./techniques/the-baseline-is-the-untouched-path.md) —
  the control arm as the request the consumer issued, the intervention that
  measures against its own constructed input, and why a ratio of two estimates
  is aggregate-grade but not per-item-grade.
- [admit-the-baseline-before-the-ratio](./techniques/admit-the-baseline-before-the-ratio.md) —
  the checks a written or implied baseline passes before a ratio is computed over
  it: bounds, match share, competent use, the headline formula on the untreated
  arm, and room to lose.
