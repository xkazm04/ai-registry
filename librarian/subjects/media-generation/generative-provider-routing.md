---
domain: media-generation
subject: generative-provider-routing
last_touched: 2026-12-10
touched_by: shift
dry_streak: 2
---

# generative-provider-routing

Subject note. Part of [[index]]; graded against [[standard]].

## Touch log

### 2026-09-16 - `/intake` (`youtube:nHBNa2IKWvk`), one amendment, applied and shipped

The 2026-09-07 entry below found this subject's spend controls to be
one-directional and gave them `unspent-budget-is-a-defect`. This run found the
technique itself to be one-directional in a narrower way: it was written for a
producer that stays inside the generative pipeline and settles on a cheaper
entry, and it cannot see a producer that **leaves** the pipeline - computing,
constructing or reusing an asset instead of commissioning it. A path that makes
no call books no spend, so plan-top reachability goes vacuous (it is scoped to
capabilities the run *exercised*) and cost per usable output is not flattering
but undefined. The floor report is the only instrument that survives, which
promotes it from one of two checks to the load-bearing one.

Two further corrections the source paid for, both in the amendment:

- **The stated cause is one cause, not the cause.** The technique locates the
  disposition in the framing - a ceiling is the only number stated, so
  minimization reads as correct. A producer told its generation credit was
  unbounded still substituted computed assets across a whole job and reported
  none of it. Minimization survived the removal of the ceiling.
- **Detection did not come from a report.** It came from the flatness of the
  artifact while the run was still going, and the correction was an interjection
  into the run. A floor report at the end would have been true and too late.

The third section, *record the diversion, not the refusal*, came from the fleet
rather than the source, and the seam was chosen because it could have killed the
row. pof routes a request to a computed path when the subject's geometry is
better computed than commissioned. Of its four observable routing outcomes, the
three that end in a paid call each carry the decision as structured data on the
response; the fourth - the only one that saves anything - carried it as prose in
an error body, and the line's own green test suite had the asymmetry written
into it. Had the tree recorded its diversions the claim would have died there.

Shipped pof `8affd56b`, `ab-paired`/`better`, with a negative control: the new
assertion fails against the route as it stood and passes after, the five standing
tests unmoved, 1,693 green, typecheck clean. Application:
`applications/next--unspent-budget-is-a-defect.md`, 11 of 11 anchors verified
against the tree.

**Still open here:** the diversion is now counted and still not priced. A
diverted request produces no estimate of what it would have cost, and this
subject has no consumption band for a computed capability at all - so the floor
report, the one instrument the amendment says survives, has nothing to read in
that tree.

### 2026-09-07 - `/intake` (`youtube:Vh8HxyTQ6EY`), one technique, applied and shipped

A first-party account of two autonomous producers given one brief and one
credit budget. The finding is an **asymmetry in this subject's own
enumeration**: the spend controls in `cost-per-usable-economics` are careful
and complete in one direction only - gate before the call, never re-route
around a ceiling, price batches as batches, book actuals over estimates,
multiply in expected rejects - and none of them can see a run that spent
*less*. Beside them, `capability-to-vendor-plan` asserts the plan's first
entry holds its position because it won a measured cost-per-usable grid, with
nothing anywhere checking whether that winner is ever **called**.

New technique `unspent-budget-is-a-defect`: a budget is an allocation with a
reported floor, not only a ceiling, and plan-top reachability is a measured
property of the run. Landed as a technique rather than an amendment on the v2
rule - a mechanism the subject never had. Its boundary against
`production-pipeline-phasing/delivery-promise-lock` is stated in prose on this
side: that technique catches substitution across delivery *kinds*, this one
across capability *tiers inside one kind*, and a run can clear its fulfilment
ratio while never touching the tier it was funded for.

