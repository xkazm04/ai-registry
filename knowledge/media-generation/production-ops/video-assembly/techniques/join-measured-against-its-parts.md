---
layer: technique
type: technique
subject: video-assembly
technique: join-measured-against-its-parts
status: forged
laws: [acknowledgement-is-not-observation, unmeasured-is-not-pass]
shared_with: []
use_when:
  - joining generated clips, takes or segments into one file
  - a joined cut is shorter or longer than its parts, or plays at the wrong pitch
  - choosing between copying streams into one container and decoding and encoding once
  - a regenerated span is spliced back into a kept clip
  - a length check on a joined file passes and someone still sees a freeze, a size jump or a voice in the wrong key
---

# A join is measured against its parts

The fastest way to join clips is to copy their streams into one container
without decoding them. It takes seconds, it keeps the bits, and it reports
success on inputs it mishandles. The joiner trusts the first part's
description of the stream for the whole file, so any part that differs from
the first is written under the wrong description. The process still exits
cleanly, and the file still opens.

> **A clean exit from a join says the request was accepted, not that the
> picture and sound arrived. Measure the joined file against its parts:
> decoded picture frames, each stream's own length, and one stream
> description throughout.**

This is [acknowledgement-is-not-observation](../../../_laws.md#acknowledgement-is-not-observation)
at the last step of assembly. The exit code is the acknowledgement. The
decoded frames are the observation.

## What a copy join does to parts that differ

Two independent pipelines recorded this failure, each on a different
difference between the parts. A third case was measured on our own clips.

- **The codec differs.** One short-film pipeline's source clips came from the
  generator in one codec. A clip re-encoded to add a fade came back in
  another. The copy join printed a decode error, dropped about a quarter of
  the runtime (a 120 s film came out at 91.5 s) and exited cleanly.
- **The audio format differs.** A short-drama tool spliced a 44.1 kHz patch
  into a 48 kHz shot. The joiner declared 48 kHz for the whole track, so a
  test tone of 880 Hz played at about 958 Hz, and the 8.000 s shot measured
  8.086 s. The same pipeline had believed for weeks that its kept parts were
  untouched copies. In fact the cutting step had re-encoded them at a default
  quality.
- **Measured on our own clips.** We joined one 32 kHz take and two 48 kHz
  takes from different routes with a stream copy. The join exited cleanly
  and the picture held all 222 frames. The audio track ran 13.86 s against
  9.25 s of picture, because the 48 kHz parts were played as 32 kHz, slower
  and lower. The portrait frames of the second route sat inside a stream
  declared landscape. A copy join of picture only, from 1280x704 and 832x480
  takes, had the right frame count and the right length, with 56 frames at
  a size the stream header did not declare. A length check passes that file.

A control run on the same day joined two takes from one route, one encoder
and one settings file. It matched its parts to within one frame: 112 frames
from 56 and 56, with the container 32 ms long. A copy join is only safe when
the parts really agree.

## Why the file's own numbers do not show it

- **A container reports its longest stream.** An audio track padded to the
  planned length makes a file with missing picture look full length.
- **A frame-rate filter fills a short part with its last frame.** The output
  then has the planned frame count and the planned length, and a frozen
  stretch inside it. Check each part's picture length before the join, not
  only the joined file after it.
- **A concatenation can lose its frame rate.** On some builds the output of
  a concatenation carried no rate and fell back to 25 fps, so an 8 s shot at
  24 fps came out 199 frames. Pin the output rate after the concatenation.
- **A declared length is not a measured one.** Generated clips often run a
  few hundredths of a second over their nominal length. Compare a cut with
  the sum of its parts' measured lengths. Their declared lengths will be
  short by that much.

## The method

1. **Probe every part, then choose the joiner.** Compare codec, profile,
   picture size, pixel format, frame rate, time base, and audio rate and
   layout across the parts. Read them from the parts themselves. Never infer
   them from a file name or from the route that made the part. A copy join is
   allowed only when all of them agree.
2. **Otherwise decode once, conform, and encode once.** Put every part on one
   frame grid, scale or pad it to one size, resample its audio to the
   target's rate and layout, concatenate in one graph, encode at a visually
   lossless setting, and pin the output frame rate.
3. **Do not split the difference.** One pipeline tried copying whole groups
   of pictures and re-encoding only the frames at the boundary. It dropped
   the idea: frames from two encoders shared one stream description, and the
   timestamps ran backwards at the seam.
4. **Measure the result against the parts, and fail on a miss.** The joined
   file's decoded picture frames must equal the sum of the parts' frames,
   within one frame. The picture stream's length and the audio stream's
   length must each be within one frame of the plan. The picture size must
   be one value throughout. A mismatch is an error that names the part. A
   probe that cannot run is reported as unmeasured, not passed
   ([unmeasured-is-not-pass](../../../_laws.md#unmeasured-is-not-pass)).

## What the measure cannot see

This check keeps the cut's bookkeeping honest: the length, the frames and the
format. It cannot tell whether a join pops, whether motion eases to a stop at
a seam, or whether a mouth runs late. A file can pass every number here and
still cut badly. A person still watches the whole cut at speed before it is
called done, and the numbers sit beside that watch, never in its place
([verify-cheapest-artifact-first](./verify-cheapest-artifact-first.md) orders
the cheaper checks before that watch, and
[continuation-level-matching](./continuation-level-matching.md) covers the
level step at a join).

## Decision rules

- When parts can differ in codec, size, frame rate or audio format, join
  them by decoding and encoding once, never by copying streams. A copy join
  writes every part under the first part's description and still exits
  cleanly.
- When choosing a copy join, base the choice on a probe of every part. A
  file name or a route is not a probe.
- When a joined file is accepted, count its decoded picture frames and
  measure each stream's length against the sum of the parts, because the
  container's length is the longest stream's and a padded track hides
  missing picture.
- When a frame-rate filter or a pad feeds a join, check each part's picture
  length before the join, because the filter turns a short part into a
  frozen stretch that every later count accepts.
- When the join passes its numbers, still watch the cut at speed. The
  numbers cover length and format, not seams.

## When not to use it

When re-wrapping a single source into another container without cutting it,
there is no join to measure. When every part comes from one encoder with one
settings file, and a probe of each part shows they agree, a copy join is
correct and much faster. Run the after-join count anyway, because it costs
one probe.
