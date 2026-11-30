---
source: youtube:jsqHFgbjL08
kind: video
url: "youtube:jsqHFgbjL08"
urls:
  - https://www.youtube.com/watch?v=jsqHFgbjL08
title: "Best MiniMax H3 Long Video Latent Context Workflow — No Degradation"
author: "Prompt Mastery (Reno) (first-party workflow tutorial, workflow and system prompt in a pay-what-you-want Gumroad pack, cloud-runner affiliate; first sighting in this vault)"
words: 2655
extracted: 10
accepted: 0
declined: 0
leads: 2
already_covered: 2
untriaged: 5
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-latent-audio-handover-long-take
siblings: 4
fetches: 7
rescan_when: the held replica shift-replica-lat-breath-of-the-organ gets the operator's sighted verdict (rows 1, 2, 3 and 5 re-score against it); or ComfyUI-Easy-Media's context mode is read in source (whether it pins audio backwards from the join); or Singularity ref2va V2 arrives by a night download, the operator's call (row 9); or 8 weeks elapse (2027-01-25)
---

# Latent and audio handover for one long take, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `latent-audio-handover-long-take`, board run
`shift-1130b-latent-audio-handover-long-take`. The question: can three MiniMax H3 segments join
into one long take with no visible or audible seam when the next segment continues the previous
one's own latent, picture and sound, instead of decoded frames? One miner read the transcript
(2,655 words, 15:06, published 2026-09-22) and the description, the RunningHub post and the
Gumroad listing. No GPU, no ComfyUI call, no download, no install, no login. Phase 7.7:
gate=skipped.

**Class and expected yield, stated first:** a first-party workflow tutorial with a paid-or-$0
resource pack and a cloud-runner affiliate. He is reliable on what he ran (three renders to get the
24 s take; audio wears out before picture over a chain; any second stage shows the seams) and
not on what works in general: "no degradation" is the title, not a measurement. Expected: 0-1
upper-layer findings, currency, and one replica. That held: 0 accepted, 2 leads, 1 currency,
2 caught, 5 untriaged, 1 held replica.