Applied to `gravity` in mode `code`, verdict `better`, proof `ab-paired`
(commit `ae79916`, not pushed). The tree is a strong realization of this
subject already - the plan is ordered by a real 60-cell grid - which is what
made it a fair test: the gap was a blind spot in a careful instrument, not
laxity. Its budget module's own header claims "two things" used to happen
silently and now do not, and both are overspend-direction. Paired arms on one
measurable (run-level dispositions the meter can distinguish): pre-change
fields return the same verdict for a thrifty and a healthy window, 1
disposition; with a reported floor and an unreached-plan-top verdict, 2. The
arm-A control ships as a committed test.

New application `node--unspent-budget-is-a-defect` (6 -> 7 applications).

Also recorded, not landed: writing the reach test surfaced a second live
instance in the same tree - the dev plan lists a $0 local eye first for
`recognize`, so a cloud-served recognition leaves that top uncalled, and the
per-call elimination trail cannot report it because no single call departed
from the plan.


### 2026-08-27 - `/librarian run`, second dispatch of the run

Chosen on three signals converging rather than on points (it scored 3): never
swept, holder of the bundle's **only drifted application**, and holder of the
inverse of a proposal banked earlier the same run from
[[sound-effect-generation]]. Three jobs given; all three returned work.

**Job 1 - drift cleared.** `node--non-silent-elimination` carried
`verified_against: node@20` from 2026-08-24. The consumer's router grew 303 ->
424 lines the next day across two commits, so everything past line 158 shifted
by roughly 80. **13 line citations corrected, 6 held exactly.** Two substantive
claims had moved:

- The error union is **ten** kinds, not nine - a pre-dispatch-limit kind was
  added 2026-08-25. The "closed union with a comment per member" reading
  survives; only the count and the span were wrong.
- **A gap the document declared open has closed.** It claimed nothing asserted
  the log-destination split; a probe landed 2026-08-24 pinning exactly that
  claim. Rewritten from two gaps to one, citing the probe.

One over-claim narrowed in passing: the position-0 throw *does* reach the log,
it simply never becomes a trail entry, which is why its trail reads empty.

**Job 2 - the banked proposal adjudicated as an amendment, not a technique.**
See below.

**Job 3 - not dry, and the finding was about the instrument.** See below.

Re-stamped `node@24`. Drift 18 -> 17 registry-wide; this bundle now has none.

## The adjudication, and why it did not become a technique

The banked proposal was the omit-when-undefined wire idiom - a request body
assembled by dropping whatever the caller left unset, so a caller who sets
nothing hands the dial to the vendor's default, defeating a doctrine the
module's own docstring states.

- **One voice, not two sightings.** The idiom appears in two modules, but it is
  one author's idiom copied across them: same header style, same error-class
  shape, same commit history. Two modules reached by copying one idiom is one
  observation. For a *new technique* that fails the convergence bar outright.
- **The inversion framing was rejected on mechanism.** `non-silent-elimination`'s
  unit is a vendor *candidate*; an omitted request field eliminates no
  candidate, because the intended vendor still serves. Widening the trail to
  carry it would break that technique's own closed-vocabulary rule.
- **But it is the same failure mode the golden path already names** - the silent
  near-miss. So it landed as an **enumeration repair**: the elimination has an
  *outbound* door, a field the router itself never sends. The reasoning worth
  keeping: *an enumeration gap is repairable on a single sighting, because the
  sighting's job is to prove the door exists, not to establish a rate.*

Golden path extended in the same change so layers 2 and 3 do not disagree.
Still 7 techniques.

A **counter-example** was found while looking for a third sighting: the same
tree does this correctly elsewhere, materialising a named default and coercing
at the boundary rather than letting the field go absent. The tree contains both
the failure and the correct handling, which sharpens the doctrine without
adding a failure sighting.

## The instrument finding

`node--refusal-reroute-hop` had rotted **identically** against the same source
file - eight citations moved by the same refactor - and had escaped every scan
the registry runs, because it carried **no `verified_against` at all**.

> A missing witness does not read as *unknown*. It reads as *not drifted*,
> which is the one wrong answer of the three.

One folder, two rotted documents, one of them invisible. This is the
demonstrated case now written into [[standard]]'s third gap, and it means the
registry-wide drift figure is a lower bound over 11% of the runtime corpus
rather than a count. Both node applications in this folder now carry a witness.

