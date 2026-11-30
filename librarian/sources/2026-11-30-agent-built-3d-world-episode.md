---
source: youtube:wpFw66kKixU
kind: video
url: "youtube:wpFw66kKixU"
urls:
  - https://www.youtube.com/watch?v=wpFw66kKixU
title: "I Threw $1000 at Fable 5.2 to Build The Coolest Demos Possible"
author: "Nick Saraev (first-party build showcase, agency owner, course funnel; prompts behind the free Maker Zero signup, not joined; same voice as 5mA9Hab09Do, mined 11-20)"
words: 3185
extracted: 10
accepted: 0
declined: 1
leads: 1
already_covered: 3
untriaged: 4
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-agent-built-3d-world-episode
siblings: 0
fetches: 3
rescan_when: the operator answers held row shift-replica-a3dw-f2-chair-blender-episode (spend cap, host, camera, GPU) and its verdict lands; or a second channel publishes an agent-built 3D film with its prompt, wall clock and render route; or Anthropic changes Fable 5.2 pricing or the Max/Ultra plan multiples; or gravitone F2 gains a video medium; or 8 weeks elapse (2027-01-25)
---

# Agent-built 3D world episode, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `agent-built-3d-world-episode`, board run
`shift-1130b-agent-built-3d-world-episode`. The question: can an agent build one 3D world in
Blender, light it properly and animate it into an episode that reads as high quality, and
what does each build cost? One miner read the whole transcript (3,185 words, 16:14) and the
description, resolved the intro clips through the public syndication endpoint, and ran two
CPU-only Blender probes. Nothing on screen was watched. No GPU, no ComfyUI call, no download,
no signup. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a first-party build showcase with no failure counts:
the tour half of a practitioner build-walkthrough. The creator is authoritative only about
what each build cost him (12 priced builds, API dollars plus plan share). Everything else is
tour narration with terms used loosely ("baking ... is either ray tracing or path tracing") and
no prompts, timers or effort settings. Expected: a currency row, catches on the look advice,
and one replica only on a host that wants exactly this. That held: 0 accepted, 1 declined, 1
lead, 3 caught, 4 untriaged, 1 replica held.

**Voices.** One channel. His 11-20 video is the same voice and does not count. On "an
agent-built 3D piece costs tens of API dollars" three voices now agree: this source ($11.39 to
$103.11 a build), Felix Rieseberg (about $550 for a whole game, 11-20) and the 3D-scene
benchmark channel ($16 to $62 a scene, 11-20). That agreement is about cost scale only.

**Admission.** The **+3 bar** governs. `SCORECARD.md` re-read 2026-11-30: the last nonzero fp is
2026-11-19 (`auto=0/2/1 fp=1`), and no re-derivation or step-down is recorded, so Phase 5 Step 4
keeps the raised threshold. The two upper-layer rows score 2/2 = 0 raw. Currency and the lead
ran under the corroboration table (Phase 5, v2.8 shape routing). `auto=0/0/0`, **fp=0**: the
miner accepted nothing. **Escalation:** none landed. The replica would change gravitone's F2
medium only after a verdict.

## What landed

This note, its ledger lines, and one held backlog row,
`shift-replica-a3dw-f2-chair-blender-episode`, blocked on four operator calls. No corpus file,
no project code, nothing in ComfyUI.

## What the promotion read found

- **Cost table re-read against the captions.** The cached transcript confirms every figure the
  miner copied, for example Under the Glass "$33.18 in API pricing ... 5.3% of a $100 plan ... 1.3%
  [00:01:42] of a $200 plan", Breakwater "$103.11 ... 16% ... 4.1%", and the toon short "$17 ... 2.7%
  ... 0.7%". The dollars are self-reported. No log is shown.
- **Fable 5.2 price re-verified at the primary source.** Pricing docs page, fetched 2026-11-30:
  Claude Fable 5.2 "$8 / MTok" input, "$40 / MTok" output, cache hits "$0.20 / MTok", 1-hour cache
  writes "$16 / MTok". This prices the held row's cap. The corpus publishes no Fable price, so
  there is no clock to reset (currency 0).
