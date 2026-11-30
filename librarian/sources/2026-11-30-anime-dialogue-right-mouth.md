---
source: youtube:dQRNVkW6pYU
kind: video
url: "youtube:dQRNVkW6pYU"
urls:
  - https://www.youtube.com/watch?v=dQRNVkW6pYU
title: "How To Start Making AI Anime With Minimax H3"
author: "Skai Generated (practitioner build-walkthrough on hosted MiniMax H3 Max, OpenArt-sponsored, with a public Notion prompt pack; the channel's coded-shorts video was row K of the 11-22 batch, a different video)"
words: 1878
extracted: 10
accepted: 0
declined: 0
leads: 2
already_covered: 3
untriaged: 4
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-anime-dialogue-right-mouth
siblings: 0
fetches: 7
rescan_when: the held replica shift-replica-1130b-anime-two-voice-turns returns its S06 gate or its verdict; or a second, external channel reports speaker-bound audio on two on-screen speakers, or a reference sheet rendering as an extra copy of a character; or gravitone pipeline/production-shots.py gains speaker or sampler keys; or 8 weeks elapse (2027-01-25)
---

# Anime dialogue in the right mouth, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `anime-dialogue-right-mouth`, board run
`shift-1130b-anime-dialogue-right-mouth`. The question: how does a two-character anime short
keep one look and put every line in the right mouth? One miner read the whole transcript
(1,878 words, 8:55) and the public Notion prompt pack linked from the description (no login;
90 blocks, 5 image prompts, 4 video prompts, the 11 lines, the source's 4 clips and 11 line
mp3s). Clips 2 and 3 were downloaded and their frames and audio read. No GPU, no ComfyUI call,
no model download. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a practitioner build-walkthrough with finished work
and published prompts, on our own model family's hosted surface. The tour half (OpenArt
clicks, model shoot-out, credit price) yields catches and currency. The operating half yields
the speaker-labelled prompts and the source's own rendered clips. Expected: one replica, zero
or one technique, the rest catches. That held: 0 accepted, 2 leads, 3 caught, 4 untriaged, 1
currency, 1 replica held.

