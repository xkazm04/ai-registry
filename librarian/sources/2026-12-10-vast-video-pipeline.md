---
source: "github:anya-keller-ai/vast-video-pipeline @ f3e000de"
kind: practitioner build-walkthrough in repository form (a rented-pod ComfyUI workbench, agent-built)
url: https://github.com/anya-keller-ai/vast-video-pipeline
title: "vast-video-pipeline"
author: "anya-keller-ai"
commit: f3e000deefb5f1386f9700631970eec0cd04e7c1
words: 17053 (CONTEXT.md 2327, specs 12484, README and web README)
fetches: 0
extracted: 21
accepted: 0
declined: 0
leads: 10
already_covered: 6
untriaged: 5
currency: 0
held: 0
dispatched: 0
applied: 0
shipped: 0
run_id: h3-runtime-and-two-stage-graphs
siblings: 3
rescan_when: "a redesigned refine proof clears the 1.5x floor (rows 1 and 2; the 2026-12-11 pick was below it); or gravitone adopts a refine tier and a sung shot passes through it (row 3); or 8 weeks elapse (2027-02-04)"
---

# vast-video-pipeline, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-runtime-and-two-stage-graphs`. The merged proof and content candidate
are in [[2026-12-10-hearmeman-minimax-template]]. A rented-pod ComfyUI workbench built by an agent for one
operator: a dated problem-to-solution log and 52 decision specs, nearly all ending "not verified on GPU". **No
root licence**: design only for its own code and text. The vendored packs keep their licences and were read as
primary code: WAS Node Suite (MIT), ComfyUI-Open-H3-Regenerate (Apache-2.0). Nothing copied. Expected yield:
low, leads and proof inputs.

