---
source: "youtube:JgxVyB9M62I"
kind: practitioner-build-walkthrough
url: https://www.youtube.com/watch?v=JgxVyB9M62I
title: "How to Create Realistic Talking AI Characters (Lip Sync Solved)"
author: "Tao Prompts"
words: 2532
extracted: 28
accepted: 0
declined: 0
leads: 5
already_covered: 14
untriaged: 0
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 2
fetches: 3
run_id: dialogue-acting-lipsync
siblings: 1
rescan_when: "a second independent voice runs a dialogue scene with three or more speakers and says how each line was bound to a face; or the gravitone span-tag spec T1 is built and its listening board returns; or a production's board-first still shows a soft wide face that the motion model then loses; or 8 weeks elapse (2027-02-06)"
---

# Tao Prompts, talking AI characters, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `dialogue-acting-lipsync` (two videos, two voices: this one and AI Video School's
The Album, note `2026-12-11-ai-video-school-the-album`). A tutorial sponsored by the speech vendor it demonstrates:
two voices designed from a text brief, emotion through bracketed delivery tags, one lip-sync call per character, every
shot of the scene cut from one 3x3 storyboard grid, and soft wide faces repainted from the same board's close-up. One
finished two-character scene (about 40 s) shows the route working once. Expected yield for a sponsored single-tool
tutorial: low, and it was.

**Outcome.** Nothing lands in knowledge. The cluster asked for three things (rules for casts of 3-5, voice-to-face
fit, coverage count), and the source carries none of them directly: its voices are designed from the character concept
and never set against the face, and its scene has two speakers. What it does carry:

- **Tag placement by span is already ours in the corpus and not in our code.** `inline-direction-dialect` attaches
  neutral direction to "a line or a span" and compiles it per engine. Gravitone's speech call puts every tag at the
  line's head (spec T1 below). The vendor's page agrees with the source and adds a detail the miner dropped (below). No
  content or currency line: the corpus is not contradicted and the world has not moved under it. A builder spec.
- **Coverage binds lip-sync to one face (row 3)** reaches a second voice in AI Video School's Discarded Companion
  (c36: when a two-shot made both characters talk, the maker fell back to a close-up). +1, held with its return
  condition. Our code already renders a speaking take for one role.
- **Face re-detail from the board's own close-up (row 4)**: one voice, -1, render-bound, held; no GPU row (why below).

## Verification of the miner's report

- **Transcript re-read whole by the lander** (388 lines). Rows checked against it: C02, C03, C04, C05, C06, C07, C08,
  C09, C10, C12, C13, C17, C18, C19, C20, C21 (16 of 23 transcript rows, 70 %). All as reported, with two notes: the
  grid is called "3x3" at [00:12:51] and "2 by 3" at [00:13:18] (a slip; the board shown is one grid); at [00:05:08]
  the source says one can "change the way the dialogue evolves by adding additional descriptors", and the "defeated"
  tag before the last word is its example.
