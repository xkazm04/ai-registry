---
subject: video-assembly
domain: media-generation
last_touched: 2026-12-28
touched_by: shift
dry_streak: 0
---

# video-assembly

First note: [[2026-08-26-joyai-echo]] - /intake run 23. Subject predates the notes (forged 2026-08-19).

## State

12 techniques, 9 applications (node, process, python, react). The subject now owns a rule about a channel it cannot see: sound the model generates alongside the picture. The subject's posture is that a timeline is a document of record and a generated clip is a candidate held to the same bar as delivered footage. Two techniques took amendments in one run and they are related: both are places where the subject's rules assumed a *separated* pipeline.

## 2026-08-26 - /intake run 23 ([[2026-08-26-joyai-echo]])

- `generated-shot-sourcing` - **adjacency anchoring does not scale to a chain.** The technique called head-and-tail anchoring "the strongest structural defense against mid-clip identity drift"; that superlative is true per seam and false per sequence, because each link's reference is a generation rather than the original, so error compounds while every seam still passes inspection. Landed `pin the origin, roll the recent` with the two bounds a validator in the source asserts (pinned portion strictly smaller than the bank; rolling portion at least one full step wide).
- Strongest evidence of the run: the source implements that policy **twice, independently, at two altitudes** - a shot-level memory bank with its first slots pinned, and a per-layer attention cache with a persistent sink in a bounded window. Different mechanisms reaching one policy is the best available argument that the policy is about long horizons and not about either implementation.
- The consequence worth carrying: **pinning promotes early shots into permanent evidence.** Only accepted material is ever pinned, and the opening of a long chain becomes the most expensive review in the run - which contradicts the technique's own closing advice to generate rough and provisional while the picture is fluid. Written as the stated exception it is, not silently.
- `music-spotting-against-picture` - **when the soundtrack is not separable, spotting moves upstream.** A model emitting picture, dialogue, effects and score as one waveform removes every lever that works by adjusting levels. The music decision survives; its binding moment moves to brief time, addressed in shots rather than timecode, with ducking expressed as an instruction (weaker than an automated duck - verify on the returned clip).
- That amendment also breaks a neighbour's enumeration: `generated-shot-sourcing`'s keep / demote / strip options for baked audio all presuppose separability. Recorded on both sides with a pointer rather than duplicating the material.

## Open leads (banked, with return conditions)