**Boundary finding.** The repository's useful content is the graph contracts of the packs it vendors, and they
disagree with each other on one point. During a picture-only refine, the reference regenerate node holds the
audio stream clean at encoded silence by default ("Audio stream held clean (never denoised) during the refine.
Reference: encoded silence", vendored `ComfyUI-Open-H3-Regenerate/__init__.py`), with the draft's audio as an
option. WAS keeps the first pass's sound in the latent, where the sampler re-noises it.

## Recomputed (lander, outside the clone)

- Flex knots 1000, 750, 500, 250, 100, 40, 0 through sigma = 12t / (1 + 11t): 1, 0.972973, 0.923077, 0.8,
  0.571429, 0.333333, 0. These equal this repo's `PIKA_SIGMAS` (web/backend/features/pika/pika.py:24) and its
  refine knots "100, 40, 0" (pika.py:35), which are the last three: sigma 0.571429, 0.333333, 0. A refine from
  there starts at 43 % draft. The reference regenerate refine starts at 9 % draft, the Mie-Tela "denoise 0.2" at
  25 %.
- The regenerate sigmas 0.909375, 0.857, 0.667 sit on a shift-6 grid (t = 0.626, 0.500, 0.250), as the vendored
  docstring says. The 2-step list 0.7, 0.494 is t = 0.28, 0.14. The repo's own spec gives a start of 0.8 against
  the node's 0.909. The source contradicts itself there and the lander did not resolve it.
- Source defect: the draft preset is 39 frames (config/presets.json:15), but the draft-to-full refine needs
  at least `min_frames` (pika.py:83), which is 124 (config/presets.json:44).

## Triage

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | A refine samples the **tail of the few-step adapter's own schedule** (100, 40, 0), not a generic denoise fraction (pika.py:35; WAS `nodes/sampling/pika_h3_flex_sampling.py`) | 3/1/2 = **+2** (G2 new technique elsewhere, +1 convergence: the 2026-11-30 pi-H3 voice and WAS are independent authors; R +1, the home is contested. Counter-voice: Mie-Tela trims a generic schedule) | **held**, under the bar. It is the proof's arm c, which measures it. See the 11-30 row below. A lead since 2026-12-11: c was picked over b below the floor (1.45x), which measures nothing (Verdict, below) |
| 2 | Pixel upscale, VAE re-encode, low-sigma re-sample is a promotion route; layout and motion carry, texture is redrawn, the draft's sound is kept (pika.py:180-260; WAS `nodes/latent/h3_hires_latent.py`) | merged | **held**, merged into row 1 of the Hearmeman note; a lead since 2026-12-11. The pixel route is the proof's fallback if the latent upscaler fails to load |
| 3 | The audio held during a picture refine is a choice: silence (reference default), the draft's audio (reference option), the latent's own re-noised (WAS) | lead | into the proof (draft audio held clean). The harm of silence on a sung or spoken face is a prediction, unrendered. Return: a refine tier adopted and a sung shot passed through it |
| 4 | The regenerate refiners expect the generator's raw native-size takes and the original prompt (CONTEXT.md:64) | lead | It is the risk the proof's arm b carries. Return: arm b's verdict |
| 5 | A dense 2K refine of 15 s ran out of memory on 48 GB; the repo defaulted to 5 s (CONTEXT.md:29) | lead, a dated fact | it shaped the proof: one 124-frame clip, no 2K arm |
| 6, 7 | Validate 17k+5 before submit; refuse a drifted graph before submit | covered | `silent-defects-get-a-code-or-an-error`; gravitone refuses node drift |
| 8 | Adapters built for the pruned base fail on the unpruned one | untriaged | no seam: gravitone runs pruned |
| 9 | Negative-weight prompting failed to remove a flame at -3 and crashed the allocator (n=1) | lead, a weak negative | Return: only if negative weighting for H3 is proposed again |
| 10 | A multi-task video VAE as the decoder for edit routes | lead | Return: decode smear or flicker flagged on a kept H3 line |
| 11 | Flex's trained canvases are 480p and 768p; 1280x704 is off that table | lead, no proof | the proof keeps the draft at the final aspect (640x352) |
| 12, 13 | Chunked interpolation sharing a boundary frame; reference-based denoise with lossless intermediates | untriaged | gravitone does not interpolate; never built in the tree |
| 14 | Context-loop segments with a 39-frame overlap | covered, out of scope | chained continuity was dropped on 11-19; not reopened |
| 15 | Guide-frame limits | untriaged | a dated fact gravitone lives with |
| 16 | **WAS Node Suite's H3 toolset** (MIT): De-RoPE re-render of fast motion at a slowed pace, H3 sparse attention with a dense comparison, four-step patching, H3 Hires Latent, extend loops that carry sound, cached reference encodings, tracked-crop face restore | **lead, the strongest new one** | Not mined here. Return: **its own intake row** on `github:WASasquatch/was-node-suite-comfyui`. De-RoPE speaks to the fast-motion smear the proof is built around |
| 17 | Core ComfyUI already splits and joins H3 AV latents | covered, a seam fact | core `LTXVSeparateAVLatent` / `LTXVConcatAVLatent`; the proof needs no custom AV node |
| 18 | A face-realism LoRA stacked after the Flex adapter | lead | Return: face identity flagged on a wide shot after the tracked-crop refine. No download proposed |
| 19, 20 | A face-refine pack retuned for Flex; one-step video SR with a streaming decode | covered | gravitone's tracked-crop refine; the SR needs core nodes newer than 0.42.1 |
| 21 | Ops on a rented x86 pod | untriaged, out of scope | |

## The 2026-11-30 row, re-counted

`2026-11-30-pi-h3-few-step-full-rough-cut` P-U1 ("derive manual sigma knots from the adapter's own scheduler")
stood at +1 with one voice. WAS is a second author: its sampler runs the adapter's trained knots, and a refine
starts from their tail. The upscaler author's example graph on this box runs a refine on the tail of its draft's
list (0.6316, 0.3158 after 0.9035). That is local evidence, not a cluster voice. Mie-Tela is a counter-voice: it
refuses partial strength on the fixed preset and trims a generic schedule for a different adapter. Lander
re-score: G2 +1 convergence, R1 for the contested home, **+2**. It does **not** reach +3. It is also render-bound,
so it waits on arm c either way. The 11-30 note is not edited: its row stays untriaged there, and this note
records the second voice.

## Leads

- WAS Node Suite's H3 set, MIT: its own intake row (row 16).
- Audio held during a refine: a refine tier adopted and a sung shot passed through it (row 3).
- Regenerate refiners want raw native-size takes: arm b's verdict (row 4). Arm b was not picked on 2026-12-11, but the pair was below the floor, so the row stays open.
- 2K dense refine out of memory at 15 s: dated, bounds the refine unit (row 5).
- Multi-task video VAE (row 10); face-realism LoRA (row 18); negative weighting (row 9); Flex canvases (row 11).

## Verdict (operator, 2026-12-11)

The operator's blind pick on `shift-proof-h3-two-stage-refine` (pair `c209`) was **arm c**, the Flex
adapter on its own tail knots over the shared draft. Every pair was below the 1.5x floor on the pixel measure
declared before rendering (a-b 1.16x, a-c 1.24x, b-c 1.45x). A finish measure picked after that (2.24x) does
not count. A pair below the floor may not author a landing (`/intake` Phase 6b), so nothing in `knowledge/`
changed. Numbers, GPU seconds and what would decide it: [[2026-12-10-hearmeman-minimax-template]] § Verdict.
Here: row 1, the refine on the adapter's own tail, was arm c, and c was picked over b. That pair is pinned
by design and reached 1.45x, below the floor, so the pick does not measure row 1. It stays at +2 and becomes
a lead. Likewise the 2026-11-30 P-U1 row is not re-counted: it stays untriaged there, with this note's
second voice. Row 2 is a lead with the Hearmeman row.

## Design record

- decision: refine a draft by re-encoding its upscaled frames beside its sound and sampling the adapter's last
  knots. where: pika.py:35 `PIKA_REFINEMENT_KNOTS = "100, 40, 0"`. corpus: resolution-as-stage-property (two
  routes only).
- decision: the regenerate node holds the audio clean during the refine and muxes the draft's audio at the end.
  where: vendored `ComfyUI-Open-H3-Regenerate/__init__.py` (the `OpenH3RegenRefineLatent` tooltip). corpus: NONE.
- decision: graphs are pinned by node class and exact filename and refused on drift. where:
  `specs/pika-draft-to-full.md`. corpus: silent-defects, a catch.

## Untriaged

Rows 8, 12, 13, 15 and 21. Not read: 30 of the 52 specs (title and grep only), the frontend, most of the
backend, and 2,060 of WAS's 2,069 files, De-RoPE among them.
