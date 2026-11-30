---
source: youtube:MKzpqy7qUTU
kind: video
url: "youtube:MKzpqy7qUTU"
urls:
  - https://www.youtube.com/watch?v=MKzpqy7qUTU
title: "I Made America and China Build Rival AI Anime Studios"
author: "Noble Goose (first-party build account inside a sponsored contest, ChatLLM/Abacus AI; the channel's finished short was measured in the 11-22 batch, a different video)"
words: 2005
extracted: 10
accepted: 0
declined: 0
leads: 1
already_covered: 3
untriaged: 5
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-agent-studio-trailer-with-critic
siblings: 0
fetches: 1
rescan_when: the operator picks the host for held row shift-replica-1130b-studio-teaser-critic (one word, frj or warm) and its verdict lands; or a second channel reports a critic seat sending clips back before the cut, or an audio-anchored mouth on a generated talking shot; or gravitone trailer-clip moves past 0.1.0; or 8 weeks elapse (2027-01-25)
---

# Agent studio trailer with a critic, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `agent-studio-trailer-with-critic`, board run
`shift-1130b-agent-studio-trailer-with-critic`. The question: can a studio of agent seats
(writer, director, prompt writer, critic) take a premise to a trailer people would watch, and
what must the brief force? One miner read the whole transcript (2,005 words, 10:18) and the
description (one yt-dlp fetch). Nothing on screen was watched. No GPU, no ComfyUI call, no
download. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a practitioner build-walkthrough wrapped in a
sponsored two-country contest. The tour half (model roster, cloud tools, "USA vs China") is
sponsor framing. The operating half is first-party: both version-one trailers failed (China a
silent mood reel with no names, USA lines over frozen mouths), the host sent both back with one
rule ("If a character talks on screen, the voice has to be generated inside the video itself so
the lips actually match", [00:06:26]), and version two spoke the premise and "worked a lot
better", graded "five out of 10s". Expected: zero to one upper-layer rows. That held: 0
accepted, 1 lead, 3 caught, 5 untriaged, 1 replica held.

**Voices.** One channel, one voice, no convergence. No prompts, shot lists or agent
instructions are published; the description holds affiliate and sponsor links only, not
followed (replication.md).

**Admission.** The **+3 bar** governs. `SCORECARD.md` read on 2026-11-30: the last nonzero fp is
2026-11-19 and no re-derivation is recorded, so the Phase 5 Step 4 step-down has not fired, and
the brief's "+3 unless shown lowered" is not overridden. Rows 2-4 score 1/2/1 = -1 raw and also
carry the V2 veto (n=1, unblinded, no primary). `auto=0/3/0`, **fp=0**: the miner accepted
nothing. **Escalation:** none landed; the replica changes a gravitone skill only after a verdict.

## What landed

This note, its ledger lines, and one held backlog row, `shift-replica-1130b-studio-teaser-critic`,
blocked on the operator's host pick. No corpus file, no project code, nothing in ComfyUI.

## What the promotion read found

- **The audio-guide route exists, and the plan named the wrong one.** ComfyUI checkout 63be2f9
  (2026-10-18), `comfy_extras/nodes_minimax_h3.py` l.166-235: `MiniMaxH3AddGuide` takes an
  optional `audio` input ("Soundtrack to anchor starting at the same frame index, cropped to the
  video's remaining duration") with `audio_vae` and `frame_idx`, encodes it and appends an
  `audio_latent` keyframe to `minimax_keyframes`. `MiniMaxH3ImageToVideo` outputs `positive` and
  the AV latent, so the guide chains between it and `BasicGuider` (FRJ C03 graph: 140:131 into
  140:126). The plan's "ElevenLabs line as the clip's audio reference" is `ref_audios` (timbre),
  the route 11-19 rejected. Never run here; whether keyframes survive the Flex lcm 6-step
  schedule is untested.
- **The plan's host is wordless.** gravitone `rethink-1116/2026_10_26_c_40.json` (One Minute
  Past): format notes "No dialogue, no text"; `narrationNote` "No voice ... a voice would explain
  the one thing the viewer should find for themselves"; 55 s; the minute is a cat. A trailer
  whose characters speak its premise would spoil it and has no lines to cobble (promise-ledger).
- **Front Row Job assets are on disk** (`.ai/shift/replicas/shift-replica-bbtc-front-row-job/`):
  sheets for all six (vera, otto, tomas, rafi, ines, lena), plates P1-P6, stills C01-C07, picked
  voices (`voices/picks.json`), 17 TTS lines with `.align.json`, beds, `mix.mjs`, graphs
  C01-C12. The 11-30 agent-edit drop cleaned only that row's own item files.
- **The miner's shot clock does not fit its lines.** Measured from the align files: C01-1 4.88 s,
  C02-1 1.84 s, C03-2 Tomas 3.84 s, C03-3 Vera 2.16 s, C07-2 Rafi 2.88 s, C04-1 Otto 0.96 s. T3 at
  3.5 s cannot hold a 0.30 s onset plus 3.84 s; T1+T2 at 6.0 s cannot hold 6.72 s of voice-over.
  Re-timed: about 21.7 s, premise spoken by about 7 s (row below).
- **The miner's GPU estimate was the 1280x704 figure.** FRJ `results.jsonl` measured 98.6-111 s
  per 832x448 124-frame Flex 6-step clip, so 6 clips plus 3 reshoots is about 18 min, not 60-75.
- **trailer-clip is 0.1.0 and its audio rule is stale.** gravitone at c5802d54; `SKILL.md` last
  changed b0442382 (2026-11-06); description and l.106: "Native audio only until the operator
  says the trailer holds ... A custom layer (probably ElevenLabs)". It predates 11-19 (native
  speech rejected, arm d shipped). A proposal, not an edit.
