---
layer: technique
type: technique
subject: retrieval
technique: evidence-class-picks-the-track
status: forged
laws: [unknown-is-not-a-value, failure-not-empty-success, silent-state-is-ungoverned]
shared_with: []
applied: simulation
ab_verdict: better
use_when: [one recording can be read as a transcript, an audio track or sampled frames at very different costs, an agent answers questions about a video from its captions alone, deciding when to pay for the denser read of an artifact, a cheap read returned a plausible answer to a question about what was shown or heard, a source note says nothing on screen was seen and still states what a clip did]
---

# The evidence class picks the track

One recording can be read several ways over the same timeline: a transcript,
the audio, frames sampled at some rate. Their costs differ by orders of
magnitude. The obvious policy is a ladder: read the cheapest track, and climb to
a denser one when the cheap read fails.

The first half holds. The second half rarely fires. **A cheaper track is not a
smaller copy of a denser one. It is a different channel, and it cannot fail on
a question whose evidence it never carried. It answers that question anyway.**
A transcript asked what a prompt on screen said returns the speaker's paraphrase
of it. Asked who spoke a line, it returns the line, and the reader infers the
speaker. Asked whether a clip kept music out, it returns the instruction that
said "no music". Each read bears on the question, so nothing reads as a failure,
and the ladder never climbs.

## The rule

Decide the track from the question, before any read.

- **Name the evidence class of each question.** What was said goes to the
  transcript. What was shown (on-screen text, framing, which mouth moves, a
  visible defect) goes to frames. How it sounds goes to audio: a music bed, a
  voice, a level. This is the same move as splitting a query by abstraction
  before the lanes run
  ([query-decomposition-before-the-lanes](./query-decomposition-before-the-lanes.md)),
  but here the split is by modality and the lanes are read one after another, by
  cost. They are not fused.
- **Default to the cheapest track whose class matches.** A question about what
  the speaker advises stays on the transcript. The denser track buys nothing
  there.
- **A cheap-track answer to a question of another class is unread, not
  answered.** Record it as unread and name the track that would answer it
  ([unknown-is-not-a-value](../../../../_laws.md#unknown-is-not-a-value)). A
  narrated description of the screen is a report of the frames. It is not a read
  of them. Keep it, and label it as a report.
- **The one failure a cheap track can show is a gap on the shared timeline.** A
  span with no transcript events (a finished film with no captions, a music-only
  section) can be located against the recording's duration. That is the only
  case where "escalate on failure" works as written. It needs the duration and
  the covered span recorded beside the transcript. A transcript stored as bare
  text loses this, and then even this failure is silent.

## Why the ladder is not enough

The ladder treats escalation as a fallback, and a fallback fires on errors. A
transcript does not err on visual questions. It returns words, and words are a
plausible answer ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).
A summarizing read of a client-rendered page fails the same way. It returns a
title and a short description, and the reader records the page as empty. A raw
read of the same page holds the figures.

The two policies also fail in opposite directions. Reading every track for every
question is correct and wastes the dense read on every question the transcript
already answers. Climbing only on failure is cheap and accepts the substitute.
Routing by evidence class gets both right: it stays on the transcript where the
class matches and moves where the class moves.

## What to record

For each question answered from a multi-track artifact, record the track that
was read and the class the question needed. When they differ, the answer is
written as reported or unread, never as found. A note-level "nothing on screen
was seen" is honest but too coarse, because it does not say which conclusions
rest on the missing track. Per-question provenance makes that visible
([silent-state-is-ungoverned](../../../../_laws.md#silent-state-is-ungoverned)).

## Measured

Simulation over three real source notes that read a video. Each note was scored
on one question whose evidence was in the transcript and two whose evidence was
not.

- **Cheapest track only:** 0 of 6 off-class questions handled.
- **The ladder (climb on failure):** 1 of 6. It climbed only on an uncaptioned
  span at the end of a recording, which is the timeline-gap case.
- **Evidence class picks the track:** 6 of 6, with no dense read spent on the
  three transcript-class questions.
- **Every track for every question** (control): 6 of 6, but it spent the dense
  read on all three transcript-class questions.

In the one note where the frames and audio were actually read, both dense reads
changed the answer. The prompt had said "no music", and the clip carried a
music bed. The speaker labels had a line in the right mouth, and the two-shot
showed a stretch where neither mouth moved. In the other two notes the dense
track could not be reached, so the off-class answers there are unverified, not
proven wrong. The authors had already marked them unread by hand.

## Where this stops

- When the cheap track is a true subset of the dense one (fewer frames of the
  same frames, a summary of the same transcript with a pointer back), failure
  is detectable and the ladder works. Counting how often the way back is taken
  is [escape-hatch-usage-as-the-safety-metric](../../tool-result-economy/techniques/escape-hatch-usage-as-the-safety-metric.md).
  This technique is about tracks that are different channels.
- It does not choose the frame rate, the transcription engine or the clip
  length at which a denser read pays. It decides which track a question goes to.
- When the denser track is out of budget, the rule does not license guessing.
  The question stays unread, with that track named as its return condition.
