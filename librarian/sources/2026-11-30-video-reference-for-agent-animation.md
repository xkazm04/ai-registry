---
source: youtube:kp4usPzW534
kind: video
url: "youtube:kp4usPzW534"
urls:
  - https://www.youtube.com/watch?v=kp4usPzW534
title: "Claude Fable 5.2 Made My Game Move From AI Video"
author: "Can It Code? (first-party practitioner account with a controlled pair, Higgsfield-sponsored; game and skills behind a paid Patreon post)"
words: 1763
extracted: 8
accepted: 0
declined: 0
leads: 2
already_covered: 3
untriaged: 3
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-video-reference-for-agent-animation
siblings: 0
fetches: 2
rescan_when: held row shift-replica-mage-water-reference-animation gets its verdict (or its PoF fallback as arm C of the boss-attack row does); or a second channel reports reference clips changing an agent's code animation; or mage-arena-pc gets a commit after de4fbd6; or 8 weeks elapse (2027-01-25)
---

# Video reference for agent animation, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `video-reference-for-agent-animation`, board run
`shift-1130b-video-reference-for-agent-animation`. The question: does a generated clip of our own
game character teach an agent anything that words do not, when the agent writes the character's
animation in code? One miner read the transcript (1,763 words, 9:34) and the description, and hit
the Patreon paywall (2 fetches). The lander fetched nothing new. CPU only. No ComfyUI call, no
download. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a first-party practitioner account with a controlled
pair (n=1): two unattended Fable 5.2 runs on one snowboard task, words only against words plus
every frame of 16 Seedance clips made from one game frame. Authoritative on what he did and
measured, weak on generalisation. Expected: one conditional technique that one voice cannot land,
catches, and a replica. That held.

**Voices.** One channel, no convergence. The plan's yield for the sibling cluster
`boss-attack-from-generated-motion` (Coding Crash Courses) quotes "attacks edited in code got worse
every time (a hammer swung like a light sword)", a second voice for "words-only code animation
lacks weight". It is the planner's reading, not a miner's: that report is not on disk. Even if it
holds, row 1 has no primary and stays a lead.

**Admission.** The **+3 bar** governs. `SCORECARD.md` re-read 2026-11-30: last nonzero fp
2026-11-19 (fp=1; the 11-20 rows also read fp=1 against 11-19 runs), no re-derivation recorded,
every 11-30 row fp=0, so the Phase 5 Step 4 step-down has not fired. Highest raw score 0 (rows 1
and 2). `auto=0/3/0`, **fp=0**. No escalation landed.

## What landed

This note, its ledger lines and one held backlog row,
`shift-replica-mage-water-reference-animation`. No corpus file, no project code, nothing in
ComfyUI, gravitone or mage-arena-pc.

## What the promotion read found

- **The miner's "no prior art" for row 1 is half wrong.** `visual-style-locking`
  `motion-sampled-under-a-frame-budget` already owns an agent reading motion from reference
  frames: a vision request sees only the stills it is handed (temporal resolution = budget ÷ span),
  an undersampled readback is fluent and interpolated, and "when the extractor can run instruments,
  the budget binds only the naming" (tool-using agents measured 5 of 5 cuts and both holds; 12-still
  vision requests measured 1 and 0). It covers explainer motion signatures, not character weight,
  and says nothing on what a reference adds over words. So row 1 extends a home rather than
  opening one, and the replica must log what arm B actually opened: kept of available, with
  spacing, per move.