- **Memory checked.** 11-20 FRJ 12-cut short closed positive ("Voice clear even if not matching
  always"); 11-30 agent-edit replica dropped ("we will not chase the agent-run final cut"). The
  discriminator: that row asked whether an agent can *edit* finished FRJ footage; this one asks
  whether critic seats sending clips back and an audio-anchored mouth make *new* shots. It reuses
  FRJ assets, not the dropped question.
- **Overlap with a held row.** `shift-lead-adta-audio-first-face-pass` (11-30) also targets FRJ
  mouths. Discriminator: it swaps in a new model (LongCat, night download, E1); this row keeps the
  shipped FL2VA Flex route and adds one guide node. If this gate passes, that lead loses urgency.
- Corpus quotes re-read: `trailer-structure` (introduction "the part whose absence turns the
  escalation into noise"; the mood lane "either a specialty-lane choice or a defect, and the
  structure alone cannot tell you which"), `llm-seat-assignment` ("reliable at *finding*
  familiarity"; "The concept and taste seat stays human"), `music-video-production` § Sync ("That
  is a direction, not a rule"), `generated-shot-sourcing` l.514. All hold as the miner quoted.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K1 | Model critics let two unwatchable v1 trailers through; the human caught both at the premiere | one | [00:05:52] | - | - | Caught | catch | `llm-seat-assignment`: critique finds familiarity, does not judge which is best; taste and take selection stay human |
| U2 | A trailer for an unknown work speaks its premise early; the mood lane presumes an audience that holds it | one | [00:06:56], [00:08:28] | 1/2/1 | -1 | Untriaged | +3, V2 | `trailer-structure` introduction and mood-lane paragraph; would add a discriminator (does the audience hold the premise?) as an append. Tested by the replica |
| L3 | A line shown on a face is generated with, or driving, the picture, never laid over a mute mouth | one | [00:06:26] | 1/2/1 | -1 | Lead, held replica | +3, V2 | `music-video-production` § Sync covers sung shots only, as a direction. Our route: `MiniMaxH3AddGuide` audio at the line's onset frame, native track dropped, arm d mix laid back |
| U4 | Check identity per clip against the locked sheet, not at a halfway review | one | [00:03:58] | 1/2/1 | -1 | Untriaged | +3, V2 | `identity-split-from-state`, `approved-reference-sheet`: lock the design is covered; check timing is not. Tested by the replica's critic |
| K5 | Writers from different vendors converged on one premise (sister, lost brother, dark water, a thing to burn) | one | [00:02:30] | - | - | Caught | catch | `llm-seat-assignment` / divergence: convergence "within a model and across vendors" |
| U6 | Route shots to engines by shot class | one | [00:03:23] | - | - | Untriaged | V2 | `generative-provider-routing`; both studios scored 5/10, one local video engine here |
| K7 | Keep the span that works instead of reshooting | one | [00:03:48] | - | - | Caught | catch | `generated-shot-sourcing`: priced per usable frame (l.514) |
| U8 | Fixed credit budget, over means fail | one | [00:01:15] | - | - | Untriaged | not opened | `gate-before-every-credit-spend` (map hit) |
| U9 | Multi-model hub and roster | sponsor | [00:00:25] | - | - | Untriaged | currency, unverified | Sponsor framing; model names unverified |
| R | Replica: agent-seat teaser with critic send-back and audio-anchored mouths | - | - | - | - | Held, blockedOn host pick | render-bound | Below |

## The replica, held: `shift-replica-1130b-studio-teaser-critic`

Blocked on one word from the operator: the host.

- **frj (recommended).** A ~21.7 s 16:9 teaser for the Front Row Job by writer, director, prompt
  writer and critic seats (fresh Claude seats, written hand-offs). Lines cobbled verbatim from the
  shipped TTS, zero ElevenLabs spend. Shots: T1+T2 7.3 s (bandstand, Vera and Otto in the front
  chairs; then the two chairs low and close; VO C01-1 then C02-1, off-screen), T3 4.3 s (Tomas at
  the tram stop, C03-2, anchored), T4 2.7 s (Vera, C03-3, anchored), T5 3.4 s (Rafi with Biscuit at
  Otto's feet, C07-2, anchored), T6 3.0 s (reset to near-silence, Otto turns, C04-1 "The tram!",
  anchored), 1.0 s black. The tag ("Morning, Lena.", "Nine years ...") is withheld. Tests L3, U2,
  U4 and the critic.
- **warm (alternative).** A teaser for gravitone's The Warm Spot (172 s narrated bedtime short,
  K1, rough cut and 20 clips on disk, no narration audio on disk). No on-screen speaker, so the
  lip gate and anchored shots drop out; tests only the critic send-back and per-clip identity
  (U4). Premise-spoken (U2) is untestable without a narrator voice, which this row will not pick.

Gate first (frj): T3 alone with the guide. Measures: (a) Pearson r of 10 ms RMS envelopes, native
track against the anchored line over its span, STOP below 0.6 (the guide did not take); (b) mouth-box
mean absolute frame difference correlated with the line envelope, recorded; (c) the critic's read.
STOP also if the mouth is still through the line. (a) shows the guide took in the audio stream; it
does not show the mouth moved, which (b) and (c) answer. A STOP files the lead "an audio guide does
not drive the mouth on FL2VA Flex 6-step" after one clip. Critic: a fresh Claude seat, never the
local model (`_trailer-gate` 11-08: 0 of 6 caught); same family as the writer, so a filter, never
the verdict. Reshoots 3 in total; cut-level pass may send the cut back once (no GPU). Sighted,
never marked proven; verdict keep developing / close / drop on one page.

## Against the operator's routes

- Arm d stays shipped; this row lays it back after the guided render.
- H3 `ref_audios` for dialogue stays superseded (11-19); the guide is a different input.
- RTAI trailer stays frozen; One Minute Past stays wordless.
- Full rough videos start only on signal: this row waits for the host pick.

## Proposals (not landed)

- gravitone `trailer-clip` next version: record the 11-19 decision in place of "Native audio
  only"; after the verdict, a critic stage with a send-back budget between clips and cut, and
  "premise spoken early for an unknown work" in the withholding budget.
- `trailer-structure`: U2's discriminator as an append, only with a second voice or the verdict.

## Plan homes

Rows drew on `trailer-structure` (introduction, mood lane, promise-ledger, withholding-budget),
`video-assembly` (`generated-shot-sourcing`), `character-identity-continuity`
(`identity-split-from-state`, `approved-reference-sheet`), `ad-concept-development`
(`llm-seat-assignment`) and `music-video-production` § Sync. `agent-chaining`, `plan-review`,
`multi-speaker-speech-production` and `cinematic-language` drew no row: the source reports seats
by name only, no review protocol, no multi-speaker production and no shot grammar.