- **Paired memory anchors on the modality that can be empty.** The source selects its audio memory window by maximum spectral energy and then picks the video frame from *that window's* time range - audio chooses the moment, video follows, because a frame is representative anywhere while a voice only exists where there is energy. Real, narrow, one implementation. Return when a second system selects cross-modal memory slots on an informativeness proxy rather than on position.
- Neither amendment has an application. Return when a connected tree runs a chain long enough for compounding drift to be measurable - the measurement is a comparison against the *origin*, not against the neighbour, and that is precisely the review nobody runs.
- Untriaged from the same source: a memory slot that records *why* its selection degraded (falls back to center selection on exception and writes the reason into the slot's metadata). Provenance-of-degradation; small, but the shape fits this subject's document-of-record posture.

## 2026-08-27 - /intake run 24 ([[2026-08-27-video-workflow-batch]])

- NEW technique `motion-plate-library`: the layout-reel/animatic split of traditional animation restored as a sourcing channel - appearance-free motion plates (flat, low-detail, cheapest tier) banked by motion class and restyled at use with the project's references. The plate is the asset, the bound render the disposable; live footage normalizes into a plate too. Sits beside generated-shot-sourcing, which keeps frame-exact continuity cases.
- Two amendments on `generated-shot-sourcing`: **extensions are briefed from the output, not the brief** (the accepted clip is the authority on what happened; the prompt-writer analyzes actual frames before writing the continuation; the clip wins conflicts with intent - 2 sources) and **the anchor imports its maker's texture** (an image-model start frame carries its smoothed finish into the whole clip; mint anchors from the motion model itself - still-subject clip, or a cuts-every-second brief that harvests an angle library; references over anchors when staging must stay free - the rung decision now carries texture provenance and staging freedom as costs, not just control as a benefit).
- The conditioning ladder is becoming this subject's spine: three of the last four findings here attach to it. If a fifth arrives, consider promoting the ladder plus its riders into the golden path body rather than accreting sections.

## 2026-08-27 - /intake run 25 ([[2026-08-27-video-workflow-batch-2]])

- NEW technique `storyboard-grid-conditioning`: the shot plan drawn as a numbered, textless panel grid and attached as one conditioning image - order is what prose loses first; text on panels leaks into shots as watermark-like glyphs; panel count follows beat density and legibility caps it. "Storyboard" had zero prior art corpus-wide before this run.
- `generated-shot-sourcing` took three more riders: **the moving reference** (a clip as conditioning; whole-previous-clip continuity carry beats tail-frame anchoring for mood-bearing scenes; external choreography transfer is mandatory-scoped and trimmed to the exact span), **the import is also the lever** (grade the reference stills before animating - the constructive corollary of run 24's anchor-texture hazard, cross-run convergence one day apart), and **dialogue is a duration claim** (performance-pace seconds; split dialogue-heavy beats at brief time).
- The promotion flagged yesterday is now due: the conditioning ladder carries five riders across two runs (extension-from-output, anchor texture + lever, moving reference, dialogue duration) plus two sibling techniques (motion plates, storyboard grids) that are really conditioning channels. Next structural pass on this subject should rebuild the golden path around a widened ladder - conditioning channels as the spine - rather than accreting a sixth section.

## 2026-08-27 - /intake run 26 ([[2026-08-27-video-workflow-batch-3]])

- `generated-shot-sourcing`: rung-3 construction rule - **paired-panel anchors**. Separately generated head/tail frames disagree about everything unpinned and the model glitches reconciling them; both anchors as two panels of one image, split. One still instead of two, nothing to reconcile.
- `motion-plate-library` got its **first corroboration** (independent creator, one run after forge) and a fourth source: the built previz - LLM-driven 3D blockout with meter-exact numbers, viewport render as the plate. Building is the only source where motion is exact rather than sampled.
- `storyboard-grid-conditioning` third independent author, and a new section: boards chain (N+1 conditioned on N), panels repair (identity re-stated), the panel count is a pacing contract on the clip cap.
- Ladder-promotion pressure now at six riders; the note from run 25 stands and strengthens.

## 2026-08-27 - /intake run 27 ([[2026-08-27-video-editing-batch]])

- NEW technique `cut-compiled-from-source` (9th): the timeline-as-document doctrine taken to its strongest form - the edit authored as a declarative composition and compiled, promoting partial-regeneration-seams' symbolic-source escape clause to an authoring decision. The payoffs: source edits (byte-identical by representation, not by audit), scoped style swaps, edit styles as standing contracts, and a critique pass that reads interval arithmetic instead of watching pixels. Boundary: the footage inside clips stays pixel-land.
- `derived-turn-markers` gained the voice-led derivation source: the word-timed transcript as the reference frame captions, overlays, cut points and highlight selection derive from. Three independent authors in one 4-video batch.
- The subject is now 9 techniques and its center of gravity has shifted: conditioning channels on the sourcing side, compiled-source on the assembly side. The golden-path rebuild flagged twice is now overdue - next structural pass should reorganize around sourcing channels / assembly source / lanes+honesty.

## 2026-08-28 - /intake run 26 ([[2026-08-28-gemini-omni-1-1-flash]])

- **Run 25's own wording corrected one day later, by the vendor it was describing.** The moving-reference amendment landed "continuity carry" as extending from the *whole previous clip*; the platform's API documentation says the model uses **the last 10s** of the clip. The carry is a bounded window **off the tail**, not the artifact - and the announcement that prompted the check said only "up to 10 seconds of prior context", which is compatible with sampling from anywhere. The mechanism was in the docs, not the marketing, because *which* ten seconds is not a selling point.
- New section on `generated-shot-sourcing`, **the extension channel has bounds of its own**: two platform numbers define the channel (window depth, cumulative ceiling) and neither is stable - one platform's window moved from the final second to the final ten in a single release, on a parameter no caller sets, so a sequence reads as continuous or as a series of restarts depending on a version nobody wrote down. The window is a **versioned fact for the vendor ledger, beside the rate card**.
- Three consequences, each anchored in material the subject already owns: what has scrolled out of the window must be **re-supplied, not trusted** (chain drift arriving one level down, answered by pin-the-origin-roll-the-recent); the chain's **cumulative** ceiling means extension does not lift the clip cap but re-denominates it - it buys a larger unit to place the seam between, and a chain run until the platform refuses has let the ceiling choose the cut; and the **increments are quantized while authored durations are not**, so derived durations (beat gap, narration span, music cue) are paid at the timeline in a trim the technique's own decision rules already name as discarding the tail the model composed toward.
- Also corrected in the same file: the moving-reference trim rule moved from **economy to obligation**. It read as "the cheapest edit in the pipeline"; references cap hard (3 clips of 3s on this platform), tight enough that a reference is a *sample* of the material. An unstated span is chosen by the platform, and **a span nobody chose is not a scoped reference however carefully its negative scope was written** - which bites hardest on choreography transfer, where the surviving seconds are the whole instruction.
- Catches, all three where this subject is **ahead of the vendor**: rung-3 head-and-tail anchoring (the corpus carries the mid-clip glitch and the one-cloth rule; the announcement demonstrates the feature and states neither), baked-in audio, and the cheap draft tier (owned by `resolution-as-stage-property` next door, including the true-upscaling-over-re-sampling preference I briefly and wrongly believed was missing).
- **The structural debt flagged on 2026-08-27 is now overdue, and this run made it worse.** That note said the conditioning ladder carries five riders across two runs and the next pass should rebuild the golden path around a widened ladder "rather than accreting a sixth section". This is the sixth section. The content is right and the shape is not; the widened-ladder rebuild is a `/deepen` job on this subject and should be dispatched before the next intake lands here.
- No application. The operator named a consumer project in the dispatch and then declined the row at triage, so no tree was modified. The assessment is banked in the source note: that project's plan generates one clip per frame at a duration **derived from the script's beat gap**, which a quantized 10s extension step cannot express - so the release's headline feature is the one it cannot use, and the cheap draft tier is the one that confirms a decision it had already made. Return when that plan's P3 (multi-shot scenes) is built, where the extension bounds start to bind.

## 2026-08-28 - /intake run 35 ([[2026-08-28-media-generation-batch-4]])

- **The structural debt flagged on 2026-08-27 and marked overdue on 2026-08-28 is now worse, and this run is the reason.** That note said `generated-shot-sourcing`'s conditioning ladder carries riders accreted across runs and that the next pass should rebuild the golden path around a widened ladder rather than adding another section. This run added **two** more. Both are correct content in the wrong shape, and the shape is now the subject's dominant problem. **Dispatch the `/deepen` ladder rebuild before any further intake lands on this subject.** Second consecutive run to say so; first to make it worse.
- `generated-shot-sourcing` gained **rung 3 over an exact graphic**. The paired-panel rule assumes a photographed world where two anchors differ by a camera; a designed graphic (map, chart, board, diagram) has *exact* identity, so a motion model re-synthesises the artwork every frame. That is not the drift the rung resists, it is destruction, and no adherence setting reaches it because the model was never holding the graphic. Landed the authored-diff chain: base state, each later state minted from the one before with a single named addition, states handed over in order. The chain must be cumulative rather than radial or state 3 disagrees with state 2 - the paired-panel failure through a different door. Mechanism boundary: head-and-tail takes exactly two frames, so three or more states fall off it onto ordered references. Ceiling stated: a graphic that must be *right* is composited from a deterministic render, not sampled.
- `generated-shot-sourcing` gained **a third cost of a frame anchor**. The file priced two (staging freedom, imported texture); this is over-pinned *motion*. A frame is one phase of whatever moves, and for cyclic movement the anchor fixes where in the cycle the subject is - pin both members of a symmetric pair and no phase is left to infer, so the figure translates instead of walking. Pin one, mid-stroke, counterpart out of frame. General form: an anchor carries the pose the shot opens on, not the mechanism the shot depends on continuing.
- **Method lesson, recorded here because this is where it happened.** A candidate (the video reference carrying motion state a still cannot) was triaged as a real gap because the conditioning ladder enumerates four rungs and video is on none of them. The file owns it in full two hundred lines later under "The moving reference", with the continuity-carry / choreography-transfer split and the trim rule. **An enumeration near the top of a long technique file is not the file's coverage** - and this file is long enough that its own opening enumeration reads as a boundary it is not, which is the ladder debt surfacing as a triage error rather than as a reader complaint.
- Catch: one soundtrack laid across the whole edit with per-clip generated music stripped. `music-spotting-against-picture` next door **contradicts the source and is right** - a cut that is 100% scored has usually not been spotted at all.
- No application. No tree was opened this run.

## 2026-08-31 - /intake run 28 ([[2026-08-31-3d-documentary-ai]])

- `generated-shot-sourcing` gained **rung 3 across two worlds: the pair stops being a move and becomes a cut.** The ladder's rung 3 carried an explicit denial - "the two anchors must be cut from one cloth", because separately generated head and tail frames "disagree about everything the prompt did not pin" and the model "breaks visibly in the middle of the move". A tutorial source paired a head anchor with a separately generated plate of a *different room* and got no break: the clip covered the anchored space and then hard-cut to the referenced one. Past some threshold of difference the pair stops reading as two views of one scene and reads as a **scene boundary**, which the model renders as an edit. The denial was right about the middle case and over-reached into a third one.
- **The finding is the denial hunt working exactly as Phase 6 describes it** - *where a subject explicitly denies a symmetry, check whether it denied too much.* It is worth recording how invisible this was to the source's own emphasis: the creator narrates the two-world pair as a nice cinematic moment and moves on in nine seconds. He does not think it is interesting. It is *this corpus* that had a rule forbidding it. A source that contradicts a denial without noticing is the cheapest high-altitude finding available, and no triage that ranks candidates by the source's confidence will ever surface one.
- The amendment states the cost rather than just the affordance, which is what keeps it a technique: **the cut lands inside the clip, so the assembly does not own it.** That is this file's own "a seam left to land wherever the cap fell is a cut nobody made", arriving through a door the clip-cap section does not watch - the cap section assumes every cut is a seam *between requests*. Discriminator written in: *does the assembly need to own this cut point?*
- **Application, `simulation`, verdict `better`** ([[2026-08-31-3d-documentary-ai]]). The consuming tree has no video generation anywhere, which made it the wrong place to test the affordance and an unusually good place to test the cost. Three cases from its shipped project: the act-two marker is derived by scanning the scene list and accumulating durations (a merged two-world clip moves it or erases it and the scan returns null); the only readiness signal is a per-scene null picked-frame (a clip spanning two scenes leaves one permanently unpicked while its footage exists); the sync bench carries one offset per clip and cannot move a cut inside one. Each prediction names its falsifier.
- **The structural fact is the better half, and nobody designed it.** That tree could not have been built to say anything about anchor pairs - it makes no motion requests at all. It demonstrates the amendment's cost anyway: one picked frame per scene, one span per clip, one offset. **A clip containing its own cut is unrepresentable there.** The assembly owning every cut is not a policy that project chose and could revisit; it is a shape.
- **THE STRUCTURAL DEBT IS NOW THREE RUNS OLD AND THIS RUN MADE IT WORSE AGAIN.** 2026-08-27 flagged five riders and said the next pass should rebuild the golden path around a widened ladder "rather than accreting a sixth section". 2026-08-28 added the sixth and called it overdue. **This is the seventh, and the file is now 444 lines across 13 sections.** The content of each rider has been right every time and the shape has been wrong every time - which is precisely the pattern the method says stops being a lesson and becomes a rule at three sightings. The rung ladder is no longer a ladder; it is four rungs plus five special-case subsections hanging off rung 3 alone (one cloth, exact graphic, two worlds) and three more off frame anchors. **Escalate: this is a `/deepen` job on `video-assembly` to rebuild the ladder as a first-class decision structure, and intake should stop accreting onto this file until it happens.** A run that finds an eighth rider should bank it as a lead rather than land it.



## 2026-09-04 - wan2gp (intake)

One amendment to `generated-shot-sourcing`, on the **derivation topology of a series
of conditioning images** — found by reading the technique for its unqualified
sentences rather than for its gaps.

The exact-graphic section says to mint each state from the state before it, and warns
that "state 3 derived from state 1 disagrees with state 2 about everything the prompt
did not pin". That is true, and true for a reason the sentence does not carry: those
states **accumulate**, so state 3 cannot be reached from state 1 without re-specifying
state 2's addition. Most anchor series do not accumulate — a set of end-frame anchors
or keyframes are independent variations on one subject — and for those the chain stops
being the route to the content and becomes a pure drift pump, which is the same
failure "adjacency anchoring does not scale to a chain" already names one level up.

The discriminator is now stated (*does each state need what the state before it
added?*), and the three topologies this subject holds — chain, star, and the pinned
bank it already owned — sit in one table. They **compose along a pipeline** rather
than competing: still anchors minted star from one graded master, clips between them
conditioned by the pinned bank, which still has to carry the origin because moving
picture must also follow what just happened.

**The apply step corrected this amendment, and that is the note's real content.**
Applied to a fleet studio that mints frame plates: the tree was **already a pure star
and nobody designed it that way** — references are memoized per *theme*, not per
frame, so no path exists along which one frame's error reaches another. The defect
was the property the star silently depends on. Its selector took the *newest* four
approved proofs from a pool of up to fourteen, so the founding proof left the
reference set at approval 5 of 14, and late frames in a sheet were judged against four
references sharing nothing with the four the theme was founded on.

Pinning the founding proofs fixed that (5/14 -> 14/14, shipped). But the experiment's
**second** measurable came back unchanged — 14 distinct masters in both arms — and
that is what corrected the corpus: **origin retention and master stability are
different properties, and the bank rule buys only the first.** The amendment now says
so, and names freezing the reference set per series as what would actually deliver
stability. A verdict-only harness would have returned `better` and left the
overclaim standing.

Neighbour note: `character-identity-continuity` explicitly "stops at the cut and
hands over" to this subject for sequence-scale drift, and this amendment lands on the
handover itself — the topology governs how the *anchors* are minted, which is shot
sourcing, not conditioning-within-a-generation. No edit was made there.

## 2026-09-07 - rung zero on the conditioning ladder ([[2026-09-07-grimstone-opening-cinematic]])

`generated-shot-sourcing` gains "Rung zero: the still that is moved, not generated" under
the ladder. Every rung shared a premise the ladder never stated - a generation is made -
and the rung below text-only is the accepted still under an editor move: the most
controlled rung, not the least, because nothing in it is sampled; what it cannot give
(parallax, atmosphere, life in the figures) is the only reason to climb, and leaving it
opens the performer channel. Source: a practitioner's storybook opening that left rung zero
because the zoom "felt static" and paid at rung two in figure-stillness re-rolls. Applied to
gravity as a simulation over three real cases; the tree is rung zero by construction and
says so (`frames.ts:88-90`), and the structural fact is that the decision to generate at
all is made there by the absence of a renderer - a missing field, named in the extended
`react--generated-shot-sourcing` application. Boundary: the figure-stillness half lives in
`cinematic-language/performance-direction` (same run), not here.

## 2026-09-08 - the cap moved, so the binding constraint moved ([[2026-09-08-seedance-prompt-showcase]])

`generated-shot-sourcing` gains "When the cap stops binding, the beat floor starts" under
the clip-caps section, and `process--generated-shot-sourcing` moves to `verified_on:
2026-09-08`. A frontier model now renders 30 s in one pass with no stitch, which retires
the ledger's ~10 s / 15 s / six-stitched-shot reading but **not** the technique's rule -
that rule was written cap-agnostic and survives the number changing, which is worth
recording as evidence the forge got it right. What the cap moving does change is which
constraint a brief collides with first. Under a short cap the arithmetic was
self-policing: a ten-beat brief was visibly too big and failed before any spend. At 30 s
the request accepts it, divides, and the division is invisible until the render returns -
so the floor replaces the cap, and the amendment adds where the floor may come from (the
content's own duration claim, never a pace band measured on longer cuts) and the rule that
a pipeline resolving the collision must say which side gave.

Converges inside the bundle with `creator-voice-and-tone/delivery-rate-budgeting`, which
reaches the same floor-not-ceiling structure for a narrator's words and already states the
matching rule ("must never shorten the chain - and the tool should say which of the two it
is doing"). Two subjects, different material, one rule; that convergence is the row's
corroboration and it cost no fetch.

Applied to gravity at a seam **chosen to falsify** - the shot decomposition, where
`shots.ts:529` computes `holdS = beatS / n` - and the falsifier caught it twice: the tree
declares a measured `FLOOR_S` and caps the count by it before dividing (clamp reachable in
1 of 400 probed pairs, known-positive asserted), and it derives beat counts from a script
clock rather than letting an author enumerate them, prompting one shot per request. Verdict
`unmeasurable`; the corrective is what that tree already is, arrived at independently. The
refutation was the useful part: it relocated the exposure from long durations to **the
enumerating surface**, and the return condition was rewritten as a shape rather than a
number. Recorded in the extended `react--generated-shot-sourcing` application.

Boundary: the untriaged row about a delivery surface setting the top resolution rung
belongs to `generative-provider-routing/resolution-as-stage-property`, not here, and was
not landed - it is banked with its anchor in the source note.

## 2026-09-09 - [[2026-09-09-blender-previs-to-video-reference]] - /intake round 46

A thin second-hand video review (879 words) that authorized nothing and located a real
split anyway. Its premise - block the shot in 3D, feed the grey-box render to a video
model as a motion reference - is covered clause by clause in `motion-plate-library`, which
already names a built previz as a plate source. Four of nine rows were catches.

The finding is the subject disagreeing with itself. `motion-plate-library` says **the plate
is the asset and the bound render is the disposable**, and lists a built blockout among its
four sources; `cut-compiled-from-source`, one file over, runs the opposite inversion for the
assembly layer - compile from a composition, the render is disposable by construction. The
doctrine was already in the subject and had never reached one stage upstream, because the
library discipline was written for **sampled** plates, where no upstream representation
exists. Landed as an amendment (`## When the plate was built, the scene is the asset`) and
one new decision rule; written as an append, so every prior sentence stays true.

Applied to gravity at a seam **chosen to falsify**, and the falsifier fired usefully: the
studio's six preset plates pin a seed, a size, a frame rate and an engine, so they *are*
reproducible and the claim as first drafted was wrong. The corrected claim is the one the
amendment carries - a sampled plate is reproducible, never **editable**, so "the same move a
third slower" is a fresh roll rather than a change. Paired arm over the same six plates,
instrument asserted first: the tree's own authored-clip predicate passes 6/6, the
technique's magnitude demand 0/6. Structural fact nobody designed: composition is typed to
four numbers per element and motion sits beside it as free text, and motion is also the only
dimension with no renderer.

Second independent reading of the same file the 2026-09-07 run reached from
`generated-shot-sourcing`; two sources, one seam, different findings.

Boundary: the lead about a 3D authoring tool hosting the assistant connector, with vendor
selection exposed at the point of authoring, belongs to `generative-provider-routing` and
its caller-names-capabilities rule - not here. Banked with its return condition in the
source note.

## 2026-09-16 - /intake hyperframes ([[2026-09-16-hyperframes]])

- New technique `seek-stable-composition-authoring`. `cut-compiled-from-source` argued
  *why* to compile the cut from a declarative document and then treated the compile as a
  black box - "the seams are the renderer's problem". That is true of edit seams and false
  of **chunk** seams: the compile is reproducible only while every frame is computable from
  its own index, and the moment the renderer enters out of order (a worker, a resume, a
  scrub) any value captured when an animation *started* becomes a second input. A missing
  stage at the point the subject's own doctrine hands off, found by walking the pipeline
  rather than by slug overlap.
- **The discriminator is the second writer, not the relative value**, and that is measured
  rather than quoted. Paired arms at the timeline layer: a relative value with a second
  concurrent writer diverged on 45 of 90 frames between a sequential walk and two workers
  splitting at the midpoint (seam step 26.67 against a normal 1.67); explicit endpoints gave
  0 of 90; and the **control** - a single-writer relative value - also gave 0 of 90. The
  control holding is what earns the rule its narrow form; a looser "avoid relative values"
  would have cost expressiveness and bought nothing.
- The safe-looking path is the one that hides it: preview, a single-process render and a
  test that plays from zero all travel the one route on which the defect cannot appear.
  That is `unmeasured-is-not-pass` aimed at the author's own eyes, and it is why the
  composition half is worth gating statically instead of watching the output for snaps.
- **The fleet seam widened the source's rule.** The source's analyzer flags a relative
  operator (`+=`) with a second writer. systedo-case's rank-climb demo has a second writer
  and no relative operator at all - it animates to an absolute target from wherever the
  value currently sits, which is implicit in exactly the same way, and a checker written to
  the source's rule would pass it. Replay travelled 33% of the rank climb and 40% of the
  visibility climb a first run travelled; shipped `b95a43a4`, floor declared first and held.
- Structural fact nobody designed: the source enforces one invariant at **three** altitudes -
  composition analyzer, runtime drawing backend, encoder frame placement - and each refusal
  is written up locally in its own platform's deployment guide, never as a doctrine. It is
  only visible from outside, and it is the evidence for the technique's last decision rule.
- Boundary recorded, not landed: the same root rule sits in game-production's
  `per-cell-seed-derivation-for-order-independence`, whose "when not to use it" excludes
  deterministic evaluation - which this run's measurement refutes, since there is no
  randomness anywhere in it. Out of the run's declared domain; banked as a lead with its
  return condition in the source note.

### 2026-09-22 - `/intake` intake-kqP09, one render-proven section (source: [[2026-09-22-h3-timeline-extend-bridge]])

generated-shot-sourcing gains *A clip pinned at both ends is paced by the model, not by its span*. The ladder's rung 3 said the model "interpolates a motion path" between head and tail; a render pair on a local first-and-last-frame model said it does not interpolate evenly. Surplus span is spent holding the first frame and then snapping (3-4x the median step), and the operator chose the travel-sized span 2/2 blind over a discrimination ratio the gate had refused (1.16x). The source's own claim, that too short a span makes a bridge cut, **did not reproduce** for a small travel: a split 1/1 at 0.88x, recorded as unmeasurable. A corrected premise worth keeping: the practitioner located a real span failure and put it on the wrong side. Not landed: that an arrival needs the end-frame channel and a mask alone will not converge (never rendered; lead with a named instrument). Banked beside it: the tail's momentum outvotes the prompt (cut back before extending), the window as a subtrahend of each call's kept seconds, and keeping the pre-decode state with the clip. The last one has its home-if-landed in review-iteration-loops' stored-original rule. Director error recorded: one triage question was asked across two differently shuffled pairs and had to be re-asked per seed.

### 2026-10-04 - `/intake` intake-1004-wipj, one technique from a corrected premise (source: [[2026-10-04-video-edited-itself]])

New technique *The alignment names its text*, with `process--alignment-names-its-text`.
The source - 496 words, the thinnest this skill has mined - claimed cues fire from
returned **word** timestamps, and `derived-turn-markers` already owns that claim more
fully ("the stat card fires when its figure is spoken"). The landing is what the source
got wrong, confirmed against two vendors' own references in-run: the payload in one
engine family is **per character**, so a word is a grouping the consumer computes; and
the response carries **two** alignments, one indexed to the authored text and one to the
normalised text the engine actually spoke. Normalisation is a rewrite (`$1,000,000` ->
"one million dollars", ten characters becoming twenty), so the two agree up to the first
expanded token and nowhere after it.

- **The failure signature routes the diagnosis away from the cause.** Error is zero at
  the head and grows *in steps at the expanding tokens* - close enough to the profile
  `drift-correction` names as rate mismatch that its prescribed remedy, conform the rate
  at the source, is a correct diagnosis of the wrong system. The discriminating test is
  the error's shape between anchors: stepped-then-flat is an index space, smoothly
  growing is a rate.
- **`derived-turn-markers`' coincidence trap, one level lower.** A script with no
  numbers, currency or dates normalises to itself, both alignments are identical, and the
  pipeline that chose wrong passes every test it has. Worse than the original trap
  because the agreement is not even a number somebody could have checked. The regression
  needs a fixture carrying an expanding token, labelled with why.
- **Risk is asymmetric by engine family, which is the half the source could not see.**
  A word-boundary event stream reports word/punctuation/sentence granularity and offsets
  into the *input* text only - one index space, chosen for you. So porting a pipeline
  from that family to the character-alignment family silently converts a decision the
  engine was making correctly into a decision nobody is making.
- **Unapplied, with a negative seam search rather than a simulation.** Two projects
  declare the domain. The closer one is already structurally correct at its own
  granularity - scene times copied verbatim from the project's scene record, its own
  comment naming the defect it fixed ("a literal somebody typed next to a literal
  somebody else typed on the timeline") - but its voice lane is not synthesised at all;
  the vendor is wired for music only. Three real cases for the index-space claim do not
  exist, and inventing two would be the anti-pattern, so the row says `unapplied`.
- Phase 6b considered and ruled out with its argument, not skipped: the arms produce
  byte-identical audio and the observable is a signed offset in seconds, so the
  operator's blind "better" pick has nothing to discriminate that arithmetic cannot.
- Boundary recorded, not landed: `voice-io/engine-abstraction` models word-level
  timestamps as a boolean capability axis, which cannot distinguish "two index spaces,
  consumer chooses" from "one, engine chose" - a probe reports parity exactly where the
  migration risk lives. Cross-bundle; banked as a lead with its return condition.

## 2026-10-14 - /intake ([[2026-10-14-gatewai-framefields]])

- Three techniques landed from one code-first video engine: `verify-cheapest-artifact-first` (a ladder of artifacts ordered by cost, with a named defect class per rung, and the boundary that a cheap rung only stands in for the export for what it can reproduce, which covers effects that read the previous frame), `silent-defects-get-a-code-or-an-error` (fail on missing input; code and severity-grade everything that draws but not as intended; a character cap cannot see width), and `pinned-frame-notes` (feedback as a frame, a spot in fractions, a marked image and a done flag, stored as files).
- Applied once: the silent-defect technique found 11 of 21 overlay cases overflowing the safe zone in a fleet ad renderer; fixed and probed (ab-paired, not pushed).
- Untriaged: the stateful-effect exception to frame-index purity as an amendment to `seek-stable-composition-authoring`, scored 1/0/1. Its content sits in the ladder technique's cheap-rung section. Promote it if a second source states the exception for a different effect class.
- Open lead: a per-frame CPU cost table by model size from the same engine's skill (a dated fact). Return when a second engine publishes a comparable measurement.
- Two techniques have no application yet. Return when a connected project grows a render ladder or a review surface over a cut.


## 2026-10-21 - /intake, a sponsored video walkthrough ([[../../sources/2026-10-21-laziest-cinematic-ai-video]])

Gained `unreferenced-channels-resample`, the subject's first rule about a channel
nothing in it can see. The corpus **names** the voice channel - `reference-role-map`'s
own concern paragraph lists "whose voice speaks the line" among the ambiguities a role
map resolves - and then every rule, role and example in that file is an image.
`generated-shot-sourcing` § baked-in audio answers the *mix* question (keep, demote or
strip the sound a model shipped with a clip) and never the prior *identity* question:
whether it is the same voice as the last clip's. Found by the asymmetry hunt, not by
the source, which supplied only the occasion.

Render-bound, and it went to Phase 6b rather than landing on argument - its only
observable is the output's sound. Six arms on the local bench, then a seventh.

**The proof's first design was wrong and the gate caught it.** The pre-registered
discrimination floor was the untreated arm at a second seed, which came back 0.4432
against a between-arms 0.2671 - refused at 0.60x. The refusal was correct: in the
untreated arm nothing conditions the voice, so two seeds re-sample it wholesale, and
that number is not noise around the treatment, it IS the variable under test. A floor
has to come from a cell where the channel is held fixed by design. That cell - the
treated arm at a second seed - had never been rendered. One more clip, and the three
readings written down before it finished (20:15, against the render's 21:01; reproduced
in full in the source note, since the run's scratch is deleted with the run) and the run
author predicting the technique would fail.

It did not. Treated spread 0.0623 against untreated 0.4432, **7.11x**; the operator,
shown the two arms blind and asked only whether each sounded like one person twice,
picked the treated arm on consistency. Instrument and ear agree without having seen
each other. Verdict **better**, application `python--unreferenced-channels-resample`
(server 0.42.1 / Python 3.14.8, witnessed from the running status endpoint).

Two results constrain the technique rather than confirming it, and both are in the
file. The same prose voice direction was in **both** arms and pinned nothing - a
description names a class, not an instance. And the reference pins *stability without
likeness*: distance from each output to the attached sample was identical across arms
(0.210 either way), so the sample is an anchor repeated on every call, not a target the
model imitates. A pipeline grading a candidate sample for likeness grades the wrong
property.

### Still open

- The cross-beat axis - the one production actually buys - is directional only
  (0.2973 untreated / 0.2158 treated) at n=1 and is **not** established. Every cell in
  this proof is a single render, so the mechanism exists and is audible, and nothing
  here prices it. Return with repeated seeds per cell and a multi-beat sequence before
  any effect size is quoted.
- `reference-role-map` still models no non-image reference. The one-bullet amendment -
  an attached voice sample gets a role line and a negative scope exactly as a
  choreography clip does - was left unlanded this run because it is one sentence in a
  neighbouring subject and the run already held the content lock once. Carry it.
- The operator's own observation that one untreated take had the clearest sound of the
  four is recorded as a trade in the technique. It is unmeasured: the instrument reads
  register and spectrum, not intelligibility.

## 2026-11-06 - `/shift`, cluster `film-preproduction-chain`

- `process--generated-shot-sourcing`: two dated bullets, published spend records and a hosted connector that is no spend control. `verified_on` not moved, because the sheet's older citations were not re-resolved.
- A tail screenshot goes to the text model and the video is the generator's input, as "An extension is briefed from the output" already says. Recorded as a catch. See [[2026-11-06-film-preproduction-chain]].
- Corpus split left open: "the mix cannot be fixed downstream" against separation used on mixes. Needs a separator on disk and a listening pair.

## 2026-11-06 - `/shift`, cluster `reference-artifact-for-identity-and-motion`

- `process--generated-shot-sourcing`: four dated bullets: one local node's moving-reference mechanics read from code, a vendor's real-face rule against a host selling filmed input, a hosted motion tool's page, and a third spend record. `verified_on` not moved.
- Nothing landed in `generated-shot-sourcing` or `motion-plate-library`. Separating body from camera dropped to 1/0/1: its convergence was struck, because the host runs the vendor's model, and it is render-bound. Rows `shift-ref-camera-1`, `shift-ref-swap-1`. See [[2026-11-06-reference-artifact-for-identity-and-motion]].
- `motion-plate-library`'s "need not match the silhouette" is now on trial for changes of class. A verdict decides whether it needs a limit.

## 2026-11-06 - `/shift`, cluster `editable-source-over-rendered-file`

- `process--generated-shot-sourcing`: two dated bullets, a hosted connector driving a local motion editor (vendor page, skill files not read) and a self-reported spend record. `verified_on` not moved.
- `cut-compiled-from-source` not changed: its "stops being a discipline to audit" is true of the document and not of the frames, which is a rewrite and a proposal in [[2026-11-06-editable-source-over-rendered-file]]. Frame-order differences wait on `shift-editable-b17-revision-bench` for `seek-stable-composition-authoring`.

## 2026-11-11 - /harvest backlog 3-060 + 3-061 ([[../../sources/2026-09-04-wan2gp]], /shift filler)

`window-plan-validation-is-asymmetric` landed (blind-ab, better), the 3-061 clause only: a generation-window plan longer than its target is reported with its predicted total and runs; a plan in which a window would receive zero frames is refused; nothing trims trailing windows to fit. One probe, a sliding-window music-clip planner with a trim-from-the-end loop; both arms held segment-on-the-master-clock and drift-correction. Asymmetric validation A 6, B 3 of 6 (every arm-B run said raise in both directions). The overlap-is-conditioning accounting (3-060: a window's stated duration is its contribution, overlap generated in addition) tied at the ceiling, A 6, B 5, and did not land. Floor (keep overlap conditioning and track-map durations) A 6, B 4; controls held.

## 2026-11-19 - `/shift`, cluster `multi-clip-continuity-carry`

- `process--generated-shot-sourcing`: two dated bullets read from the local H3 node's code at one pinned commit: a start frame rides beside the references in one call, and a reference clip's soundtrack takes `<Audio 1>` and moves standalone voices up; `ref_image_size` `max` is the only route for a large still's pixels, capped at a 2,048 px short edge, with its token price. Landed in a follow-up after a sibling's claim deferred them. `verified_on` not moved.
- Nothing landed in `generated-shot-sourcing`: the tail-frame seam residue, state written as text, and the moving reference against its tail frame wait on `shift-replica-mccc-dialogue-carry`. See [[2026-11-19-multi-clip-continuity-carry]].

## 2026-12-10 - `/shift`, cluster `video-prompt-collections`

- `process--generated-shot-sourcing`: a Wan 3.0 row from the vendor's beta post and a ComfyUI partner post (30 s in one pass, multimodal inputs, no weights published), and a dated note on the Wan 2.6 / 2.7 row: the vendor's Hugging Face org lists nothing past the 2.2 line, so "open" is unconfirmed there. `verified_on` not moved, because the sheet's older citations were not re-resolved.
- Nothing landed in `generated-shot-sourcing`. The leads on per-cut screen direction and on continuity inside one generation wait on `shift-replica-vpc-seven-cut-fight`: one H3 generation against board-first per cut. See [[2026-12-10-awesome-wan-3-0-prompts]] and [[2026-12-10-awesome-hailuo-prompts]].

## 2026-12-10 - `/shift`, cluster `h3-long-take-segment-carry`

- `continuation-level-matching` (new technique, 3/0/2): a continuation conditioned on decoded frames comes back off-level, and in a chain the offset compounds while every seam matches its neighbour. Grade every frame on the static region (a clip anchor's drop is a sink over a second or two, not a step), hand the next link graded frames, check each link against the origin, make conversions exact, and rule out per-decode audio normalisation before blaming the model for a level step. Two independent node packs plus gravitone's 11-23/24 chains; the miner's "never fit the neighbour" was struck, because gravitone's operator-confirmed path fits the graded neighbour and its 8.3-level sink was a lossy RGB round trip. Golden path: the technique in its list and one paragraph under "Loudness is delivered to a number".
- This answers the 2026-08-26 open lead above ("the measurement is a comparison against the origin, not against the neighbour") with a chain long enough to show it, on level rather than identity. `generated-shot-sourcing` is untouched; the technique says that a pinned reference does not stop a per-link level bias.
- `process--generated-shot-sourcing`: a dated bullet answering the 11-19 bullet's "unmeasured": the reference checkpoint follows a frame-0 guide; only frames on 17k of a carried clip come back as handed, because the video VAE encodes independent 17-frame clips. `verified_on` not moved.
- Held: the replica of a three-segment dialogue carry on the Front Row Job (operator drops of 11-19 and 12-01, quest closed 11-30). See [[2026-12-10-h3-master-extender]], [[2026-12-10-h3-long-videos-node]], [[2026-12-10-minimax-h3-pro-nodes]], [[2026-12-10-hawk-h3-director]].

## 2026-12-12 - /shift `qa-audit-and-segment-retake` ([[2026-12-12-kewang0622-ai-film]], [[2026-12-12-wind-comic]])

- New technique `join-measured-against-its-parts` (+3: a new technique, two independent repositories, both opened at the cited lines). A copy join writes every part under the first part's stream description and exits cleanly: a codec mix lost about a quarter of a film (120 s to 91.5 s), and an audio-rate mix played an 880 Hz patch near 958 Hz and grew an 8.000 s shot to 8.086 s. The method: probe every part before choosing the joiner, decode and encode once when anything differs, and count decoded frames and per-stream lengths against the parts afterwards, because a container reports its longest stream and a frame-rate filter pads a short part with a frozen frame. A person still watches the seams at speed; the count covers bookkeeping, not seams.
- Applied as experiment, better, on our own clips (CPU only): a copy join of one 32 kHz and two 48 kHz takes exited 0 with 222 of 222 frames and an audio track of 13.86 s against 9.25 s of picture; the decode-once join matched the parts exactly; a same-route control matched within one frame. A picture-only copy join of two sizes had the right length and 56 frames at an undeclared size. Survey: 0 of 535 clips on disk have a container longer than their picture by a frame, so gravitone's container probe in the music-clip assembler does not bite today; our routes do differ in audio rate (64 clips at 32 kHz, 343 at 48 kHz). Builder specs W-A8 and W-S1 in the notes.

## 2026-12-12 - /shift `openmontage-agentic-production-gates` ([[2026-12-12-openmontage-agentic-production-gates]])

- `next--silent-defects-get-a-code-or-an-error`: a dated section, applied as experiment, better. Our own after-render checks run as written on planted defects in a real approved film (46.3 s, 12 clips): the freeze scan caught 9 of 9 held frames at cuts inside motion and could not carry one at a cut out of a still shot, where the approved film already reports; the black scan named without parameters inherits a 2 s minimum and caught 0 of 2 black inserts, 2 of 2 at 0.1 s; the review door measures duration only. 9 of 12 as written, 11 of 12 with the minimum set, control unchanged. `verified_on` not moved.
- Held at +2 in the note: "a check that has never fired guards nothing" as an amendment to `silent-defects-get-a-code-or-an-error`. A boundary of the technique's class (the checks themselves), converging with earlier runs in other bundles; the source showed three inert after-render gates (a black-frame byte threshold below a black frame's size, a downgrade key nobody writes, status raised by phrases the violations never contain). Read beside `join-measured-against-its-parts` when it returns.
- Held at +3, render-bound: trim inside the motion (take the window where the clip moves, end before the settle, generate handles), as the CPU replica `shift-replica-omtm-trim-inside-the-motion` after the seven-cut verdict. Its voices disagree on whether an out-point may sit inside a move.
- Catch: the qingshan deep sweep's "no J- or L-cut in knowledge" is wrong; "Sound leads, picture confirms" in the golden path holds it.

## 2026-12-28 - /shift `code-built-nature-film` ([[2026-12-28-code-built-nature-film]])

- Nothing landed. Banked at +2 under the +3 bar: check each frame where it is rendered, and discard the process that failed (`cbnf-check-frame-where-rendered`). It is the half `silent-defects-get-a-code-or-an-error` leaves out: correct input, renderer state gone bad. One maker's code shows it; the second voice was struck because Claude models wrote both renderers and the checks differ. It returns with a voice from outside that family.
- Proposal, a rewrite: `verify-cheapest-artifact-first` says "do not render a video to look at motion", which a defect living only between consecutive frames would make false. The source inferred that defect and never watched it.
