---
source: youtube:5tRsANuXihk
kind: video
url: "youtube:5tRsANuXihk"
urls:
  - https://www.youtube.com/watch?v=5tRsANuXihk
  - https://www.patreon.com/Stefan3DAI/posts/gpt-6-2-astra-is-175693906
title: "New GPT-6.2 Astra vs Fable 5.2 vs Gemini 4: Which AI Wins?"
author: "Stefan 3D AI (model-ranking comparison review, Higgsfield-sponsored; a heavily mined voice, 20+ prior notes; free Patreon post and a public archive carry all ten prompts and per-agent reports)"
words: 2608
extracted: 7
accepted: 0
declined: 0
leads: 1
already_covered: 3
untriaged: 1
currency: 2
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-frontier-models-on-our-asset-task
siblings: 0
fetches: 0
rescan_when: the operator answers held row shift-replica-fmat-sorcerer-chest-engines (two or three engines, TRELLIS slot) and its blind pick lands; or a second channel publishes a same-brief rig-and-animate comparison with prompts and per-agent logs; or Codex, Claude Code or Antigravity changes the served model behind max effort; or Antigravity serves Gemini 4 Carbon on this seat; or 8 weeks elapse (2027-01-25)
---

# Frontier models on our asset task, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `frontier-models-on-our-asset-task`, board run
`shift-1130b-frontier-models-on-our-asset-task`. The question: which frontier engine should run
PoF's rig-and-animate agent when the job is rigging a generated hero and animating an interaction?
One miner read the full transcript (2,608 words, 14:33), the free Patreon post through its public
JSON, and 24 small entries of the creator's 2.61 GB archive by range request (the archive itself was
not downloaded). Nothing on screen was watched. No GPU, no ComfyUI call, no download. Phase 7.7:
gate=skipped.

**Class and expected yield, stated first:** a second-hand model-ranking review with dated comparative
facts, which age before they land. The creator's archive is the vendor material and the richest part:
the exact prompts, per-agent technical reports and self-measured contact reports. Expected: currency
rows and one lead, unless our own run says otherwise. That held: 0 accepted, 2 currency recorded, 1
lead, 3 caught, 1 untriaged block, 1 replica held.

**Voices.** One channel. No convergence. His 11-10 Opus 5.5 video is the same voice and does not count.

**Admission.** The **+3 bar** governs. `SCORECARD.md` re-read 2026-11-30: the last nonzero fp is
2026-11-19 (`auto=0/2/1 fp=1`), and no re-derivation or step-down is recorded, so Phase 5 Step 4 keeps
the raised threshold; it was not lowered. The highest scored upper-layer row is the lead at raw -1
(2/2/1). Currency and the lead ran under the corroboration table. `auto=0/0/0`, **fp=0**: the miner
accepted nothing. **Escalation:** none landed. The replica would change PoF's hero route only after a
verdict.

## What landed

This note, its ledger lines, and one held backlog row, `shift-replica-fmat-sorcerer-chest-engines`.
No corpus file, no project code, nothing in ComfyUI.

## What the promotion read found

- **Archive figures re-read.** The T05 compare page in the miner's scratch reads Astra (Codex, max)
  "2 h 04 min ... 21.0M ... 120k ... $16.49", Carbon (Antigravity, High) "2 h 00 min ... 34.5M ... 317k
  ... $13.42", Fable 5.2 (Claude Code, max) "1 h 44 min ... 57.5M ... 535k ... $44.01". API prices are
  the creator's counterfactuals. All three are subscription seats.
- **Correction to the miner on row 1.** Fable's report does say the marker distance "is 0 by
  construction whenever the IK reaches" and that GET OUT "is the entry run backwards". But it adds
  "The independent figure is the skin-to-handle gap" and reports it: 0.08 mm to 3.08 mm over 103 + 103
  swinging frames. So the lesson is not only that self-placed markers read zero. A contact bar measured
  honestly still passed work the eye called ridiculous ("What is happening with your legs"
  [00:10:12]): contact, penetration and drift say nothing about gait or pose. That is
  `agent-benchmark-design`'s "The bar is necessary, not sufficient", and it sets the replica's grading
  order: the checker qualifies a delivery, and the operator's blind pick is the result.