- **`generated-video-motion-extraction` is solver-only**, as the miner said ("the clip is a
  motion source, not footage"; "Where this subject stops" has no frame-reading-agent seam). Row 3's
  boundary stands untriaged.
- **mage-arena-pc state confirmed.** Last commit `de4fbd6` 2026-10-27, clean tree. `mage-arena`
  DECISIONS 2026-10-29: "decommission the VR project; the game may continue one day as the PC
  channel". D2 §8 Q3 reads verbatim "Skeletal cut-out animation or more painted frames?"; §8 Q1
  sets the slice provisionally at 40° and 190 px at 1440p, and §6.4 states "1.8 m = 190 px ... 105.6
  px/m", so 1 px is about 0.95 cm (the miner's 0.9 cm assumed 1.7 m). `slice-d2s.json` picks
  `water: body-water-target`; its folder holds one still (`color.png`, normal maps, `lit-proof.jpg`,
  `at-170px.png`, `at-61px.png`), no frames, no rig. a10 README: "procedural limb animation or body
  rotation" absent and "a PARTIAL delivery".
- **Two corrections to the miner's replica.**
  - `animation-contract.ts` BodyState is idle, run, cast, absorb, hit, hit-light, hit-heavy,
    death, corpse, over four diagonal directions (ne, se, sw, nw). **There is no walk.** The
    locomotion arm is `run`, and the hit is `hit-light`; the sim owns both, so no state is added.
  - `__arena.snapshot()` (`arena-entry.ts:225`, `snapshot()` at l.1107) exposes no body part
    positions, and `__arena.bodies` carries only entity, source and page. The drift measure exists
    only if the shared rig step publishes per-part world positions in the snapshot, so step 0 owns
    that, before the fork.
- **Views.** The operator direction names behind and side. LTX image-to-video holds its first
  frame's camera, and the only painted still faces the camera in three-quarter, so both the behind
  and side first frames are Codex image_gen stills from `color.png` (the operator's main image
  engine), and the game-camera three-quarter view is the capture, not a clip.
- **LTX on disk.** `models/diffusion_models/ltx-2.5-22b-distilled-transformer-comfy-int8-convrot.safetensors`
  (21.5 GB), `text_encoders/gemma4-12b-with-proj-ltx-2.5-comfy-int8-convrot.safetensors`,
  `vae/ltx-2.5-video-vae-bf16` and `ltx-2.5-audio-vae-bf16`,
  `latent_upscale_models/ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors`. The graph is
  `pipeline/video/ltx-i2v-api.json` in the gravitone checkout (`kiro/gravitone-gcloud`, last
  changed `1d7ef60e` 2026-10-22): half-size pass then x2, 960x576, length 5 s at 24 fps = 121
  frames, LTXVImgToVideoInplace 0.7 then 1.0, distilled ManualSigmas, prompt node `452:409`, image
  node `1`. `ltx-i2v-api.md` measured 101 s per clip on 2026-10-22. ffmpeg BtbN winarm64 under
  `ai\tools`.
- **R6 is a different question.** Memory `replica-verdicts-1108.md`: "Closed: R6 (video-to-motion;
  the ARM64 route is dropped)". R6 stopped at a solver install (Motion2MixamoRig, GVHMR, pycolmap)
  with 0 GPU minutes. This row runs no solver, pose estimator or install; an agent looks at frames
  and writes code. The distinction is real, but the operator closed the parent route in words broad
  enough to cover it, so the row carries his confirmation as a blocker.
