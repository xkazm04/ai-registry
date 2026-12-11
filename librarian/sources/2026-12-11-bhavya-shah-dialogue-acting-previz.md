---
source: "youtube:Sl2n1j7w6xI"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=Sl2n1j7w6xI
title: "How I Make Realistic AI Films: Dialogue, Voice and Acting"
author: "The Bhavya Shah"
words: 1758
extracted: 44
accepted: 0
declined: 0
leads: 6
already_covered: 24
untriaged: 2
currency: 3
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 3
run_id: previz-blocking-to-camera
siblings: 2
rescan_when: "the operator's verdict on the held replica shift-replica-pbc-blocking-stills-dialogue; or the final film's dialogue ([08:45]-[10:19]) becomes readable; or 8 weeks elapse (2027-02-05)"
---

# The Bhavya Shah, dialogue, acting and a 3D pre-vis, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `previz-blocking-to-camera` (three videos, two channel voices; siblings: the
same channel's six-step workflow `2026-12-11-bhavya-shah-six-step-workflow` and Higgsfield's Santiago film
`2026-12-11-higgsfield-santiago-short-film`). A sponsored (Topview) first-party walkthrough of one finished two-person
period dialogue scene on Seedance 2.5: sheets, voices, prompts, then the first take's two faults (robotic delivery and
a broken 180-degree line) and the fixes. No tool comparison counts. The planner attached PJ Ace's production threads
#1-#3; the miners read them through threadreader summaries, and the lander re-opened all three (fetches 1-3 of 5,
below), so PJ counts as a third voice for exactly the points quoted here. Expected yield for this class: corroboration
of the blocking frame we hold, plus boundary cases; no new subject.

Transcript only (auto captions, 1,758 words, about 25 s per block). The on-screen prompts, the face-cover reason at
[02:19] and the finished scene ([08:45]-[10:19], no captions) were not read.

**Outcome.** Nothing lands in knowledge. The cluster's question (which previz route gives the right blocking at the
final clip on our stack) is render-bound and is held as one full-video replica, `shift-replica-pbc-blocking-stills-dialogue`:
an original 40 s two-character scene made the PJ Ace way (location still, grey-box, blocked stills painted over as
keyframes, wide pass then coverage), with two falsifier arms on the reverse over-the-shoulder shot (positions from a
generated wide with no 3D, PJ #1's own alternative; and prose axis only) and one speaking arm (business pinned to
lines against the line-only brief). The two rules the miner scored +3 re-score to +1 and 0 at the lander's read and
are carried into that replica, not landed.

## Verification of the miner's report

- **Transcript, lander re-read (11 of 44 catalogue rows, 25 %):** B06 (collage, 50 % front portrait), B07 (face
  covered on the full-body front; reason on screen only), B13 (3-4 shots for dialogue-heavy calls, [04:31]), B14
  (draft 480p), B15 ("ready to speak as soon as Victor's lines were done", [04:56]), B16 (camera near Henry's left
  shoulder, then his right, [05:24]), B17 (candles on the far side of the line, brought toward the camera, [05:50]),
  B19 (3D scene from the edited plate, "after 5 minutes", "no need for it to be perfect", [06:18]), B21 (one camera per
  shot, frame exported, "something like this", [06:45]-[07:11]), B22 (dots for micro-pauses), B24 (eyes on the bread
  and butter, looks up on this line, starts buttering after it, [07:38]-[08:04]). All hold. Correction: the 3D
  builder is the sponsor's hosted agent, not Blender.
- **PJ Ace #2 (lander fetch 2):** "Blender is notoriously stiff and unnatural"; the agent screenshotted the sequences
  as storyboards, "we don't actually upload a blender video at all"; reference images "much cheaper" than reference
  videos; the director's assets alone could not show "the scale and blocking". P02, P04, P05 confirmed.
