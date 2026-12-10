---
source: "github:bardisty/comfyui-minimax-h3-pro @ 92fd4462"
kind: practitioner build-walkthrough in repository form (node pack, eight example workflows with outputs)
url: https://github.com/bardisty/comfyui-minimax-h3-pro
title: "MiniMax H3 Pro (ComfyUI nodes)"
author: "bardisty (builder)"
commit: 92fd4462016eff35e8017f4b22f036f18b804fd6
licence: GPL-3.0-or-later (design only, no code copied)
words: about 24,800 words of Python and a 4,033-word README (miner); lander re-read encode.py, nodes.py 815-823
fetches: 0
extracted: 15
accepted: 1
declined: 0
leads: 5
already_covered: 6
untriaged: 3
currency: 0
held: 0
dispatched: 0
applied: 0
shipped: 0
run_id: h3-long-take-segment-carry
siblings: 3
rescan_when: "the Viggle-Animate model, LoRA and text embedding are on disk (example 07's latent hold can then run on a prompt-driven take); or the pack publishes timings or join measurements; or 8 weeks elapse (2027-02-04)"
---

# MiniMax H3 Pro (bardisty), mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-long-take-segment-carry`. The merged technique and the builder specs are
in [[2026-12-10-h3-master-extender]].

A node pack over ComfyUI's stock H3 nodes: canvas and timing, a structured prompt writer and linter, a frame-0
latent lock, ref2va with references, a hi-res pass with frozen audio, reference-view generation and a Viggle
chunked sampler with a latent hold.

**Boundary finding.** Its latent packing names the H3 video VAE's 17-frame encode clip (`encode.py:13-14`: "H3
packs the first frame alone and then groups of 4"; the row map at `:27-28`). The lander confirmed it in ComfyUI
core `63be2f9`: `comfy/ldm/minimax/vae.py:431` `clip_length=17` and `encode_temporal` (`:664-676`) encoding each
17-frame slice separately; `MiniMaxH3AddGuide` encodes a guide clip with `vae.encode`
(`comfy_extras/nodes_minimax_h3.py`). That explains a measurement gravitone made empirically (quest LOG line 282:
"Frames 0 and 17 come back as handed (1.1-1.3); the others are re-drawn by H3 and sit 3-6 away") and the
operator-confirmed cut on frame 17 (line 414, T9). It answers the application's 11-19 sentence that keyframe
following on the reference checkpoint "is unmeasured".

## Triage

Accept bar +3. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | ref2va follows a frame-0 guide; of a carried clip only frames on 17k come back as handed; cut a carry join on 17 | 3/0/1 | **landed** as a dated bullet in `process--generated-shot-sourcing` (boundary 1, convergence +1 across ComfyUI code, gravitone's log and this pack, refutes "unmeasured" +1; RISK 0, all three opened; append: the 11-19 bullet is dated, so it stays true as read) |
| 1b | The same, stripped, as a boundary on "Continuity carry" | 2/0/1 | untriaged |
| 2 | Hold raw latent from before a window's degraded tail | - | covered: the operator's rejected Geiru drop (11-26) plus gravitone practice; `reconsider?` noted, not relitigated |
| 3 | Latent-hold joins match the source's frame change | - | covered (frame-step / median measure); recomputed on the shipped clips, holds; a motion-driven model, the easiest case |
| 4 | A latent hold adds no luma step at the join | - | evidence, folded into the technique's "When not to use": the lander re-measured steps of -0.89 and -0.44 at the joins (p95 of all frame steps 1.03) on a constant offset of about -8.6 |
| 5 | Speech slurs at 4 steps with a turbo LoRA | - | lead; the premise is corrected: example 03 runs an 8-step LoRA at 4 steps |
| 6 | Context-IR prompt format | - | covered: MiniMax's own guide, already in gravitone |
| 6v | Voiceover: say the on-screen character's lips stay closed | - | a vendor-primary voice for the cluster's mouths-closed lead |
| 7 | Lint the prompt against its inputs | - | covered; 0 of 646 gravitone jobs mismatched (miner) |
| 8 | Switch reference stills from window N on | 1/1/1 | untriaged |
| 9 | Re-roll one window, later windows follow | - | untriaged |
| 10 | Tone references to a monochrome source | - | covered: "The import is also the lever" |
| 11 | Hi-res latent pass at 1.5x not 2x | - | lead |
| 12 | Small local vision models as prompt writers add cuts, drop dialogue | - | lead |
| 13 | Run-length masked modulation plus INT8 and sparse attention | - | lead, needs a timing |
| 14 | Viggle chunked latent-hold sampler | - | lead, model absent |
| 15 | Locked recording drive, frozen-audio refine, mouth-held head pass | - | covered |

The frame-0 hard lock (`nodes.py:818-821`: off by default on ref2va, "a locked frame can pop against frame 1") is
recorded in the bullet as the pack's statement, unmeasured here.

## Builder spec

Spec (b) in [[2026-12-10-h3-master-extender]]: gravitone `pipeline/production-shots.py` line 13 and the comment at
line 104 say nothing about where a clip join is cut, and a seat reading the route file today cuts on the first free
frame (22), which LOG line 282 calls "a pop when she dances". Append one sentence (cut on the continuation's frame
17, or 34 for a 39-frame clip; the previous take ends five frames early) and write `"cutAt"` into `rec` when
`guideClip` is set. Before/after: share of clip joins cut on a redrawn frame, read without a render from any
continuation against the clip it was handed. It folds into spec (a).

## Leads

Rows 5, 11, 12, 13, 14, with the return conditions in the miner's report: a gravitone route that keeps H3 speech;
an H3 latent-upscale pass in production; a local model writing H3 prompts; a timing on this box; the three Viggle
files on disk.

## Licence and execution

GPL-3.0-or-later: design in our words, no code copied. Nothing in the clone was run; the two shipped clips were
read with ffmpeg by a script outside the clone.