Also fixed there: an **inter-document contradiction**. This file implied the
trail push was conditional on rerouteability; its sibling in the same folder
said correctly that a non-reroutable error is pushed first and only then
rethrown. The code pushes unconditionally and branches after. The two
applications now agree.

## Checked and clean

`cost-per-usable-economics`'s figures reconcile exactly against the tree's own
comment - the ratio, the percentages and the per-usable cost all hold, n=60
graded cells with method and grid named in the technique, nothing laundered
upward as a universal. `capability-to-vendor-plan` reads as tension with the
measured dev order until its own next bullet resolves it; left alone.

## Open leads

- **`sound-effect-generation` owes the dated application** for the omission
  sighting - it is that subject's module, so this worker correctly did not write
  it. Should cite the doctrine, the omission and the sole honouring, point at
  the amended outbound-door clause, and carry the in-tree positive control.
- **A `software-engineering` technique, on a second voice.** The general claim -
  *a default nobody sets is owned by whoever is furthest from the decision* -
  plausibly belongs with the chokepoint and contract subjects there, but one
  voice cannot place it. **Return when** a second independent tree, a vendor's
  own API documentation, or literature shows a documented doctrine defeated by
  an omitted request field. The media-generation amendment stands regardless,
  because it is an enumeration repair rather than a law.
- **Backfill witnesses bundle-wide.** 630 of 704 runtime-bearing applications
  are invisible to drift detection; `recruiting`, `civic-intelligence` and
  `grant-funding` are at 100%. Systematic pass, not per-subject dispatches -
  see [[standard]].

## 2026-09-17 - two dated facts, from `youtube:2CQwma8ZKNQ`

Touched by [[2026-09-17-muse-character-sheet-local]], a first-party build-walkthrough
about rendering character sheets locally. Both changes are in applications; no technique
or golden path moved.

- **`vendor-fact-ledger`: the open-weights license splits by model size.** The ledger
  carried one license for a whole consumer-GPU family. The primary says the 4B variant is
  Apache-2.0 and the 9B is non-commercial, so a routing plan reading the old line would
  send commercial work to the larger local model. Corrected inline and dated;
  `verified_on` deliberately not moved, because only this entry was re-resolved.
- **`capability-to-vendor-plan`: the local tier has a host-RAM ceiling.** The proof sized
  the local row on VRAM. The engine's own source (read on this machine, not taken from the
  video) caps pinned host memory at 40% of system RAM on Windows, higher on Linux, with
  only an all-or-nothing switch to disable it - about 26 GB on a 64 GB host and 13 GB on a
  32 GB one, before offloaded weights need their own RAM.

**Open here:** whether a layout reference and an identity reference imply *unequal*
authority, not merely distinct roles. `reference-role-map` declares roles; nothing found
states the weighting. Banked untriaged with its anchor rather than landed, because the
source's own evidence for it comes from the route it calls the less reliable of the two.

## Currency - 2026-11-06 (run shift-currency)

`process--vendor-fact-ledger` gained Later entries for Ideogram Vector, FLUX 3 Image Klein, Qwen-Image 2.1 and Krea 3, each read at the vendor, and "only true SVG" is scoped to 2026-08 at lines 31 and 47. `verified_on` not moved. Qwen-Image 2.1 is research-only. See `librarian/sources/2026-11-06-weekly-model-currency.md`.

## 2026-11-06 - `/shift`, cluster `film-preproduction-chain`

- Nothing landed in `resolution-as-stage-property`. Held: a motion draft approves the request and not the take, one voice, row `shift-film-draft-1`, with a noise control. Its "varies size, never shape" caught the plan's proof, which mixed aspects. See [[2026-11-06-film-preproduction-chain]].

## Currency - 2026-11-08 (run weekly-news-currency-1108)

`process--vendor-fact-ledger` gained a Later entry for GPT Image 2.6 Sunburst and Flare, read at the vendor from raw text. The 2.6 model pages document the Image API only and, unlike 2.5, do not name the Responses image tool. Token prices match 2.5. `verified_on` not moved. See [[2026-11-07-weekly-news-currency]].