- **PJ Ace #1 (lander fetch 3):** "The first animation pass lets you lock where everyone is", the second pass from its
  screenshots, "a lot of scenes we can cover in one pass"; "We didn't do any 3D workflows for this film"; "CAST LOCK,
  ABSOLUTE: ONLY TWO PEOPLE"; "Geography never flips". The yW6Q miner's P1, P2, P6, P7 confirmed. PJ #3 was not
  re-fetched: its P07, P08, P11, P13 stay the miner's reading (marked unverified below).
- **Halvorn (our replica), re-read:** RESULT.md lines 11-13 (shot 4 depth takes hit the heel stop, no-depth missed; f192,
  Spearman 0.958), 24 (paint-over failed the outline bar twice, best 7/9), 25 (15/15 rounds; the blind critic read "a
  guy", no old man, nothing about being stuck). The miner's analysis (section below) holds.
- **Gravitone at `19c89737`, re-read:** `lib/imaging/video/comfyH3Ref.ts:37` (`speakingPrompt(line, direction?)`),
  `lib/producers/productionAudio.ts:95` (called with no direction) and `:78` (speaking take refused until the ref-audio
  proof; route is dub), `lib/producers/productionCutActs.ts:186` (`lineStarts` lays first speech on the take's
  opening; test `tests/next-server/production-cut.test.ts:225` expects 0), `pipeline/production-shots.py:24` (a room
  plate owns the view). Correction: the miners cite `:22` for that line; it is `:24`.

**Changed from the miner:**
- **K2 (props to the camera side of the line): +3 struck to +1.** It is one bullet added beside "Which way the space
  faces" in `approval-reads-forward`, a boundary case (GAIN 1), not a new technique; that file already holds the same
  move-it-at-the-plate argument for a practical that throws a shadow the wrong way. True by geometry (RISK 0), one
  voice. fp.
- **K1 (a task pinned to lines): +3 struck to 0.** `performance-direction` already anchors beats to props (step 3) and
  makes a typed track the clock ("When the beat grid is an input"); pinning the prop beats to the speech track is the
  dialogue case of both (GAIN 1). The claim that it cures robotic delivery is one voice's prose plus his shown scene
  (RISK 1). fp. Render-bound either way: it is the replica's speaking arm.
- **K3 (blocking stills, not previz video):** two voices (Bhavya, PJ #2) on the still, which `scene-grammar-progression`
  already holds as the blocking frame: currency. The "not a video" half contradicts our own 11-21 night measurement
  (a soft blockout video gave smooth motion at the keyframe's level), so it is the replica's question, not a rule.
- **Bhavya's two proposed GPU arms and the yW6Q miner's two-pass arm are folded into the one replica** where they share
  a scene; the camera-carrier arm (still as picture ref vs paint-over as guide vs prose) became route a vs arm c, and
  the two-pass arm is arm b. The reaction-lead arm (K4) is not rendered: no number exists to set it to, and it rides
  the same speaking shot as a second variable only if the seat can keep it separable, which it cannot. Lead.

## Cluster triage (all three notes; scored by the lander)

Accept bar: GAIN - RISK >= 3 and GAIN >= COST. Practice (a rule shown in a shipped film) lowers RISK, never adds a voice.

| # | Row (merged) | Voices | Home and what it says today | Read | G/R/C | Decision |
|---|---|---|---|---|---|---|
| 1 | Blocking reaches the model as one still per coverage shot from a quick, imperfect grey-box, scoped camera-only; a previz video only for the complex continuous move | Bhavya (B19-B21), PJ #2 | `scene-grammar-progression` "blocking frame" holds the still and its scope line; our night log measured the soft video smooth | partial | 3/2/2 (contradicts our measurement +1) | +1: held, replica route a |
| 2 | A wide first fixes positions and later coverage inherits them (PJ #1 two passes; Higgsfield's half-second seating wide inside one generation) | PJ #1, Higgsfield | establishing contract (viewer orientation), not a position anchor for the model; H3 plate-owns-the-view conflict | partial | 2/2/2 | 0: held, replica arm b; seating wide behind the seven-cut verdict |
| 3 | Restate who holds which screen side, and the head count, in every shot prompt | Higgsfield, PJ #1 | axis and eyelines in every brief: covered; cast count absent | partial | 1/1/1 | 0: geography covered (gravitone spec G1); cast count a lead, used in the replica's prompts |
| 4 | Props the coverage needs go on the camera side of the line, moved in the plate | Bhavya | `approval-reads-forward:56` | real gap | 1/0/1 | +1: lead, the replica's plate step |
| 5 | A speaking performer gets a task with beats pinned to lines | Bhavya | `performance-direction` steps 3 and the typed-input section | partial | 1/1/1 | 0: held, replica speaking arm |
| 6 | Leave a reaction beat before a reply | Bhavya | none; gravitone lays speech on the cut | thin | 1/2/1 | -1: lead, spec G3 gated |
| 7 | Repair a multi-shot request at the failing cut | Bhavya (yW6Q) | `partial-regeneration-seams` has no in-clip-cut row | partial | 1/1/1 | 0: held behind the seven-cut verdict (see the yW6Q note) |
| 8 | Cap shots per multi-shot request (3-4 dialogue; 5 shots or 15 s) | Bhavya; PJ #1 runs 28 s, contrary | `generated-shot-sourcing` caps | thin | 1/3/1 | -2: lead |
| 9 | Face physiology plus motive as the performance brief | Bhavya (yW6Q) | below the micro-expression reopen bar | thin | 1/1/0 | 0: lead |
| 10 | Sheet: face covered on the full-body view | Bhavya | no layout rule | thin | 1/2/1 | -1: lead, reason unread |
| 11 | Wanted state, never a negative, for emotion | Higgsfield | `negative-prompting` | catch | - | covered |
| 12 | Previz video scoped by what it must not control and what the shot must add | PJ #3 (unverified) | blocking-frame scope line names only what to ignore | partial | 1/2/1 | -1: lead |

`auto=0/12/0`, `fp=2` (K1, K2). E1-E4: none.

## Why Halvorn stopped, and what the PJ route does differently

Halvorn animated a clay blockout for 8 of 9 shots and spent 15 of 15 rounds fitting strides, a launch and a reach to
lenses; it painted Codex keyframes over the clay to a 10 px outline bar that close product framing failed twice; and
it ran the story's blind read on grey mannequins, which read "a guy", no old man, and a slipper as a foot on a pedal.
The PJ and Bhavya route asks the grey-box only for camera spot, positions and scale at one frame per shot, accepts it
imperfect, attaches the still beside the locked character and location images instead of holding paint to its
pixels, and keeps a previz video for the one complex continuous move. It would have saved the round budget and moved
the blind read onto painted boards (our 11-20 board-first finding); it would not have fixed the script (shot 7 a text
card), and it gives up Halvorn's one proven result, the depth-controlled heel strike on its frame. The hybrid the
replica tests: stills for coverage, depth control only for a timed contact, the blind read on boards.

## Catalogue

Defect classes A-O and blockers from `.ai/shift/runs/discovery-1211/our-bugs.md`. `gv:` = gravitone-gcloud at
`19c89737`. "checked" = re-read by the lander; others are the miner's reading.

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| B01 | Fix what/when/where, then each lead's age, personality and opposed beliefs, and a twist | [00:56] | M | `dialogue-as-a-trade`; gv roles carry names and audition lines | covered |
| B02 | Plan per shot both characters' actions and reactions; coverage of one wide, two OTS, two CUs | [01:22] | M, C | `scene-grammar-progression` | covered |
| B03 | Keep a list of props handled repeatedly; sheet each | [01:22], [03:14] | E | `reference-role-map`, `approval-reads-forward` | covered |
| B04 | Plan heavily to cut generations | [01:49] | cost | board-first (11-20), `production-pipeline-phasing` | covered |
| B05 | One LLM context holds story and decisions and writes every prompt | [01:49], [04:04] | M | replicas write prompts from plan files | covered |
| B06 | Sheet = 3-image collage, half front portrait, rest full-body front and back (checked) | [01:49] | A, D | no layout rule; a sheet ghosted once (gv music-clip LESSONS:75) | lead |
| B07 | Face covered on the full-body front view; reason on screen only (checked) | [02:19] | A, D | absent | lead, unverified reason |
| B08 | Image model picked for cloth and skin texture | [02:45] | L | vendor pick, sponsored | not ours |
| B09 | Location plate carries food and drink so they are not generated per shot | [03:14] | E, D | room plate as "image 1 = the set"; gv `production-shots.py:24` plate owns the view | covered |
| B10 | Voice designed from look, personality, beliefs; LLM writes the voice prompt | [03:39]-[04:04] | I | `character-vocal-brief`; image-designed ElevenLabs voices | covered |
| B11 | Video prompt follows his structured format | [04:04] | L | prompt templates no edge (12-10) | covered |
| B12 | References tagged per call: two sheets, two audio samples, plate, prop sheet | [04:31] | A, I | `reference-role-map`; gv refs with words | covered |
| B13 | Dialogue-heavy: at most 3-4 shots per generation (checked) | [04:31] | I, C | our dialogue shots are single | lead |
| B14 | Draft 480p, upscale kept takes (checked) | [04:31] | cost | `resolution-as-stage-property` | covered |
| B15 | First take: even recital, responder ready the instant the line ends (checked) | [04:56] | I, G | gv `productionCutActs.ts:186` lays speech on the cut | lead (row 6) |
| B16 | First take crossed the line: left shoulder, then right (checked) | [05:24] | C, F | axis discipline covered; evidence prose did not hold it | covered |
| B17 | One-side coverage hides far-side candles; move them toward the camera in the plate (checked) | [05:24]-[05:50] | C, E | `approval-reads-forward:56` has no props clause | lead (row 4), replica plate step |
| B18 | Do the move as a selective plate edit | [05:50] | E | Codex image edit with the plate | covered |
| B19 | 3D scene from the edited plate by an agent, about 5 min, imperfect accepted (checked) | [06:18] | C, F, M | Halvorn `film/lib_blk.py` builds to a room table | currency (row 1) |
| B20 | Two stand-ins seated face to face, named | [06:18]-[06:45] | C | blocking frame (mannequin) | covered |
| B21 | One camera per shot, preview, export one frame each, hand over as "something like this" (checked) | [06:45]-[07:11] | F, C | blocking frame; gv `production-shots.py` accepts refs, guide or refVideos | test (replica) |
| B22 | Dots for micro-pauses (checked) | [07:11] | I | `punctuation-as-direction` | covered |
| B23 | A note marks the stressed word | [07:38] | I | `punctuation-as-direction` | covered |
| B24 | Speaker's task pinned to lines: eyes on the bread, looks up on one line, butters after it (checked) | [07:38]-[08:04] | G, I | `performance-direction` steps; gv `speakingPrompt` direction slot left empty | test (row 5) |
| B25 | Rough notes on expression, body, voice; LLM rewrites the prompt | [08:04] | G | `performance-direction` | covered |
| B26 | Vendor acting presets | [08:31] | G | vendor feature | not ours |
| B27 | The finished scene | [08:45]-[10:19] | - | no captions | replica: the cluster row is the remake |
| B28 | Speed and pricing | [10:19] | - | sponsor copy | not ours |
| P01 | Wrong angles, blocking and scale between shots drove costly re-rolls | PJ #2 | C, F | our retake is about 25 GPU min | covered (motivation) |
| P02 | Reference images alone could not show scale and blocking (checked) | PJ #2 | C, F | "when prose cannot hold the geography" | covered |
| P03 | An agent drives Blender to build the sequences | PJ #2, #3 | C | Halvorn and quest tooling | covered |
| P04 | Blender looks stiff; screenshot it as storyboards and upload the stills, never the video (checked) | PJ #2 | F, G | contradicts our soft-blockout-video measurement for moving cameras | test (row 1) |
| P05 | Stills cheaper than video references (checked) | PJ #2 | cost | vendor pricing; we run locally | not ours |
| P06 | Lock the location first: a base image plus variants | PJ #3 | A, C | `approved-reference-sheet` | covered |
| P07 | Low-poly grey box in minutes, light on the CPU (unverified) | PJ #3 | cost | as B19 | currency |
| P08 | 3D only for the complicated sequences (unverified) | PJ #3 | cost, M | Halvorn blocked 8 of 9 shots | lead (row 1's decision rule) |
| P09 | Diegetic sound only, no music, in the prompt | PJ #3 | J | replica practice | covered |
| P10 | A location map in the prompt, obstacles in route order | PJ #3 | C | schematic and landmarks | covered |
| P11 | Scope the previz: what it must not control and what the shot must add (unverified) | PJ #3 | F, G, L | scope line names only what to ignore | lead (row 12) |
| P12 | Acting beats and motive in the prompt | PJ #3 | G | `performance-direction` | covered |
| P13 | Camera as a timeline: seconds, lens and stop per segment, named events (unverified) | PJ #3 | H, F | timeline-block prompting; AddGuide anchors and depth on H3 | currency |
| P14 | One 15 s continuous take, 21:9 | PJ #3 | C | 192-frame H3 takes hold frames (gv `production-shots.py` header) | not ours |
| P15 | Two image references each scoped to one role | PJ #3 | A | `reference-role-map` | covered |
| P16 | Anamorphic, no flares | PJ #3 | L | look choice | not ours |

44 rows: covered 24, currency 3, test 3, leads 6, not ours 7, replica 1. Sampled: 11 transcript rows and 3 PJ #2 rows
re-read (32 %); the PJ #3 rows stay unverified.

## Apply list (by defect class; top-8 blockers first)

- **Blocker 4, C/F (seams, screen direction, camera).** Rows 1, 2, 4. Replica route a vs arms b and c on the reverse
  OTS; the plate step moves needed props to the camera side. Gravitone builder spec **G1** (in the Higgsfield note):
  a scene geography sentence restated in every shot's action. Shown in a full video by both OTS shots holding their
  shoulder and the props in frame.
- **Blocker 6, M (staging that reads).** The replica's blind read runs on the painted stills, not on clay (Halvorn's
  lesson). Shown by a blind reader naming who is there and what they want before any GPU.
- **Blocker 2 and 5, G/I (performance, dialogue).** Row 5, the replica's speaking arm. Builder spec **G2**, gated on
  the arm: `gv:lib/imaging/video/comfyH3Ref.ts:37` already takes a `direction`; `gv:lib/producers/productionAudio.ts:95`
  passes none. Smallest change: an optional `business` string on the role's line (one task, beats pinned to words),
  passed as `direction`; no graph change. The speaking take is refused until the ref-audio proof holds (`:78`), so on
  today's dub route the replica's prompt writer is where it applies first. Measure: the operator's sighted "people
  talking or a recital" read at the final clip, with the listener-closed rate of the anime gate kept at or above 75 %.
- **Blocker 5, I (dialogue timing).** Row 6, lead. Builder spec **G3**, not to be built before a number exists:
  `gv:lib/producers/productionCutActs.ts:186` `lineStarts` gains an optional per-line `leadS`, default 0, so
  `production-cut.test.ts:225` still holds. Measure: end-of-line to next-onset gap per turn, and the same sighted read.
- **Blocker 1, A (identity).** B06/B07 sheet layout: lead, reason unread.

## Held

- **Replica `shift-replica-pbc-blocking-stills-dialogue`** (backlog, GPU, about 65 min). Its row carries rows 1, 2, 4
  and 5 and the cast and geography locks. Nothing lands from it before the operator's verdict.
- Rows 6, 8, 9, 10, 12 are leads with their anchors above; none needs a GPU of its own.