- **The "about 4x" plan maths is contradicted by the primary source.** claude.com/pricing, fetched
  2026-11-30: Max $100 "5x Pro usage every 5 hours and every week", Ultra $200 "10x Pro usage every
  week", and the Fable row reads "50% of weekly limits" on both. So the published Fable allowance
  ratio is **2x, not 4x**. His meter really did read about 4x: the twelve rows give it
  consistently, and he says so himself ("1.5% of your $200. That works out to be one quarter of
  that"). The likely discriminator is a legacy $200 tier at 20x Pro (20/5 = 4). That is inferred,
  not verified. Row 2 is declined as currency. His "1.8 percent, also known as $1.8 ... 45 cents"
  is wrong in any case: it multiplies a weekly share by the monthly price.
- **The Blender-first quote describes the landing page, not the films.** [00:12:07]-[00:12:32] "we built this
  by having Fable 5.2 create everything in Blender ... exports that file and then optimizes it to
  run in a browser" is about Shareware, and the next line says "the browser component actually runs
  the operating system". How the films were rendered is not stated.
- **EEVEE under a lease is not a route the bank offers.** gravitone `pipeline/gpu/hold.py` takes
  `--engine` `comfy` or `ollama` only, and `gpu-bank.md` sends GPU work through ComfyUI's queue.
  The 11-20 `agent-authored-3d-scene` lander moved its Blender arm to Cycles on the CPU for that
  reason (the r4 and r9 precedents did the same). The bank's own figure for EEVEE on Lynx is "about
  11 s per 1024x1024 frame", not the miner's 1-2 s. So the miner's "EEVEE 1,200 frames, 20-40 GPU
  min" is wrong twice: it is about 3.7 h of GPU at the bank's rate, and the bank would not run it.
  The banked row is a CPU held-frame plan. EEVEE stays an option, gated on one operator call.
- **Locked camera makes most frames free.** At identical framing, an era change is a pixel
  crossfade, and the pencil-to-paint device is a mask wipe between two stills of one era. The
  miner's "7 x 48 = 340 transition frames" therefore drops to about 16 stills plus two small
  animated passes (row below).
- **Host facts checked** (gravitone `foundry-out/scout-channels/F2.json`, git-ignored, read at
  c5802d54): channel medium `storyboard`, look "one locked camera, the object centred at the same
  size in every frame", edge "Documented versus inferred is labelled on screen". F2-07 "The Chair":
  state `kept`, 2026-11-08 (Codex board review, operator on the batch), kept again in
  `scout-codex/2026-11-09-r2/verdicts.json`. Its storyboard panels (night 2026-10-27-2, c-05)
  carry "auto-accepted 2026-11-09 on the operator's instruction". Spec "Device: half pencil, half
  paint". **Correction to the miner:** F2-03 was rejected in the 11-09-r2 board review even though
  F2.json still reads `kept`. Only F2-06 and F2-07 were kept in both rounds.
- **Tools checked.** Blender at `<home>/ai/tools/blender-5.2.2-windows-arm64/blender.exe`
  answers `-b --version` with "Blender 5.2.2 LTS (hash d13f752e3b9c built 2026-09-15)". gravitone
  `lib/foundry/mesh/blender.ts` (last changed b845b969, 2026-10-22) spawns `-b --factory-startup
  --python-exit-code 1 -P <script> --`, reads the answer from a result file, and enforces a
  timeout.
- **Memory checked.** 11-19: "r19 three.js style kit dropped; r17 arm b (2D) kept"; r19
  `verdict.json` reads `"r19": "drop"` with a story reason. 11-16 (ideas-must-earn-the-watch): for
  documentary "amazing visual quality with well thought video directions and cuts, and elevenlabs
  narration"; the 11-09 outlines were "extremely mediocre". The discriminator from r19: r19 asked
  whether a WebGL page captured in software can be the finished picture of an ad. This row asks
  whether Blender itself can render an agent-built diorama episode. It uses no browser, no kit and
  no glTF. The operator may still strike it as the same question.
- **Homes.** `agent-run-budgeting` (read whole): ceilings come "from the distribution of honest
  runs", and it holds no per-piece figure. `model-and-effort-selection` § cost: "Report the tier's
  cost in the units that actually bind ... share of the allowance". The source's plan-share column
  fits that rule (catch, row 1). `live-system-demo-film` is not a home: its premise is that the
  picture is evidence of running software. Only its audio-first pacing carries over.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Per-build cost of agent-built 3D pieces: $11.39-$103.11 API-priced, films $17 and $23.31 | three on scale (this, Felix, benchmark) | [00:01:16]-[00:15:32] | - | - | Recorded, not landed | currency (corroboration table) | Fable 5.2 price re-verified (primary). Per-build dollars self-reported, no log. No published claim to reset. Sets the held row's cap |
| 2 | The $200 plan holds about 4x the $100 plan's allowance | one | derived; [00:12:07] | - | - | Declined | currency, primary contradicts | claude.com/pricing: Max 5x, Ultra 10x, Fable 50% on both = 2x. Legacy 20x tier inferred |
| 3 | Bake light so a browser scene looks soft and runs | one | [00:01:57]-[00:02:34] | 2/2/2 | 0 | Untriaged | +3 | No managed project ships browser 3D. His premise mixes baking with progressive path tracing (Fast Lens [00:05:33]) |
| 4 | A fixed viewpoint buys fidelity | one | [00:03:26] | 2/2/1 | 0 | Untriaged | +3 | Nothing owns locked-view precompute. Used by the held row: locked camera makes the held-frame plan |
| 5 | Stylise anything human to avoid the uncanny | one | [00:08:43]-[00:09:22] | - | - | Caught | catch | `default-attractor-rejection`, `medium-vocabulary-locking`. Held row: hands only |
| 6 | The agent writes its own production prompt from a one-line brief | one | [00:09:22]-[00:09:34] | - | - | Caught | catch | `llm-seat-assignment`, `prompt-assembly`. Held row step 1 |
| 7 | God rays and dust raise perceived quality | one | [00:03:51]-[00:04:16]; [00:12:44] | - | - | Caught | catch (local) | r19 kit `beam`, `dust`; haze as a budget lever (HpAgqXgiBK8 row 9) |
| 8 | One built world makes many films | one | [00:10:24]-[00:10:50] | - | - | Lead, held replica | corroboration table | No measured reuse; he shows 2 films, one character. The held row tests one diorama across 6-8 eras |
| 9 | Progressive path tracing needs stillness to converge | one | [00:05:33]; [00:06:24]-[00:07:14] | - | - | Untriaged | no use | none |
| 10 | Interactive 3D landing pages | one | [00:11:12]-[00:14:40] | - | - | Untriaged | no decision open | none |
| R | Replica: F2-07 "The Chair" as one agent-built Blender diorama episode | - | - | - | - | Held, blockedOn four calls | render-bound | Below |

## The replica, held: `shift-replica-a3dw-f2-chair-blender-episode`

**Use.** gravitone F2 "Across the Centuries" has medium `storyboard` and no video medium. The
verdict decides whether F2 episodes become finished films, each one an agent-built Blender diorama
re-dressed era by era (the shell is reusable for F2-06), or stay storyboards.

**Content with a goal.** F2-07 "The Chair", 50-60 s at 1920x1080. Why watch: everyone dreads that
chair. It opens on blacksmith's pliers on the spot where the chair will stand, so the viewer knows
the destination and winces through the journey. Payoff: anaesthesia arrives and the patient's hand,
the only human element, unclenches on the armrest. Device (the episode's own spec): half pencil,
half paint. Each coming era is already drawn in pencil and turns to paint when it arrives. 6-8
eras, each with an on-screen label: documented (with a cited source) or inferred. The why-watch
case is the miner's, not the operator's.

**Method.** The seat is a Claude Code Fable 5.2 session. It gets the F2 card, the F2-07 beats and
spec and the look text, **writes its own build prompt first, then executes it** [00:09:34]. One
scene, a locked eye-level camera, the chair footprint fixed, one collection per era. A painterly
non-photoreal shader to the look card. Volumetric god rays through a window, and dust. Narration
goes first: the ElevenLabs line sets each era's duration.

**Render, held-frame on the CPU** (Cycles, 1920x1080, denoised):
- one paint still and one pencil still per era (Line Art). That is about 16 stills;
- a 4 s dust loop on transparency (about 96 frames, particles only);
- the payoff hand, 48 frames under a render border on the hand region, composited over the era
  still.

Era changes and the pencil-to-paint wipe are made at 24 fps from the stills by a compositor script
plus ffmpeg, and the narration and labels are muxed in last. Estimate: about 2 h of CPU, unmeasured
on a dressed scene; the pilot measures it. The probes give 6.8 s for a trivial bake and 14.5 s for a
trivial 1080p frame. **EEVEE variant**, only on the operator's word: the same stills at about 11 s
per 1024x1024 frame (bank figure), roughly 20 s at 1080p, so about 10 GPU min.

**Caps.** Agent session $45 API-priced at $8/$40 per MTok (cache hits $0.20), measured from its own
session log with the price page saved, the plan share recorded beside it. This is above both of
his film figures ($17, $23.31), inside the benchmark's $16-62. Agent wall clock 3 h. ElevenLabs at
most 3,000 characters including a 2-3 voice audition. Key name present in gravitone `.env.local`,
value not read.

**STOP.** At $45 or 3 h, report what exists. Run a pilot first (one era, both stills, one 2 s wipe).
Stop if the chair's camera-space bounding box drifts more than 5% between eras, if the look reads
photoreal or plastic against the card, if any face appears, if the pencil pass does not render
headless, or if the measured still time projects past 4 h of CPU. Narration over 60 s or a
"documented" label without a dated source: fix before the render. Never shorten the episode to
fit.

## Against the operator's routes

- r19's three.js kit stays dropped. This row has no browser, no kit and no SwiftShader. The plan's
  gpuProof route (glTF to three.js, headless capture) is r19's medium and is not banked.
- R12/R13 (Blender as a plate under a video model) stay closed 11-08. Here Blender renders the
  finished picture.
- Full rough videos start only on signal. This row waits for its four calls.
- Documentary rule 11-16: ElevenLabs narration is in. "Directions and cuts" against a locked
  camera is one of the calls.

## Proposals (not landed)

- gravitone `pipeline/gpu/hold.py`: a `blender` engine, so EEVEE renders can take the lease like
  ComfyUI does. Proposal only. Today the choices are `comfy` and `ollama`.
- gravitone F2 card: a `video` medium entry, only after a keep verdict.
- `agent-run-budgeting`: a dated per-piece cost band for agent-built 3D work, with three voices on
  scale, only after the replica measures one run of ours from a session log.

## Plan homes

Rows drew on `agent-run-budgeting` (allowance is windowed and shared), `model-and-effort-selection`
(cost in the units that bind), `visual-style-locking` / `medium-vocabulary-locking`
(stylisation), and `live-system-demo-film` (audio-first pacing only). `cost-metering` drew no row:
it owns price tables in code, and the source offers no metering design. `unattended-build-loop`
drew no row: the source reports no loop, timer or failure.