**Voices.** One channel, one voice. **No convergence.** The "extra copy of a character" failure
has three accounts (the source, gravitone's H3 lab, the Front Row Job replica), but the lab and
Front Row Job are our own runs, not external voices, so they count as evidence read in our tree
(V2) and never as convergence. The miner scored that row with +1 convergence; the lander struck
it.

**Admission.** The **+3 bar** governs. `SCORECARD.md` read on 2026-11-30: the last nonzero fp is
2026-11-19, and no re-derivation is recorded, so the Phase 5 Step 4 step-down has not fired. No
lowering. The highest scored row reaches +1 raw. `auto=0/5/0`, **fp=0**: the miner accepted
nothing. **Escalation:** none landed. The replica changes gravitone's production-shots job shape
and the Front Row Job dialogue route only after a verdict.

## What landed

This note, its ledger lines, one new held backlog row
(`shift-replica-1130b-anime-two-voice-turns`), and a replacement of the held row
`shift-replica-1130b-studio-teaser-critic` (same id) that adds a speaker-bound copy-marker arm to
its one-clip gate. No corpus file, no project code, nothing in ComfyUI.

## What the promotion read found

- **The vendor guide says what the miner quoted.** gravitone lab
  `foundry-out/production-fixture/lab-2026-11-27/research/repos/hf_MiniMaxAI_docs/docs/`.
  `VIDEO_PROMPT_WRITING_GUIDE_ref_en.md` §2.4: "When an `<Audio N>` explicitly corresponds to a
  target speaker, reuse that speaker's global ID in the definition: write `<Subject N> (Sx)`".
  §5.4: "When the subject speaks, write `<Subject N> (Sx)`". §4.2 relationship markers:
  `fully_copy` "The complete source audio serves as the target video's complete final audio
  track"; `partially_copy` "Only part of the timeline or selected audio layers are copied";
  `reference` "The signal is not copied directly; only timbre, rhythm, music style, dialogue
  content, or sound texture is referenced". The guide's own §2.4 example is a *timbre* binding
  ("`<Audio 1>` is the voice-timbre reference for `<Subject 1>` (S1)"), so speaker binding and
  the copy marker are two separate statements, and both are needed. Base guide §4.4: "characters
  who never vocalize receive no speaker ID"; voice-over line "while his lips remain completely
  closed". The ref guide's complete example ends a line with "She closes her lips".
- **The hosted rewriter is real and absent locally.** The vendor README: "H3-Context-IR is a
  hosted preprocessing and orchestration system designed for free-form multimodal inputs ... it
  is not included in this open-source release". The source's sentences feed that rewriter;
  locally we write the structured form ourselves.
- **The lab's sung result holds as quoted.** Job `jobs/171-M1-sing-b.json`: `refAudios` one
  track slice, prompt "`<Audio 1>`: fully_copy - `<Audio 1>` is reused 1:1 as the target video's
  complete final audio track" and "She sings the words of `<Audio 1>`", 158 frames, 1280x704,
  steps 4, `loraStrength` 0.6, `sampler` er_sde, `scheduler` beta. gravitone music-clip
  `LESSONS.md` 2.12.0 l.62: the operator found the chorus "synced and well done". So `ref_audios`
  is not timbre-only: what the prompt says the audio is decides it. Sung, one face, never speech
  on two faces.
- **`tools/shots.py` and `pipeline/production-shots.py` differ exactly as claimed.** The lab copy
  reads `j.get("loraStrength", 1)`, `j.get("sampler", "res_multistep")`,
  `j.get("scheduler", "simple")` (l.87, 119-120). `production-shots.py` (last commit 2311abdb,
  2026-11-23) hard-codes `strength_model: 1`, `res_multistep`, `simple`. Both take `refAudios`
  and the frame-0 `audio` guide. Ghost fix, LESSONS 2.12.0 l.58: "0 ghosts in 100 takes at 6
  steps and 15 of 15 clean at 4 steps ... The plain default (strength 1.0, simple) ghosted 1 of
  3".
- **The miner's runner is the wrong driver under /shift.** `tools/runner.py` POSTs `/free` before
  the first take and after every failure, and watches the lab's own `jobs/` folder. gpu-bank says
  never `/free` under /shift, and nothing may be written in gravitone. The banked row runs
  `tools/shots.py <job.json>` directly (it waits on a foreign queue and writes its ledger beside
  `out`), with every `out` in the item folder.
- **`ref_audios` exists only on reference mode.** ComfyUI `comfy_extras/nodes_minimax_h3.py`:
  `MiniMaxH3ReferenceToVideo` takes `ref_audios` (l.281-284, max 3); `MiniMaxH3ImageToVideo`,
  which the FL2VA Flex route uses, has none. So a copy-marker arm on the studio teaser row must
  render on the ref2va weights, not Flex. Both `minimax_h3_ref2va_pruned_int8_convrot` and
  `minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16` are on disk.
- **The Echo rethink confirms the miner's host correction.** gravitone
  `foundry-out/scout-outlines/2026-11-09/rethink-1116/2026_10_26_c_38.json`: "The Echo That
  Wasn't Hers" rebuilt as two counting games ("guess the sound in the jar, then count the echo,
  which comes home each time with one note more"), a bedtime piece with no second voice. The
  plan's "girl and the returning echo" two-voice host is the dead 10-26 rough. The replica is its
  own host, on the source's original story and lines.
- **The operator's 11-30 H3 direction is quoted correctly.** LESSONS 2.12.0 l.55: "Future clips
  with many cuts and fast-pacing changing environment and story would be more suitable scenario
  for H3 based videos"; l.67 lists "a written story with changing locations" under "Not tried".
- **Front Row Job's stray figures were not found on disk.** `verdict.json` (11-20, close: "Voice
  clear even if not matching always") and the replica folder carry no stray-figure or
  second-copy record. That account rests on memory and the sibling report only.
- **Shot clock.** The twelve shots sum to 1,454 frames = 60.6 s (the miner wrote 60.8 s). All
  lengths sit on H3's 17k+5 grid and at or under the lab's 158-frame clean limit.
- **Corpus gaps re-checked.** No file under `knowledge/media-generation` mentions lips closed,
  speaker IDs or a wrong mouth; none names a reference sheet rendering as a second copy.
  `visual-style-locking/style-block-restated-every-call` already carries the verbatim style
  sentence.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L1 | Bind each line to its speaker by ID and state the listener's lips closed | one | [00:05:57], [00:06:47]; pack clips 2-3 | 2/2/2 | 0 | Lead, held replica | +3; render-bound | No home. Format confirmed by the vendor guide (§2.4, §5.4, base §4.4); efficacy rests on one ~8 s two-shot in the source's clip 3 (sampled frames, one silent-stretch fault). Home contested between `video-assembly` and `talking-avatar`. A render-bound row may not land before a verdict |
| L2 | The copy marker, not the input slot, decides whether an audio drives the mouth or lends timbre | one, plus vendor primary | guide §4.2; lab job 171 | n/a | n/a | Lead | corroboration table | Corrects a shift-level premise (the studio teaser row and the plan: "ref_audios is timbre only"), not a corpus sentence. Applied as a replacement of that held row (gate arm b) |
| U3 | Prompts published for a hosted surface are inputs to its rewriter; open weights need the structured form written by hand | one, plus vendor README | README "not included in this open-source release" | 1/0/1 | +1 | Untriaged | +3 | `image-prompt-composition/prompt-dialect-matching` covers caption dialect, not a hosted rewriter. Boundary amendment, appends; tops out below +3 without convergence or a refutation |
| U4 | A speaker-attribution claim counts only from a shot where both mouths show | one | frames of the source's clips 2-4 | 1/1/1 | 0 | Untriaged | +3 | Used as the replica's acceptance condition: every line is spoken with the listener's face in frame |
| U5 | A reference sheet can render as an extra copy of the character: state the count, use the suppressing sampler recipe, check frames by eye | one (lab and FRJ are our runs) | pack clips 3-4; LESSONS 2.12.0 l.58 | 2/1/2 | +1 | Untriaged | +3, convergence struck | No home names it. Lab count read (0). FRJ account not found on disk (+1). Home contested between `character-identity-continuity` and `video-assembly`. The miner's +1 convergence counted our own runs as voices |
| U6 | Age words lift a child-read to young adult and do not push past it | one (scout-muse LESSONS is ours) | [00:04:15] | 1/2/1 | -1 | Untriaged | +3, V2 | gravitone scout-muse LESSONS 10-23 (a 44-year-old card read 25) is the discriminator: the phrase works up to the style's default, not past it |
| K7 | One style sentence, pasted unchanged into every prompt | one | [00:02:58] | - | - | Caught | catch | `visual-style-locking/style-block-restated-every-call` |
| K8 | Story questions before any credit (the source says five and lists six) | one | [00:00:53]-[00:02:08] | - | - | Caught | catch | `short-form-narrative-structure`; gravitone `whyWatch` blocks ask more |
| K9 | Lock the camera, give the motion to wind; say no music | one | [00:06:22] | - | - | Caught | catch | music-clip LESSONS 2.12.0 "Camera: locked holds". The source's clip 3 kept a bed under "no music" (-26 dB mean); arm d strips the native track anyway |
| C10 | Hosted H3: up to 15 s, 3 audio references, audio under 2 s rejected, four clips 2,400 credits | one, sponsored | [00:05:32], [00:07:15] | n/a | n/a | Currency, recorded only | corroboration table | Hosted surface only. Locally `ref_audios` caps at 3 (converges) and has no 2 s floor. No home carries hosted H3 limits; not landed |
| R | Replica: 60 s anime, two voices, turn-taking two-shots | - | - | - | - | Held, blockedOn voices | render-bound | Below |

## The replica, held: `shift-replica-1130b-anime-two-voice-turns`

A 60.6 s 2D anime short on the source's own story and lines (Nao and Pip: the same hill, a
floating city, an arena, home), judged as finished output beside the source's four clips.