- **Vendor page, fetched by the lander** (`elevenlabs.io/docs/best-practices/prompting/eleven-v3`, the newest
  generation's prompting guide): tags go "immediately before the dialogue segment they modify **or immediately
  after**", several tags may be combined "for complex emotional delivery", and "generate more than once and select the
  best result". The placement sentence sits in the vendor's text-enhancement prompt, not in a standalone rule. The
  miner quoted only the "before" half. Primary tier, and not independent of this source, which the vendor sponsors.
- **Gravitone at `19c89737`, re-read:** `lib/music/voiceDesign.ts:64-70` (`directionTags` turns one direction string
  into one tag block), `:281-282` (`sentText = tags === "" ? text : \`${tags} ${text}\``: every tag at the line's head),
  `:21-22` and `:61` (tags only on the models that perform them, refused elsewhere); `pipeline/CASTING-PROMPT.md:57-58`
  (slate lines "may open with one audio tag"); `packages/domain/src/production.ts:132-133` (a speaking take carries one
  `roleId`); `lib/imaging/video/comfyH3Ref.ts:37` (`speakingPrompt`: one `<Picture 1> speaks` per take). All as quoted.
- **Not re-opened:** the Patchwright thread (P1-P5, the miner's fetch: **unverified by the lander**, a relay by class
  in any case), the Drive prompt file, the ai-registry replica scripts the miner cited for S2/S3 (`speak.mjs`,
  `draw.mjs`: **unverified**).

## Catalogue

Defect classes from `.ai/shift/runs/discovery-1211/our-bugs.md` (A identity, B small faces, I lip-sync and voice fit,
J mix, L visibly AI, M story). `gv:` = gravitone at `19c89737`. Our words throughout.

| id | Rule or incident | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C01 | Design a voice for each character rather than take a stock voice | [00:00:52] | I | casting slate mixes library and designed voices per role | covered |
| C02 | A voice brief states gender, age band and accent first | [00:01:17] | I | `voice-description-composition` | covered |
| C03 | Common accents design more reliably than rare ones | [00:01:42] | I | no rarity rule | lead (one voice, prose) |
| C04 | Scene mood written into the voice design text | [00:01:42], [00:03:24] | I | `character-vocal-brief`: mood belongs to delivery, not timbre | covered (the source is the counterexample) |
| C05 | One design call returns three differing previews; expect several tries | [00:02:08]-[00:02:33] | I | three previews per call; `casting-slate-spread` | covered |
| C06 | Save the chosen preview as a stored voice | [00:02:59] | I | voice created for the operator's pick only | covered |
| C07 | Emotion directed per line by bracketed tags on the newest speech model | [00:04:40] | I, L | gv `voiceDesign.ts:21-22` | covered |
| C08 | Several tags in one line, each where the delivery turns (loud start, whispered end; "defeated" on the last word) | [00:04:15], [00:05:08]-[00:05:33]; vendor page | L | corpus: `inline-direction-dialect` (span). Code: gv `voiceDesign.ts:281`, `CASTING-PROMPT.md:57-58` prefix only | **builder spec T1** (code gap; corpus covered) |
| C09 | Render several takes of a line and pick by ear | [00:06:26]-[00:07:17]; vendor page | I, L | `listening-board`; three previews per design call | covered; take count per spoken line in a production unverified |
| C10 | Reject a take whose recording character changes between its start and its end | [00:06:52] | I, J | acceptance scores a clip whole; `chunk-boundary-continuity` audits seams between chunks only | lead (row 5) |
| C11 | Dialogue audio first, then lip-sync the still to it | [00:12:24] | I | operator route since 11-19 | covered (operator record) |
| C12 | One lip-sync call per character: one image, that character's line | [00:08:27], [00:09:24] | I | gv `production.ts:132-133` one `roleId` per speaking take | covered in code; corpus rule held (row 3) |
| C13 | The sync prompt names the body movement and the felt emotion | [00:08:32]-[00:08:59] | G | `performance-direction` | covered |
| C14 | A failed (possibly filtered) generation is re-run | [00:09:49] | - | local models | not ours |
| C15 | One hosted audio-to-video model smooths skin and lifts contrast | [00:10:14] | L | local route | not ours (tool comparison) |
| C16 | One sync vendor's big movements look unnatural | [00:11:06] | G | - | not ours (tool comparison) |
| C17 | Native video speech: about 8 s cap, less control, muffled | [00:11:32]-[00:12:24] | I | operator record 11-19 agrees | not ours (tool comparison) |
| C18 | All shots of a scene from one 3x3 grid with both characters' and the prop's references | [00:12:51]-[00:13:18] | A, M | board-first keyframes (11-20); `storyboard-grid-conditioning` | covered |
| C19 | Grid close-ups are sharp; medium and full-length faces come out soft | [00:13:45]-[00:14:11] | B | `storyboard-grid-conditioning` (a ten-pixel face is conditioning on noise) | covered (observation) |
| C20 | Re-detail a soft wide face by an image edit with the wide panel and the same character's sharp close-up as references | [00:14:11]-[00:15:03] | B, A | no re-detail pass on board-first stills | held (row 4) |
| C21 | In a multi-reference edit, the image to be changed goes first | [00:15:03] | B | Codex refs capped at 3, order unstated | lead (tool convention) |
| C22 | A mood-prompted music bed under the dialogue | [00:15:30] | J | `music-bed-sized-to-the-finished-cut` | covered |
| C23 | The male read came out more expressive than the female | [00:09:24] | I | - | not ours (observation) |
| P1 | Patchwright relay: every discernible line a real actor | thread (unverified) | I | designed voices are the operator's route | not ours |
| P2 | Patchwright: splice clip and audio so the waveforms nearly line up, then let the sync tool extend the mouth | thread (unverified) | I | - | lead |
| P3 | Patchwright: close, medium, wide and rear shots generated per character, assembled per shot | thread (unverified) | A, B | `approved-reference-sheet` | lead (a relay, not a voice, on row 4) |
| P4 | Patchwright: arrows and blocking painted on images | thread (unverified) | M | `storyboard-grid-conditioning` | covered |
| P5 | Patchwright: frame by frame, no multi-shot features | thread (unverified) | C | independent shots with hard cuts | covered |

Totals: 28 rows. Covered 14 (C01, C02, C04-C07, C09, C11, C13, C18, C19, C22, P4, P5), leads 5 (C03, C10, C21, P2,
P3), held 2 (C12 as row 3, C20 as row 4), not ours 6 (C14-C17, C23, P1),
builder spec 1 (C08).

Practice: the finished scene at [00:16:04]-[00:16:42] was made with C02, C07, C08, C12, C13, C18, C20 and C22. Practice
evidence for those rules on one scene, never a second voice.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | A delivery that turns inside a line gets a tag per span, placed at the segment it governs | likely catch | 1 (boundary; the corpus says span) / 0 (vendor page and gravitone read) / 1 = **+1**; no convergence point: the vendor sponsors the source | covered in corpus; **builder spec T1** for the code gap. Not currency: nothing we publish went stale |
| 2 | Several takes per line, pick by ear | likely catch | - | covered (`listening-board`, vendor page) |
| 3 | Coverage decides lip-sync binding: each spoken line gets a shot where its speaker is the only face the sync drives; two-speaker frames are a separate, proven route | partial | 2 (new technique outside the scan's top 15) +1 (convergence: AI Video School, Discarded Companion c36, falls back to a close-up when a two-shot makes both talk) / 2 (prose from both; our code confirms only that we already do singles) / 2 = **+1** | **held**: below the bar; no source ran three or more speakers |
| 4 | Re-detail a soft wide keyframe face from the same character's sharp close-up before animation | partial | 1 (boundary in `storyboard-grid-conditioning`, "panels repair") / 2 / 1 = **-1** | **held**, render-bound |
| 5 | Reject a take whose mic character changes inside it | thin | 1/2/1 = -1 | lead |
| 6 | Common accents design better | thin | 1/2/1 = -1 | lead |
| 7 | Mood in the voice design text | - | - | covered (counterexample to `character-vocal-brief`) |
| 8 | Target image first in a multi-reference edit | thin | - | lead (tool convention) |
| 9 | Pre-align waveforms before sync (relay) | thin | - | lead |

auto=0/9/0, fp=0 (the miner admitted nothing at +3).

**Where the sources disagree on coverage.** This source binds one face per call because its tool takes one image.
AI Video School is the other voice and both sides of the question: The Album prefers dialogue that stays in one frame
with focus moving to the speaker (native speech, a hosted model), while Discarded Companion fell back to a close-up
when the two-shot made both characters talk. Our own 12-02 anime two-voice route held two speakers in one frame with
the listener's mouth closed, so row 3 is a default for three or more speakers, not a ban on two-shots.

## Changes from the miner

- Row 3 (miner's row 8) gains its second voice from the same cluster's other channel (Discarded Companion c36, landed
  earlier tonight), and stays held: G 3 against R 2.
- Row 1: the vendor sentence is "before ... or immediately after" and comes from the vendor's enhancement prompt; the
  miner's quote kept half. The finding is unchanged: covered in the corpus, a gap in gravitone.
- No GPU rows filed for rows 3 and 4 (the miner proposed both). Row 3's arm B is what gravitone already does (one
  `roleId` per speaking take), so a render would not change a default; it waits for a three-speaker production to
  test it in. Row 4 at -1 would not reach the bar on a win, and no replica banked tonight draws wide two-shots from a
  grid; it is a step to try in the next board-first production whose wide faces come out soft (spec F1).

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blocker 5 (I), coverage for 3-5 casts: none to build.** gravitone's speaking take already binds one role. The
proposal, held: when a scene has three or more speakers, the shot plan gives each line a single of its speaker and
plays group frames silent or with the speaker off screen. Shown in a full video by a three-speaker scene where no
listener's mouth moves and no line lands on the wrong face.

**Blocker 1 (B), small faces: F1, re-detail pass (row 4).** Seam: the board-first still, before it is a start frame
(`lib/imaging/local/codex.ts` `drawCodex`, refs capped at 3; line numbers from the miner, not re-read). Smallest
change: after a still is drawn, measure face height; for a face between about 50 and 150 px, one more edit with
`refs: [still, closeUpOfSameCharacter]`, briefed to raise the face's detail and change nothing else. Measure in a full
video: the identity ruler per frame on the animated clip, raw still against re-detailed still, and a count of new
doubled faces (the close-up can leak in). Below about 50 px expect a tie: the motion model's floor decides.

**Class L/I, delivery: T1, span tags (row 1).** `gv:lib/music/voiceDesign.ts:64-70` and `:281`: accept an optional
`spans: [{ text, direction }]` on a spoken line and send `[tag] segment [tag] segment`, keeping `direction` as the
whole-line fallback; `tagRefusal` (`:73` onward) already guards models that would speak the tags. `pipeline/CASTING-PROMPT.md:57-58`
lets a slate line open with one tag only; the slate can stay as it is (audition lines are short). No GPU. Measure:
six lines that each turn (loud to whispered, tired to defeated) on one cast voice, prefix block against span tags,
three takes each, on a blind listening board: does the delivery change where the script says. In a full video: a
dialogue line whose ending lands (the class of the micro-drama "no smile on the crack" failure).

**Class I/J: C10, within-take channel shift (lead).** A check at take acceptance comparing the first and last 2 s of
a take (speaker-embedding cosine, spectral centroid). Threshold uncalibrated; waits for a take with an audible shift
in our own renders.

## Leads (return conditions)

- C03 accent rarity, C10 mic shift: when one of our designed voices or takes shows it.
- C21 reference order, P2 waveform pre-alignment: when a production uses a tool where order or extension matters.
- P3: becomes a voice on row 4 only if the Patchwright makers publish it first-hand.

## Not read

The Drive prompt file (grid and sync prompts), the finished scene's shot list (the transcript shows lines, not which
faces are on screen), the Patchwright thread (miner's fetch only).