- **The hero is r2c_sorcerer_C, not pof3dc_sorcerer_A (the plan's).** `<home>/ai/ComfyUI/ComfyUI/input/r2c_sorcerer_C.png`
  is present (sha256 0644f1ca…, viewed: front A-pose, faceless hood, long robe, boots, plain grey).
  Memory, PoF routes 10-21: "Only the chunky hooded sorcerer (C) was game-ready", heroes "budget
  generation (TRELLIS in-ComfyUI 38k → rig) was chosen", and the follow-up "Run two techniques in
  parallel for heroes ... Do not pick one yet." The hero route is still open.
- **TRELLIS.2 is runnable, the graph is not saved.** On disk: `comfy_extras/nodes_trellis2.py`
  (Trellis2Conditioning, ShapeStage, UpsampleStage, TextureStage, the VAE decoders),
  `nodes_mesh_postprocess.py` (DecimateMesh, BakeTextureFromVoxel), `nodes_save_3d.py` SaveGLB,
  `nodes_bg_removal.py`; weights `trellis_2_int8_convrot`, `trellis_2_shape_vae_bf16`,
  `trellis_2_texture_vae_bf16`, `dino_v3_L_naf_fp32` (the conditioning's vision encoder) and
  `birefnet`. `<home>/ai/lynx-bench` holds no `media` or `pof3d` folder, and no TRELLIS workflow is in
  ComfyUI's saved workflows, so the graph is rebuilt in prep. TRELLIS is GPU work on the queue (bank:
  170-229 s an asset); the plan's `device: cpu` holds only for the agent runs and Cycles renders.
- **PoF's mesh critic cannot run as is.** `pof_mesh_critique.py` and `pof_anim_filmstrip.py` are
  present (pof ccbe02aea). The critic emits trimesh markers and no pass/fail, and **no interpreter on
  Lynx imports trimesh** (ComfyUI embedded, hfenv and track-mirror-venv checked; it asks for the
  TripoSR venv, which is gone). The replica's checker ports its signals to Blender's bmesh and BVHTree
  and takes its thresholds from ASSET-PIPELINE (1.8 m ±10%, components, floaters, budget).
- **PoF's Tier-1 animation critic does not grade this clip.** `src/lib/anim-critique/tier1.ts`:
  "integrity — numeric loop closure, root-relative millimetres", read from a core-27 `.npz`; "a one-shot
  attack returns `n/a`, not `pass`"; and `motion-gate/index.ts` says foot-contact checks "slot in here"
  later. No Blender-to-npz exporter exists. So OPEN is `n/a`, and the checker's WALK first/last gap
  stands beside Tier-1, never as its pass. Tier-2 needs a vision seat, and none is up.
- **Engines re-probed.** codex-cli 0.172.0 "Logged in using ChatGPT", `sandbox = "elevated"`; Claude Code
  2.1.332; `agy` is now **1.5.20** (miner: 1.4.12) and lists `gemini-4-hydrogen` low, medium, high and
  xhigh, no Carbon; grok 1.0.92 unauthenticated. No Blender MCP addon is installed (PoF's `blender-mcp`
  is a socket client), so every engine drives `blender.exe -b -P`, where the source used MCP.
- **No consumer for a seated interaction; an ARPG interact instead.** No `.uproject` under `kiro/pof`
  (only the PoFToolset plugin), so UE import stays out of scope. The miner's walk-to-a-chest, lid
  follows the hand, keeps the source's door-follows-hand contact test and uses the operator's chosen
  prop route ("Props: parametric chosen. The chest and brazier were game-ready").

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | An honest contact bar passes every engine, and the eye rejects all three | one | T05 contact reports; [00:10:12]-[00:10:40] | 1/0/1 | - | Caught | catch | `agent-benchmark-design` ("necessary, not sufficient"), `self-reported-gate-inputs`. Corrected above: Fable measured skin too. Shapes R1 grading |
| 2 | Agent-rendered films confound a blind grade | one | [00:04:15] | 1/0/1 | - | Caught | catch | `comparable-cell-construction` ("Pin everything but the variable"). R1 renders every delivery with one frozen scene |
| 3 | Fresh-run protocol: frozen hashes, input allowlist, usage from session logs | one | T05 prompt § FRESH RUN | 0/0/1 | - | Caught | catch | `comparable-cell-construction`. Adopted in R1 |
| 4 | Frontier ranking on Blender tasks, 11-18: Fable best at animation and car entry at 2.7-3.3x the API price; Astra strong and cheapest at max; Carbon cheapest and laziest | one | [00:00:55]-[00:01:56]; [00:10:40]; [00:11:10] | - | - | Recorded, not landed | currency (corroboration table) | Dated 2026-11-18, eye-judged. No corpus claim ranks these models on Blender work, so no clock to reset. `process--cheapest-sufficient-tier` measures our own tasks on gpt-6-astra, a different model and task class |
| 5 | Gemini 4 seat through Antigravity runs headless | one | Patreon text; `agy models` | - | - | Recorded, not landed; `/deepen` proposed | currency, claim moved | `antigravity-cli--subscription-auth-selection` (verified 2026-10-02 on 1.2.15) lists "Gemini 3.8 / 3.7 / 3.6 Flash ... Gemini 3.1 Pro". Today, on 1.5.20: Gemini 4 Hydrogen low-xhigh and 3.8 Flash. The list moved, so a `verified_on` move would be wrong; the `-p` path was not re-run. Hydrogen, not Carbon |
| 6 | Agents stop short of an offered budget | one | [00:06:04]-[00:07:26] | 2/2/1 | -1 | Lead | +3 | Nothing in the map rules on under-spend. R1's brief states deliverables, not a budget |
| U | The other eight tests (avatar, Kirin, truck-robot, sculpt, two scenes, two games) | one | archive | - | - | Untriaged | none | Rankings only, no use open |
| R1 | Replica: one hero, one brief, two or three engines | - | T05/T02 prompts | - | - | Held | render-bound | Below |

## The replica, held: `shift-replica-fmat-sorcerer-chest-engines`

**Use.** PoF's hero route, open since 10-21, and which engine runs PoF's rig-and-animate agent. PoF
records "zero real rigs across 94 entities" (`docs/research/impact-map.md`). An agent-built Blender rig is
the local, credit-free option. Standalone: this row produces its own evidence and borrows no other row's.

**Route.** `r2c_sorcerer_C.png` → TRELLIS.2 graph rebuilt from the on-disk nodes (BiRefNet, DINOv3,
int8 model, decimate to about 38k before the voxel bake, SaveGLB), up to 3 seeds → Blender import with
merge_vertices, 1.80 m → mesh gate. A parametric chest with a hinged lid and a handle. `hero_task.blend`
with a README text block, in the source's T05 form.

**Frozen checker, written and hashed before any run.** It measures from geometry and never reads an
agent's markers: hero unchanged, UE5 bone names, normalized weights, WALK loop gap ≤1 mm, sole drift
≤10 mm per planted span (planted spans detected by us), OPEN hand-skin to handle ≤20 mm while the lid
moves, chest and ground penetration ≤2 mm, a robe tear proxy (no edge over 2x rest length), and FBX
reimport. **Must-fail controls run first:** a rest pose with no action, a sliding walk, a lid opening
with the hand 10 cm off, a hand through the lid, a rescaled hero. A synthetic capsule reference must
pass.

**Brief.** Byte-identical for every engine: rig to the UE5 mannequin chains with IK, WALK (32-frame
loop) and OPEN (walk to the chest, take the lid handle with the left hand, lid follows the hand, step
back, ≤8 s). Full text in the row. No questions answered, effort max (Hydrogen at High, the source's
tier for Gemini), fresh folder, input hashes at launch, usage from each session log.

**Arms, sequential, 3 h wall each.** (a) Claude Code, Fable 5.2. (b) Codex, served model recorded. (c)
optional: `agy` Gemini 4 Hydrogen, labelled not the source's Carbon.

**Grading.** Bar first: a failure is named, never ranked. Every delivery rendered by one frozen scene
(three-quarter 1280x720, a 640x480 game-distance view, a turntable, Cycles CPU). Files shuffled with a
sealed key. One page: game distance side by side first, then the rest. Per arm keep developing / close /
drop, and one pick of the hero to keep developing, or none. Tier-1 loop closure `n/a`; Tier-2
not-run unless a vision seat is up.

**Cost.** About 15 GPU min (TRELLIS only). Agent hours 6 (9 with the third arm). Prep about 90 min,
renders roughly 35 min of CPU per delivery (unmeasured), grading 30 min. **Blocked on:** the operator's
ok for the max-effort runs and their spend ("two" or "three"); a GPU slot for TRELLIS; no vision model
(not blocking the pick). **STOPs:** no TRELLIS seed passes the mesh gate; an engine's sandbox cannot
launch Blender (a setup lead; the others still run); a checker control misbehaves; a foreign GPU job at
the TRELLIS step.

**Kept apart from the neighbours.** `shift-replica-mage-water-reference-animation` animates a 2D cut-out
Water mage with one engine and varies the reference (words against video). The boss-attack cluster takes
motion from a generated video. This row fixes the brief and varies only the engine, on a 3D TRELLIS
mesh.

## Proposals (not landed)

- `/deepen` on `agent-cli-transport` / `antigravity-cli--subscription-auth-selection`: the model list
  moved (Gemini 4 Hydrogen, 3.7/3.6 Flash and 3.1 Pro no longer listed, agy 1.5.20); re-run the `-p` path
  before moving `verified_on`.
- pof: a Blender-action-to-core-27 `.npz` exporter, so Tier-1 can grade agent-built clips; and the
  foot-contact check `motion-gate/index.ts` already names. Seams only.
- pof `pof_mesh_critique.py`: a pass/fail verdict line beside its markers, and a named interpreter that
  exists (the TripoSR venv is gone).
- `model-and-effort-selection`: a dated engine pick for rig-and-animate work, only after R1's verdict.

## Plan homes

Rows drew on `agent-benchmark-design`, `motion-quality-gating` (integrity and craft reported apart),
`generated-mesh-acceptance` (the mesh gate), `comparable-cell-construction` and
`model-and-effort-selection`. `generative-provider-auditing`, `generated-output-grading` and
`mesh-finishing-for-engine-readiness` drew no row: the source audits no provider and grades by eye, and
UE import is out of scope.