- **The fallback's clip does not exist yet.** The miner called arm C on PoF free because "the H3
  clip already exists there"; the sibling row is a plan proof, not rendered and not banked. Arm C
  costs no extra clip only once that row has rendered its swing.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Give a code-animating agent reference clips for weight, not for the move set | one (+ planner's reading of a second) | [00:04:03], [00:04:24], [00:05:29]-[00:06:00], [00:08:20] | 2/2/2 | 0 | Lead | +3, V2 | `motion-sampled-under-a-frame-budget` (agent as extractor, sampling declared); `generated-video-motion-extraction` (solvers only). n=1, paywalled method. Tested by the replica |
| 2 | Strip numeric timing from a brief that carries a reference | one | [00:07:10] | 2/2/1 | 0 | Lead | +3, V2 | `advice-card-bound-to-its-worked-example` ("A typed-in threshold is a guess presented as a standard"); `reference-shows-only-invariants`. Neither covers a number overriding an exemplar. Folded into the replica's task card |
| 3 | A frame-reading agent wants the effects a solver must not see | one | [00:04:45], [00:08:10] | 1/2/1 | -1 | Untriaged | +3 | `effect-free-motion-source` holds for solvers; the scope seam is a proposal. Effects are allowed in the clips so the replica tests it |
| 4 | Gate a walk by planted-boot drift (about 1 cm) | one | [00:06:48] | 0/2/1 | -2 | Caught | +3 | `motion-quality-gating` `montage-budget-and-root-motion-lint`; `generated-asset-world-scale`. Used as the replica's gate at 1 px |
| 5 | Clip from a game frame, prompt only camera and motion | one | [00:02:44] | 0/2/1 | -2 | Caught | +3 | Memory lynx-media-decisions (LTX: describe the camera move); `generated-shot-sourcing` |
| 6 | Shoot each move from behind and from the side | one | [00:02:30] | 0/2/1 | -2 | Caught | +3 | `two-view-reference-composition` |
| 7 | The reference arm runs about 15% longer (3.5 h against just over 4 h) | one | [00:03:50] | - | - | Untriaged | thin | Cost datum for the operator's spend call; `unattended-build-loop` not changed |
| 8 | Vendor 4K image-to-video, 16 clips for about 2,500 credits | one, sponsor | [00:01:00], [00:03:09] | - | - | Untriaged | thin | No local use: our clips are local LTX, and the agent reads small frames anyway |
| R | Replica: the Water mage animated by an agent from words against words plus LTX reference clips | - | - | - | - | Held, blockedOn | render-bound | Below |

## The replica, held: `shift-replica-mage-water-reference-animation`

The D2S slice Water mage (`body-water-target`) at the slice's 190 px at 1440p, made to move by
Claude Code (Fable 5.2) twice from one shared cut-out rig: arm A from words, arm B from the same
words plus every frame of 8 local LTX-2.5 clips (run, cast, absorb, hit-light; behind and side;
first frames are Codex stills; prompts carry camera and motion only). No timing number in either
brief. Gates: planted-boot drift at most 1 px (about 0.95 cm) on the run's stance frames, read from
part positions the shared rig publishes in `__arena.snapshot()`; pelvis drop against idle on absorb
and hit-light; unasked secondary effects; wall time and tokens; arm B's declared sampling. Shown as
a 30-40 s capture per arm side by side; sighted verdict. It answers D2 §8 Q3 in part. About 25 GPU
minutes, two runs of up to 4.5 h, plus 2-4 h for the shared rig. Fallback if the owner keeps
mage-arena-pc asleep: arm C of `boss-attack-from-generated-motion` on PoF, after that row renders.

Blocked on three operator words: wake mage-arena-pc (or pick the PoF fallback); the unattended
Fable spend (about 9 h plus the rig split); confirm the row sits outside R6's close.

## Against the operator's routes

- LTX-2.5 is the default for motion reference; no H3 and no download.
- Codex image_gen draws the stills; no Flux (removed 11-08).
- Tests need content with a goal: the capture is the mage's real slice moveset, judged as
  footage of the game.
- Full videos start only on signal; this row waits for the owner's word.

## Proposals (not landed)

- mage-arena-pc: a `BodyRig` cut-out path beside the flipbook behind `?body=rig`, publishing
  per-part world positions in `snapshot()`. Built inside the replica's worktrees only; the main
  checkout changes after the verdict, with the owner.
- `motion-sampled-under-a-frame-budget`: a line that an agent animating a character from reference
  frames is this technique's tool-using case, with row 1's weight-not-moveset claim as a
  condition, only after the verdict or a second voice.
- `generated-video-motion-extraction` "Where this subject stops": name the frame-reading agent as
  a neighbour for which effects in the clip are signal (row 3), only with evidence.
- A brief rule (row 2), for the house's unattended-build briefs, only after the replica shows the
  number overriding the reference or not.

## Plan homes

Rows drew on `generated-video-motion-extraction`, `motion-quality-gating` and, outside the plan's
list, `visual-style-locking` (motion-sampled-under-a-frame-budget) and
`production-prompt-architecture`. `animatable-character-design`, `sprite-and-atlas-production`,
`reference-parity-gating` and `unattended-build-loop` drew no row: the source names no character
design, atlas or parity rule, and its run times are a cost datum, not a loop practice.