- **12 shots** of 90-158 frames at 1280x704, 24 fps, each from its own Codex keyframe (2 sheets
  and 3 backgrounds from the pack's prompts verbatim, 12 keyframes), **11 lines**, every one
  spoken with the listener's face in frame, **3 turn-taking two-shots** (S06 city, S09 arena,
  S10 home). The source exercised one.
- **Prompts** in the vendor's structured full-reference form: Nao and Pip sheets as
  `<Picture 1-2>`, the keyframe as `<Picture 3>` and frame-0 guide, `<Audio N>` bound
  `<Subject N> (Sx)`, the style sentence verbatim, "exactly one of each in every frame, never a
  second copy", tripod-locked, wind carries the motion, and after every line "while
  `<Subject M>`'s lips remain completely closed".
- **Gate first, S06 only, same seed:** arm A, the two lines as separate `<Audio 1-2>` marked
  `partially_copy` at their onsets; arm B, one pre-timed dialogue wav as `<Audio 1>`
  `fully_copy`, also anchored with the frame-0 audio guide. Measures: envelope r and onset
  offset per line window; a fresh Claude seat's open/closed/moving read of each mouth at 6 fps,
  giving listener-closed % and speaker-moving %; figure count by eye. **STOP** if both arms show
  listener-closed under 75 % or speaker-moving under 50 %. Otherwise the higher listener-closed
  arm (tie: B) renders the other 11 shots.
