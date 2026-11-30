---
layer: technique
type: technique
subject: condition-tagged-line-tables
technique: bark-armed-by-the-beat-that-lists-it
status: forged
laws: [law-and-check-share-one-source, one-authority-per-quantity, unmeasured-is-not-a-pass]
shared_with: []
use_when: [reactive lines live inside a scripted mission made of ordered beats, a bark fires before the thing it talks about has been introduced, voiced lines are cut off or never heard, mission packages are written by a tool or model and loaded by the runtime]
---

# A bark armed by the beat that lists it

## The concern

A mission is a short sequence of beats: get the call, reach the yard, break the machine, get out.
Its reactive lines (barks) carry conditions over facts: *the player is driving*, *a guard just died*,
*the heat is three or more*. If every bark in the mission is armed when the mission starts, a bark
written for a late beat fires on a condition that first holds in the opening one. The character comments
on a building the player has not reached, or names a person not yet met. The condition was true. The
line was wrong, because its *context* was not.

The rule: **a bark is armed by the beat that lists it.** The beat is the line's context, and the
table query only sees facts.

## Arming has two edges

- **The opening edge is the beat that lists the bark.** Before that beat begins, the bark cannot
  fire, whatever its conditions say. A bark that no beat lists is armed for the whole mission, and
  that is an explicit choice, used for lines that are true anywhere in it.
- **The closing edge is declared, not assumed.** Three closings are common: the end of the listing
  beat, for a line about something local to it; the end of the mission, for a once-only reaction
  that stays true; a named later beat. Default to the beat's end and widen only by declaration. One
  realisation closes every bark at the mission's end, with fire-once as the only other limit. That is
  safe for lines that stay true. A line about a place goes stale the moment the player leaves it.

A bark fires once, on the first tick all its conditions hold while it is armed. It goes ahead of
queued scripted lines, and it never cuts the line already on screen: an interrupted sentence reads
as a bug, a delayed bark does not.

## A voiced line holds for its voice

A line's time on screen is computed from its text: characters over a typing rate, plus a hold,
clamped to a floor and a ceiling. A voiced line needs a second term:

    hold = max(text time, voice length + margin)

The voice length is measured from the audio files into a table, keyed by the file, and measured
again whenever the voices change. Without the second term the text moves on before the voice ends.
The voice channel then queues the next line behind the one still speaking, and a bounded queue drops
the oldest waiting lines. The player never hears them, and nothing on screen says so. In one project
all twenty-three lines of a mission were shorter than their voices, and six or seven voices were
dropped per run. With the max rule, twenty-three of twenty-three held for their voice, and the run
grew from about three minutes to five and a half. Leave silent lines on the old pacing. Raising the
typing rate or the ceiling for everyone slows lines that have no voice to wait for.

Two smaller rules:

- **Record every dropped line by id.** A line that was queued and dropped is evidence about what
  the player missed, and a bark the table marks as said that nobody heard is a lie in the
  table's memory (see the golden path's seam with audio).
- **Compute timing from the source-language text** when the mission runs on a deterministic
  simulation. Locale must not change a replay. The cost is that a long translation can be held for
  less time than it needs. Size the margin so the longest supported language still reads.

## One rules table is the whole vocabulary

Mission packages are often produced by another tool: an editor, a script, a council of language
models. Whoever writes them, the runtime validates them at load against **one rules table that is
its whole vocabulary**: the verbs it can play, the condition kinds and their operators, the event
tags, the fail rules, the timing constants. Every field the runtime reads is validated with its
path. A package is built only when there are no errors. A malformed or unknown condition is an error
with its location, never a condition that silently reads false
([unmeasured-is-not-a-pass](../../../../_laws.md#unmeasured-is-not-a-pass)).

The authoring side reads the same table to constrain what it may emit
([law-and-check-share-one-source](../../../../_laws.md#law-and-check-share-one-source)). A generator
that holds its own list of verbs will sooner or later emit one the runtime cannot play, and the gap
shows up only when that mission loads. One table, read by both, keeps the two from drifting
([one-authority-per-quantity](../../../../_laws.md#one-authority-per-quantity)).

## Decision rules

- **When a bark is about a place, a person or an object, list it in the beat that introduces it.**
- **When a bark is true anywhere in the mission, list it in no beat**, and say so in its row.
- **When the closing edge matters, declare it.** Never rely on fire-once to stop a stale line.
- **When voices are added or replaced, re-measure the lengths** before trusting any timing.
- **When the authoring tool needs a new verb or condition, add it to the rules table first.** The
  runtime learns it there, and so does the tool.

## When not to use it

- **In open play with no beats.** There is nothing to arm against. Context comes from the facts
  alone, and the table's ordinary matching rules apply.
- **For sequenced conversation.** Lines that must follow each other are a graph, not barks.
- **For must-play story lines.** A line that must land is placed, not armed and waited for.
