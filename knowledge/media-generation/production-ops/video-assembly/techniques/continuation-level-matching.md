---
layer: technique
type: technique
subject: video-assembly
technique: continuation-level-matching
status: forged
laws: [unmeasured-is-not-pass, edit-do-not-regenerate]
shared_with: []
use_when: [a generated continuation is cut onto the take it continues, a chain of generated takes gets darker or quieter link by link, a level step appears at a join between generated segments, choosing what a continuation's colour or gain correction is fitted against, deciding whether the next link is handed raw or graded frames, deciding whether a level step at a join is the generator's fault or the pipeline's]
---

# Continuation level matching

A continuation conditioned on frames of an accepted take is meant to be
invisible at the join, and the conditioning holds motion and identity well
enough that the eye stops checking the one thing it does not hold: **level**.
A model conditioned on decoded frames tends to hand them back shifted. In one
production pipeline the model returned its anchor frame about 5.5 levels of
255 darker in every channel, a near-constant offset (slope 0.99). The same
model at a smaller size, in another run, returned single-frame anchors about
2 to 3 levels darker, six handovers out of six, all the same sign. The size of
the offset belongs to the setup and has to be measured; the sign held in both.
Unrepaired, it is a visible step at the join (6.1 levels against neighbouring
frames in the first pipeline), and in a chain it compounds, because each link
is conditioned on the darker one before it.

Three things decide whether a repair holds: what it is fitted to over time,
which frames the next link reads, and whether the pipeline itself is adding
error that the fit then mistakes for the model's.

## The shift is a sink, not a step

The obvious repair matches the continuation's first frames to the previous
take's last frames and applies that one correction to the whole
continuation. It works for a single anchor frame, where the drop is
immediate. With a multi-frame anchor it fails: the anchored frames come back
near level and the drop arrives over the next second or two (room level 51.9
at the first free frame, 49.2 by mid-take). A correction fitted in the join
window under-corrects everything after it; one take ended three levels dark
at 70 s. A community node pack shows the same symptom in code: after its
join-window match it lifts every later frame by a fixed few percent, a
constant standing in for a measurement.

So **grade every frame of the continuation, not the join.** Measure each
frame on the part of the picture the subject does not occupy (the outer
thirds and the top band of a locked-off frame), fit an offset per channel
against the reference level, and smooth the fitted values over about a
second so the grade does not flicker. Fix the slope at 1 unless the region
spans enough values to trust one. When the camera moves and the static
region changes, fit over the first seconds after the join and hold the
settled value. The join-only fit had done its job at the join (step 6.1 down
to 1.7 for a single-frame anchor); it was the second after the join that it
could not see.

## Hand the next link graded frames

A pinned reference does not prevent this. The pipeline above passed its
character sheet as a reference on every link, and the anchor still came back
darker: the bias is applied to whatever the link is given to continue. So the
drift that pinning the origin answers for identity is answered for level at
the link itself.

In a chain the order of operations matters more than the fit. If the grade is
applied only in the edit and the next link is conditioned on the raw take,
the chain keeps sinking: every link starts one bias lower, and the correction
the edit has to make grows by one bias per hop until a clamp, or the
grader's patience, stops hiding it. Cut the handover frames from the
**graded** take instead, and each link only has its own bias to correct.

The arithmetic is short. With a 5.5-level bias per link and a correction of
half the gap, clamped at 12.75 levels, a chain fed graded frames settles
within one link's bias of the origin (-5.46 at link 8), while the same
correction applied only in the edit leaves link 8 at -25.75. One community
builder puts its correction before the handover for this reason, and the
production pipeline above, working independently, cut every later link's
guide from the graded file.

## Hold every link to the origin

Whether the fit is made against the neighbour or against the first accepted
take matters less than it looks, as long as the neighbour was itself graded
and the pipeline is exact. The production pipeline fitted each link to the
graded link before it and held the base take's level over a seven-link
chain to the end. What it did not hold, before its conversions were made
exact, was the pipeline's own loss: each pass through raw RGB frames with
default conversions lost about a level and a half, the next link was fitted
to the darkened one, and the cut ended 8.3 levels dark by 2:14 while every
join still passed. A neighbour fit propagates every error upstream of it;
only a comparison with the origin shows the sum.

- **Check each link's static-region level against the first accepted take**
  at the join, about a second after it, and at its end. A link that passes
  only at the join frame has not passed.
- **Make every conversion exact both ways**, and tag every output with the
  same colour metadata as the generator's own files. One concat that mixed
  tagged and untagged inputs let the joiner convert the untagged links its
  own way and put back about 2.6 of the levels the grade had removed.
- **Keep the raw take beside the graded one**, and record the fitted
  values with the clip. A regrade from the raw is cheap; a regrade from a
  graded file stacks two corrections.

## Sound has a level step the generator did not make

Separately decoded audio segments can step in level at the join with no
fault in the generation. One common runtime divides each audio decode by
max(1, five times the decode's own standard deviation). Two segments of the
same held note step 1.6 dB at the join when their whole-clip deviations are
0.25 and 0.30, and 3.5 dB when one sits at 0.18 (below the threshold, left
untouched) and the other at 0.30. Material whose deviation stays under 0.2
is never rescaled. A dropped three-segment chain with join steps of 5.6 and
7.3 dB had decode deviations between 0.009 and 0.17, so in that run the
decoder was not the cause; the check is cheap, and it decides where to look.

- **Before blaming the model for a level step, decode across the join as one
  buffer, or match gain on the carried overlap**, which is the same material
  in both segments. If the step goes away, it was the decoder's.
- **A short crossfade hides a click, not a step.** A tens-of-milliseconds
  fade at the join leaves a sustained gain difference on both sides of it.
  Soften a louder entry and let it rise to its own level; never boost a
  quiet one at the seam, because a seam mask is not mastering.

## Decision rules

- When a continuation is cut onto its parent, measure its static-region
  level at the join, at about a second after it and at its end, because a
  multi-frame anchor's drop arrives after the join.
- Grade every frame against the reference level, smoothed over about a
  second, because one correction fitted at the join under-corrects a sink.
- Cut the next link's handover from the graded take, because a chain
  conditioned on raw takes adds one bias per link that the edit must then
  chase.
- Check every link against the origin, not only against its neighbour,
  because a neighbour fit carries every upstream error, including the
  pipeline's own conversions.
- When a level step appears between independently decoded segments, re-decode
  the pair together or gain-match on the overlap first. If the step goes away,
  it was the decoder's.

## When not to use this

A join that is meant to be a cut, a deliberate light change, or a grade the
scene asks for is not a level error: declare it and do not fit it away. Where
the subject fills the frame and no static region exists, a whole-frame fit
chases the subject's own changes; fit over the anchored frames only and hold
the value. A continuation carried as latent rather than as decoded frames
skips the pixel round trip; one measured latent-hold join showed no level
step beyond the take's own offset, so measure before grading it.