**Voices.** One channel, one voice, no convergence. The NikoDemon80 pack README on disk says the
same two mechanisms independently (latent tail sliced "bit for bit"; the pinned sound window "has
to END at the join and reach backwards"). It is a repository document, read as corroboration of
mechanism, not counted as a second voice on quality, since its own "Limitations" call its
perceptual results "one person's renders".

**Admission.** The **+3 bar** governed: `SCORECARD.md` read on 2026-11-30 shows the last nonzero
fp on 2026-11-19 and no recorded re-derivation, so the Phase 5 Step 4 step-down has not fired and
Step 3's v2.21 rule stands. It governed 4 scored rows; the highest is +1, which would not clear +2
either. Row 1 is render-bound regardless: no render of this mechanism has a verdict on this box,
so it is a lead with a held row, never `simulation`. `auto=0/4/0`, **fp=0**: the miner accepted
nothing.

## What landed

This note, its ledger lines, and one held backlog row, `shift-replica-lat-breath-of-the-organ`,
startable without the operator. No corpus file changed, no code changed, no project touched.

## What the promotion read found

The lander re-read the miner's report whole and opened, on disk: the pack folder
`ComfyUI/custom_nodes/ComfyUI-H3-Motion-Context` (`pyproject.toml`, `nodes.py`, `probe_node.py`,
`join_match.py`, `README.md`, `CHANGELOG.md`, `example_workflows/H3-Motion-Context-v0.7.json`),
the ComfyUI version file and model folders, gravitone at `kiro/gravitone-gcloud` local HEAD
`c5802d54` (`pipeline/production-shots.py`, `docs/comfy-packs.md` rows 18-19 and 29-30, the
2026-11-21 quest `LOG.md` T14 and 22:45 entries, the lab-2026-11-27 `ledger.jsonl`,
`foundry-out/scout-channels/F1.json`), the operator memory `verdicts-1119-directions`, and
`generated-shot-sourcing` § "The extension channel has bounds of its own" and § "The moving
reference". No fetch.

- **Confirmed (the pack and its nodes).** Version 0.7.1 (`pyproject.toml`; the folder has no
  `.git`, gravitone's catalogue pins `518c083`, installed 2026-11-25). `nodes.py` registers
  `MiniMaxH3MotionContext`, `...Trim`, `...SaveLatent`, `...LoadLatent`, `...Chain`;
  `probe_node.py` `MiniMaxH3MotionContextSeamProbe`; `join_match.py` `MiniMaxH3JoinMatch`.
  `context_length` offers 22/5/39/56 (default 22); `audio_context_length` defaults to 18 and is
  "END-aligned with the pinned video". It requires ComfyUI 0.34.0 or newer; the box runs 0.42.1.
  Load Latent takes a `clip_index` and an `input` folder mode, so a script can drive the chain
  through the API; the Chain node itself is a UI button node ("Execute is a no-op").
- **Corrected (the audio-aligned lengths).** The example workflow's note lists 124, 175, 226, 277
  and 328 frames as where "video and audio frames naturally align". All five are 17k+5 and
  `frames % 3 == 1`. The pack's own code says otherwise (`nodes.py` lines 258-264 and 691-693):
  audio runs at 40 Hz against 24 fps (5/3 steps per frame), and only `frames % 3 == 0` is exact
  ("243 wants 405.00 steps, gets 405, exact"); `% 3 == 1` ships about 8.3 ms more sound than
  picture, which `match_tail` truncates. The exact lengths on the 17k+5 grid are 141, 192, 243,
  294, 345 and 396, the list gravitone's catalogue already gives for Geiru. The held row uses 345
  (14.375 s) for segments and 192 (8.0 s) for the rehearsal, and names 328 as the note's choice.
- **Confirmed (the seam), with two qualifications.** `production-shots.py` line 12 declares
  `guideClip` ("the previous take's own last 5 / 22 / 39 frames"), lines 102-103 anchor it as a
  decoded clip through `MiniMaxH3AddGuide` at frame 0. Qualification 1: the file saves picture
  only (`CreateVideo` from `VAEDecode` images, lines 124-125) and its audio inputs are the song's
  slice, so H3's own sound is not kept there at all: the audio half of this handover has no
  consumer in that file, only the picture half. Qualification 2: the file exists only in
  gravitone's local commits (`main` is 26 ahead of `origin/main` `0eb21587`, where the file is
  absent; last touched by `2311abdb`, 2026-11-23). Evidence is pinned to local `c5802d54`.
- **Confirmed (F1-06's direction from its own file).** `F1.json` (gitignored, local): "Breath of
  the Organ", state `kept` 2026-11-08, logline "A thermal view of air moving through a pipe organ,
  played backwards from the sound to the organist's finger", beats "a single organ note, full
  volume, then reversed" / warm air leaving the pipe's mouth / back through the pipe to the wind
  chest / back to the valve the key opened / the finger lifting off the key; spec "View: thermal,
  reversed from result to cause. Grade: Illustrative (thermal look of air flow)". Channel promise:
  "Photoreal, real sound"; medium `storyboard` (no F1 video exists). The plan's version (keys to
  pipe, no thermal view, 3 x 362 frames, 0.6 / er_sde / beta) contradicts the kept episode and the
  route file; the miner's correction stands. **Reading choice, named for the operator:** the take
  reverses the *space* (effect to cause) while time runs forward, so one note can sound unbroken
  through both joins and stop when the finger lifts. Literal reversal would reverse the audio and
  change what the join test hears.
- **Corrected (the miner's Geiru distinction).** The rejected Geiru arm (T3 arm B, 2026-11-25) did
  carry latents between links, stored through this same pack's Save/Load (`comfy-packs.md` row
  30: "Needs the H3-Motion-Context pack for latents between runs"), and "our handover", which the
  operator preferred, was the pixel 22-frame `guideClip` (LOG T14: "instead of the 22-frame guide
  clip"). So latent carry as such is not new to the operator. What is new is listed below.
- **Confirmed (no route on disk reproduces the source exactly).** ComfyUI-Easy-Media (the
  source's Multi-Track Editor) is not in `custom_nodes`; Singularity ref2va is not in
  `diffusion_models` (only `minimax_h3_ref2va_pruned_int8_convrot`). Present:
  `minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16`, `qwen3vl_32b_minimax_h3_int8_convrot`,
  `minimax_h3_video_vae_int8_convrot`, `minimax_h3_audio_vae_fp32`.
- **Tension recorded, not resolved.** The pack README: "Turbo LoRAs and Spectrum both cost you
  audio." The source pairs the 4-step turbo LoRA with Singularity at 8 steps, and gravitone's
  production route runs that LoRA at 1.0. The row keeps the production route's LoRA so its result
  maps onto the seam; a dull sound at the last join is read against this line before blaming the
  handover.

## How this differs from the two standing decisions

| | Chained-H3 continuity, dropped 2026-11-19 (memory `verdicts-1119-directions`) | Geiru chains, rejected 2026-11-26 (gravitone `comfy-packs.md` rows 29-30, music-clip LESSONS; not in operator memory) | This row |
| --- | --- | --- | --- |
| Join | independent ref2va clips joined at pixels: last frame, room plates, anchors, prompt-from-frame | latents between links (Geiru Context head_frames 39, drop_last 17), the first clean frame held in every link (keystone), attention bias on the lighting blocks | the previous segment's own latent tail, 22 frames, sliced without decode (`MotionContext`), with Trim removing the pinned head |
| Sound | faces with voices; native speech judged not good enough | not the claim; a song laid over | the claim: an 18-frame audio window ending at the join and reaching backwards, so one held note must continue, not restart |
| Subject | characters with faces; "characters glitched and quality fell scene by scene" | one dancing character; "more motion more bugs"; the test "was wrong for the song" | no face, no speech, no character motion; a slow push through tube-like spaces |
| Verdict basis | sighted, scene by scene | sighted, a character deforming | sighted at speed, "find the cut", then the joins |

The memory says not to queue chained-H3 continuity "of this shape without a new idea". The new idea
here is a sound carried across the join as latent, on a subject where nothing else can fail first.
The main picture risk is the 2026-11-21 memory boundary: each segment enters new space (pipe,
wind chest, tracker, keys), which ref2va may invent rather than continue.

## What the substitute pack cannot do that Easy-Media did

- **One job for the whole chain.** Easy-Media's Multi-Track Editor renders every segment in one
  graph run. The pack chains separate queued runs through Save/Load Latent; a script sets
  `clip_index` per run. Equivalent in output, different in operation; a per-segment re-roll is
  easier here.
- **"Character Swap Context".** Easy-Media's third continuity mode (an internal drive-control node
  from ethanfel's ComfyUI-MiniMaxH3-Context-Loop) has no counterpart in the pack. This row has no
  character and does not need it.
- **The context mechanism itself is unverified as equivalent.** The source says context takes
  "about 1 second of a previous videos and take both the sound and images" [00:06:40]. Easy-Media's
  code was not read: frame count, whether audio is carried as latent, and whether its sound window
  ends at the join are unknown. The replica tests the pack's mechanism, which the README describes
  as the fix for exactly the failure (a sound-alike instead of a continuation), and the page must
  say it is the pack's handover, not Easy-Media's.
- **Singularity ref2va.** Not a pack limit, but the source's model pairing is not reproduced; the
  page says so.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Score | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hand the tail over as latent, picture and sound: the next segment continues ~1 s of the previous segment's latent, its sound window ending at the join | one, plus pack README | [00:06:40]; README "Why this exists"; `nodes.py` 315-345 | 3/2/2 | +1 | Lead, held row | +3 bar; render-bound | `generated-shot-sourcing` "Continuity carry": a span carries how the scene was moving, but says nothing of latent vs pixels or of sound. Mechanism confirmed in code (RISK stays 2: the perceptual claim is prose). Proposed wording below |
| 2 | Set chain steps by the audio: over a chain sound degrades before picture, so 8 steps, not 4 | one, plus README | [00:03:53]; README "Limitations" | 2/2/1 | 0 | Untriaged | +3 bar | No audio-wear clause in "The extension channel has bounds of its own". Re-scores with the replica's last-join listening |
| 3 | Chains are single pass: a latent upscale or second stage shows the seams | one | [00:12:01] | 2/2/1 | 0 | Untriaged, boundary recorded | +3 bar | No corpus home states it. Corrected premise: the README's Refine Blend is a second pass that keeps the pinned frames and "the join stays closed"; and with a latent context resolution cannot change mid-chain at all. Consistent with gravitone's own finding that the 2x latent upscale is too slow |
| 4 | Segment lengths on the audio-aligned grid | pack note | example workflow note | - | - | Lead, applied in the row, **corrected** | corroboration table | The note's 124-328 list is `% 3 == 1`; the code's exact case is `% 3 == 0` (141-396). See above |
| 5 | Join inside continuous motion, never at a threshold; open each continuation as the action already under way | one | RunningHub post | 2/2/1 | 0 | Untriaged, discriminator recorded | +3 bar | `generated-shot-sourcing` "the brief for the continuation is written from that same output": partial. Opposite default: the README's "airlock" holds the closing framing for ~2 s before a change. Discriminator: the airlock serves a setup change inside the chain; mid-motion serves an uncut take |
| 6 | One shared reference on every segment | one | [00:08:09] | - | - | Caught | catch | `generated-shot-sourcing`: "pin the origin as a reference and let the window do the rolling" |
| 7 | Reference size "max" beats "match" | one | [00:06:00] | - | - | Caught | catch | `process--generated-shot-sourcing` `ref_image_size` arithmetic (2026-11-19) |
| 8 | An LLM writes the linked segment prompts from one system prompt | one | [00:08:35] | - | - | Untriaged | corroboration table | Not opened against `prompt-assembly`. The paywalled prompt was not fetched; the pack's free Ref2VA system prompt (example workflow, ~7,000 tokens, with a CONTINUITY section) is used in the row |
| 9 | Singularity ref2va v1.3 (paired with the 4-step v0.1 LoRA), V2 on 2026-10-23 with "sound greatly improved" | one | [00:02:33]; RunningHub | - | - | Currency | corroboration table | One practitioner's claim, dated. Not on disk: night download, the operator's call |
| 10 | A cloud run renders the whole chain; locally the latents are saved and one segment can be redone | one | description | - | - | Untriaged | corroboration table | The pack's Save/Load and Re-roll do the local half; thin |

## Lead 1: latent and sound handover for an uncut take

Proposed wording for `generated-shot-sourcing` under "Continuity carry", if the replica keeps it:
*"Where the generator produces picture and sound jointly, carry the continuation in its own latent
rather than in decoded frames, and pin the sound window so it ends at the join and reaches backward
on the new segment's timeline; a sound window placed forward from the join returns a sound-alike
rather than the same sound continued."* An append beside the span rule, not a rewrite. Proof:
the held replica below. Phase 7.5 seam: gravitone `pipeline/production-shots.py` lines 12 and
102-103, picture half only (see the qualification above); the F1 episode route, which has no code
yet, is where the sound half would be consumed.

## Held replica: shift-replica-lat-breath-of-the-organ

F1-06 "Breath of the Organ" as one uncut thermal-view take of 3 x 345 frames at 1280x704 (991
frames delivered after two 22-frame trims, 41.3 s), H3 ref2va through the pack's latent and audio
handover, 8 steps, single pass, after a 960x544 rehearsal of segments 1-2 at 192 frames. The goal
and story come from the kept episode; the claim that matters is one held note that never restarts
and stops when the finger lifts. Full brief, STOP conditions and verdict in the backlog row. The
three segment prompts are below, word for word as the miner wrote them in the pack system prompt's
six-field form.

## Proposals (not landed)

- **Lead 1** lands as an append to `generated-shot-sourcing` only on a keep verdict from the replica.
- **Seam proposal, gravitone `production-shots.py`:** a `contextLatent` job field beside
  `guideClip` (Load Latent, MotionContext, Trim), the previous take's latent instead of its last
  22 decoded frames. Picture half only in that file. Not edited.
- **Singularity V2:** a night download, the operator's call, if the replica keeps the route and
  the last join sounds dull.
- **Pack catalogue:** gravitone `comfy-packs.md` row 19's "tried here" stays empty until the
  replica's verdict; the 141-396 exact-length list is worth a line there.

## Plan homes

Rows drew on `video-assembly` (`generated-shot-sourcing`, its `process--` application). The plan's
other homes (`frame-direction`, `image-prompt-composition`, `visual-style-locking`,
`sound-effect-generation`, `prompt-assembly`) drew no scored row: the source states no frame,
style or sound-effect rule of its own, and its prompt writer is paywalled.

## Appendix: the three segment prompts

REFERENCE INVENTORY: one image, the organ thermal cutaway, made first with Codex image_gen from:
"Thermal-camera image, illustrative scientific imaging, of the inside of a church pipe organ in one
continuous cutaway: a row of tall metal flue pipes at top, one pipe's mouth exhaling a bright plume
of warm air, below it the wooden wind chest with an open pallet valve, thin wooden tracker rods
running down to a keyboard where one finger presses a white key. Palette: cold background deep blue
#1E3FA8 through violet #7A2FB8, warm air orange #FF7A00, hottest core yellow #FFE84A. Honest
materials, soft natural detail, no text, 16:9." It is a scene `<Subject 1>`, not a frame anchor.

**Segment 1 (Load 0 / Save 1)**
```
subject_definitions:
<Subject 1>: The interior of a church pipe organ shown in thermal imaging, supplied by the reference image: tall metal flue pipes, a wooden wind chest, a pallet valve, thin wooden tracker rods and a keyboard.

summary:
[reference generation] A single continuous push in through the thermal view of <Subject 1>, from outside one sounding pipe into its mouth and down its air column, while one organ note sounds at full, steady volume.

retention_analysis:
<Subject 1> (appears in [Shot 1]): fully_preserved - the pipes, wind chest, valve, tracker and keyboard keep their forms from the reference, and the scene keeps the thermal palette stated here.

detailed_description:
The video is a thermal-camera recording, illustrative scientific imaging, with no visible light source other than heat. Cold surfaces are deep blue #1E3FA8 grading to violet #7A2FB8, moving warm air is orange #FF7A00 with a yellow #FFE84A core. Contrast is moderate and steady, the palette keeps the same strength and saturation for the whole video, and fine detail is natural, even and steady.
[Shot 1] Push In at slow speed. The camera faces one tall metal flue pipe of <Subject 1>, its body filling the center of the frame from top to bottom, the slot-shaped mouth at frame center. From the first frame a single low organ note sounds at full volume and holds, and a bright plume of orange #FF7A00 air with a yellow #FFE84A core pours steadily out of the mouth and spreads upward, rippling in a steady rhythm. The camera travels steadily toward the mouth, the plume sliding past both edges of the frame, and passes through the mouth into the inside of the pipe, where the column of warm air fills the round metal tube, pulsing gently in time with the note. The camera keeps travelling down the inside of the tube toward the narrowing foot of the pipe at the same steady speed, the violet #7A2FB8 metal walls sliding past. The note holds at one steady pitch and volume throughout, with a soft breathy rush of air under it. The camera speed, the thermal palette and the level of fine detail stay exactly the same from the first frame to the last.

overall_soundscape:
A soft, steady rush of wind sits under the organ note inside a large stone church, with a long, even reverberation. The sound stays clear, full-range and at a steady level throughout.

non_diegetic_music:
N/A
```

**Segment 2 (Load 1 / Save 2; its first 22 frames are trimmed)**
```
subject_definitions:
<Subject 1>: The interior of a church pipe organ shown in thermal imaging, supplied by the reference image: tall metal flue pipes, a wooden wind chest, a pallet valve, thin wooden tracker rods and a keyboard.

summary:
[reference generation] The same continuous push carries on down the inside of the pipe, through its foot into the wind chest of <Subject 1> and past the open valve, while the same organ note keeps sounding unchanged.

retention_analysis:
<Subject 1> (appears in [Shot 1]): fully_preserved - the pipe foot, wind chest, pallet valve and tracker rod keep their forms from the reference, and the scene keeps the thermal palette stated here.

detailed_description:
The video is a thermal-camera recording, illustrative scientific imaging, with no visible light source other than heat. Cold surfaces are deep blue #1E3FA8 grading to violet #7A2FB8, moving warm air is orange #FF7A00 with a yellow #FFE84A core. Contrast is moderate and steady, the palette keeps the same strength and saturation for the whole video, and fine detail is natural, even and steady.
[Shot 1] Push In at slow speed. The camera is already travelling down the inside of the round metal pipe, centered in the tube, facing down toward the narrowing foot, the column of orange #FF7A00 air pulsing around it, and the low organ note is already sounding at full volume. The camera continues at the same speed through the cone of the foot and out of the small toe hole into the wind chest of <Subject 1>, a long wooden chamber filled with a steady orange #FF7A00 glow of pressurized air, its wooden walls violet #7A2FB8. Directly ahead a hinged wooden pallet valve hangs open, air streaming up past its edge in a yellow #FFE84A band. The camera glides past the open valve and turns to follow a thin wooden tracker rod that runs from the valve away into darkness, travelling alongside it at the same steady speed. The note never stops and holds one steady pitch and volume, with the rush of wind louder inside the chest. The camera speed, the thermal palette and the level of fine detail stay exactly the same from the first frame to the last.

overall_soundscape:
The rush of wind is close and steady inside the wooden chest, under the same organ note and the church's long, even reverberation. The sound stays clear, full-range and at a steady level throughout.

non_diegetic_music:
N/A
```

**Segment 3 (Load 2 / Save 3; its first 22 frames are trimmed)**
```
subject_definitions:
<Subject 1>: The interior of a church pipe organ shown in thermal imaging, supplied by the reference image: tall metal flue pipes, a wooden wind chest, a pallet valve, thin wooden tracker rods and a keyboard.

summary:
[reference generation] The same continuous move follows the tracker rod of <Subject 1> to the keyboard, where a finger holding one key lifts, and the note stops into the church's fading reverberation.

retention_analysis:
<Subject 1> (appears in [Shot 1]): fully_preserved - the tracker rod, action and keyboard keep their forms from the reference, and the scene keeps the thermal palette stated here.

detailed_description:
The video is a thermal-camera recording, illustrative scientific imaging, with no visible light source other than heat. Cold surfaces are deep blue #1E3FA8 grading to violet #7A2FB8, warm bodies and moving air are orange #FF7A00 with a yellow #FFE84A core. Contrast is moderate and steady, the palette keeps the same strength and saturation for the whole video, and fine detail is natural, even and steady.
[Shot 1] Tracking Shot at slow speed. The camera is already travelling alongside the thin wooden tracker rod, the rod running through the center of the frame, and the low organ note is already sounding at full volume. The camera follows the rod at the same speed past a wooden roller and a square pivot, the rod tugging very slightly, until the keyboard comes into frame from below: a row of white keys, violet #7A2FB8, and one key held down by a human fingertip glowing orange #FF7A00 with a yellow #FFE84A center. The camera slows and comes to rest on the fingertip and the key, which fill the center of the frame. Then the finger lifts off and the key rises back into line with the others. At that instant the note stops, and only the long reverberation of the stone church remains, fading evenly to quiet over about two seconds while the warm fingerprint on the key slowly cools toward violet. The framing, the thermal palette and the level of fine detail stay exactly the same until the last frame.

overall_soundscape:
The rush of wind sits under the organ note until the key rises, then a soft wooden click of the key returning, and the church's reverberation decays to a quiet room tone. The sound stays clear and full-range throughout.

non_diegetic_music:
N/A
```