- **Route:** gravitone lab `tools/shots.py` (ref2va pruned int8, ref2v turbo 4-step LoRA at 0.6,
  er_sde, beta, 4 steps), run directly, never `runner.py`; arm d mix (native track removed, lines
  at their onsets, panned to each character's side, wind bed on hill shots, no score).
- **GPU about 110 min** (lab rate about 61 s per second of footage at 1280x704: 62 min of shots,
  7 for the gate's second arm, about 40 for a second seed on the 7 dialogue shots).
- **Blocked on** the operator's ok for ElevenLabs v3 Voice Design (2 voices, 11 lines) and the two
  voice picks from previews, or the word "stock" for the source's own stock voices (River for
  Nao, Liam for Pip).

## Cross-cluster: the studio teaser row

`shift-replica-1130b-studio-teaser-critic` (landed in 4177c04bf) assumed `ref_audios` is
timbre-only. The guide's §4.2 and the lab's sung job show the copy marker makes the audio the
clip's soundtrack. The row is replaced under its own id with one addition: a gate arm b on T3
that renders on the ref2va route through `tools/shots.py` with the Tomas line as `<Audio 1>`
bound `<Subject 1> (S1)` and marked `partially_copy`, measured the same way. Everything else in
the row, its claim and its `blockedOn` stay verbatim; `estGpuMin` moves from 20 to 25 for the
extra clip and model swap.

## Against the operator's routes

- Arm d stays shipped; both rows strip H3's native track.
- H3 native speech stays rejected (11-19); these arms use H3's audio only to drive the mouth.
- Micro-drama stays parked; this is a gentle two-voice short, not an acting test.
- Full rough videos start only on signal: the replica waits on the voice decision.

## Proposals (not landed)

- gravitone `pipeline/production-shots.py`: read `loraStrength`, `sampler`, `scheduler` from the
  job as the lab copy does (the ghost fix), and, after the verdict, a dialogue job shape with
  speaker IDs, a copy marker and the closed-lips line.
- `video-assembly` or `talking-avatar`: L1 as a technique, only after the verdict or a second
  external voice.
- `character-identity-continuity`: U5 as a technique, only with an external second voice.

## Plan homes

Rows drew on `visual-style-locking`, `image-prompt-composition` (`prompt-dialect-matching`),
`character-identity-continuity`, `talking-avatar` and `multi-speaker-speech-production` (no
speaker-to-mouth binding; voice identity only). `character-voice-design` and
`generated-speech-acceptance` drew no row: the source used stock voices and judged by ear without
a protocol.