## 2026-11-16 - `/deepen --loop 3` (run `filler-deepen-20261116d`, worker 3), first deepen

Round 1 landed. Rounds 2 and 3 were dry, so `dry_streak: 2` and the subject is saturated.
The wired tree was gravitone-gcloud at `fc26e172`, read-only during a scout night.

- **refusal-reroute-hop amended, golden path follows.** Two changes:
  - A short batch is a partial refusal. Keep what arrived, record the shortfall,
    and never re-route the whole request. Sources: tree `35ed3fb7` and the Vertex
    Imagen RAI page, which says filtered images are omitted and not charged.
  - Timeout and vendor failure re-route only once the abandoned attempt is known
    dead and its cost known. Sources: the tree's `reroutable` and `presumedBilled`,
    and Replicate's lifecycle page (a cancelled started job is charged).

  Refusal billing is now a ledger fact. The decision rules gain a
  moderation-strictness clause from the OpenAI image guide.
- **capability-to-vendor-plan amended, golden path follows.** A named-only list
  beside the plan: a vendor billed in another currency is reachable only by name,
  alone, with no fallback either way. Sources: the tree's `PREFER_ONLY` (three
  providers) and OpenRouter's pinned order with fallbacks disabled.
- **Applications.**
  - New `node--capability-to-vendor-plan`. It records the docstring drift at
    `types.ts:63-69` and the unreached-top interaction.
  - `node--refusal-reroute-hop` and `node--non-silent-elimination` re-anchored and
    re-dated. The latter records a stale offline probe that still expects qwen in
    dev recognize.
  - `node--unspent-budget-is-a-defect` re-stamped `node@24`, which clears the drift.
  - `process--capability-to-vendor-plan`: H3 licence re-checked. "blocked" became
    "excluded unless separately licensed". Its dates did not move.
- The golden path's technique list gained the missing `extraction-model-bake-off`
  entry. The omission predated this run.
- No new technique. Two `applied.md` rows are in the run's ledger fragment, both
  `simulation` / `better`.

**Open here:**
- `process--capability-to-vendor-plan` expires 2026-11-24 and
  `process--extraction-model-bake-off` expires 2026-11-25. Only the H3 licence was
  re-read.
- The router's dev plan still reads `agy` first, while the operator's main image
  engine is reached by name.

## 2026-12-10 - `/shift`, cluster `h3-runtime-and-two-stage-graphs`

- Currency: `process--capability-to-vendor-plan` gained a 2K-stage re-check. A third-party open
  replacement for the hosted 2K regenerate stage exists (768P draft to 2560x1440, partial re-noise,
  three refine steps), read at its card. "768p local ceiling" became "768p base, an open 2K refine
  exists, unproven locally". `verified_on` and `refresh_by` not moved; `refresh_by` stays past due for
  the rest of the file.
- Nothing landed in `resolution-as-stage-property`. Four repositories converge on a third promotion
  route between re-render and pixel upscale: enlarge the draft, re-noise part way, re-sample only the
  tail. Held as `draft-anchored-refine` until the held proof `shift-proof-h3-two-stage-refine` has a
  verdict at the final clip. The home is open: an amendment to § Promotion, or a technique carrying
  three rules (route, strength as the start noise level, reviewed channels held). See
  [[2026-12-10-hearmeman-minimax-template]].

## 2026-12-11 - operator verdict on `shift-proof-h3-two-stage-refine`

- The blind pick was arm c, the Flex adapter on its own tail knots over a 640x352 draft enlarged x2 in
  latent space. Every pair was below the 1.5x floor on the pixel measure declared before rendering (a-b
  1.16x, a-c 1.24x, b-c 1.45x). A finish measure chosen afterwards (2.24x) does not count.
- `draft-anchored-refine` is no longer held. It returns as a lead, because a pair below the floor may
  not author a landing. `resolution-as-stage-property` is unchanged. It reopens when a redesigned proof
  clears the floor. See [[2026-12-10-hearmeman-minimax-template]] § Verdict.
