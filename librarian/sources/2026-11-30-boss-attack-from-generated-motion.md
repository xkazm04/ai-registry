---
source: youtube:tEJ4LMjXIOA
kind: video
url: "youtube:tEJ4LMjXIOA"
urls:
  - https://www.youtube.com/watch?v=tEJ4LMjXIOA
title: "Unreal 5.9 + Fable 5.2 Is a Beast. Here's the Workflow I Use Now"
author: "Coding Crash Courses (first-party build account, unsponsored; no prompts, code or weights linked)"
words: 1048
extracted: 11
accepted: 0
declined: 0
leads: 2
already_covered: 4
untriaged: 3
currency: 2
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-boss-attack-from-generated-motion
siblings: 0
fetches: 1
rescan_when: held row shift-replica-boss-cleave-own-rig-vs-code gets its verdict (rows 1, 4, and the own-rig detector the golden path calls unreproduced); or the operator rules on R6's reach; or the operator launches a live UE 5.9 editor on Lynx (the held Unreal leg); or a PoF UE project returns to Lynx; or 8 weeks elapse (2027-01-25)
---

# Boss attack from generated motion, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `boss-attack-from-generated-motion`, board run
`shift-1130b-boss-attack-from-generated-motion`. The question: where should an agent-built action
game get its combat animation, given that the source's agent made attacks worse with every code
edit? One miner read the transcript (1,048 words, 7:06) and the description (1 fetch), and read the
UE 5.9 launcher install on disk as the vendor primary. The lander fetched nothing new. CPU only. No
ComfyUI call, no download, no editor launched. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a practitioner build walkthrough (first-party, n=1). The
engine tour yields currency at best; the three "never again" failures predict the findings.
Expected: one decision rule a single voice cannot land, a replica, catches and currency. That held:
0 accepted, 2 leads, 2 currency, 4 caught, 3 untriaged, 1 held replica.

**Voices.** Coding Crash Courses is the channel behind the 2026-10-24 note
(`2026-10-24-dark-souls-boss-ai`, the "DINO pipeline" this video points back to), so all of it is
**one voice**. Can It Code? (`kp4usPzW534`, landed 0bcda76ac as a lead,
`2026-11-30-video-reference-for-agent-animation`) is a **separate channel**, and it converges on
one root only: **words alone do not give an agent-written motion weight** (his [00:08:20] "For how
heavy it feels, yes"; this source's [00:03:27] "a hammer like a light sword"). On the remedy the two
voices chose **opposite defaults**:

| | Coding Crash Courses (this) | Can It Code? |
| --- | --- | --- |
| Who writes the poses | a body: a keypoint model trained on his own rig reads a two-view clip; the agent only retimes | the agent, in per-part code, with every clip frame as reference |
| Host | 3D skeletal boss, heavy two-handed attacks | 2D-like rider, locomotion and tricks |
| Outcome | code-edited attacks "got worse every time" | the reference arm gained weight in code |

**Discriminator, recorded not resolved:** whether the agent's job is to *author* poses or only to
*retime* poses a body supplied, and that may follow from the host (a skeletal 3D attack a solver can
read, against a cut-out a reference can steer). Each row tests its own side on its own replica; this
note credits neither with the other's evidence.

**Admission.** The **+3 bar** governs. `SCORECARD.md` re-read 2026-11-30: the last nonzero fp
belongs to 2026-11-19 runs (the 11-20 rows record fp=1 against them), no re-derivation is recorded,
and every 11-30 row reads fp=0, so the Phase 5 Step 4 step-down has not fired and the bar was not
lowered. Highest raw score +1 (row 1). `auto=0/2/0`, **fp=0** (the miner accepted nothing). Leads
and currency ran under the corroboration table.

## What landed

This note, its ledger lines and one held backlog row, `shift-replica-boss-cleave-own-rig-vs-code`.
No corpus file, no project code, nothing in ComfyUI, PoF or gravitone.

## What the promotion read found

- **The plan misread the source's method, and the miner was right.** The plan's "a vision agent
  reads the pose in every frame and keys the rig" is the sibling's method. This source's
  frame-by-frame route is "the dino pipeline from my last boss video" [00:04:05]; the 10-24 note
  records it as a keypoint model trained on renders of his own rig, two synchronized views,
  triangulated. The golden path `generated-video-motion-extraction` says of that detector: "That
  remedy comes from one practitioner's account and has not been reproduced here"
  (`own-rig-synthetic-keypoint-training`: "no detector was trained, and no clip was extracted with
  one"). So the replica's arm A is the corpus's own open gap.
- **A banked lead returns.** The 10-24 note left "DINOv2-backbone keypoint head. Return when the
  operator chooses a route for row 2"; the operator opened that route on 2026-10-25. The head was
  never built. `reconsider?` yes: the replica builds it, on **DINOv3-L** (`ComfyUI/models/clip_vision/
  dino_v3_L_naf_fp32.safetensors`, 1,215,214,176 B; config `comfy/image_encoders/dino3_large.json`:
  hidden 1024, 24 layers, patch 16) because no DINOv2 weights are on disk.
- **R6 confirmed in memory.** `replica-verdicts-1108.md`: "Closed: R6 (video-to-motion; the ARM64
  route is dropped)". R6 stopped at the install of Motion2MixamoRig, GVHMR and pycolmap at 0 GPU
  min. Arm A uses none of them (no SMPL, no solver, no install; `smplx/SMPLX_NEUTRAL.npz` beside
  Y Bot is not used). It is still video-to-motion, and the close is worded broadly, so the row is
  blocked on the operator's word that it sits outside R6.
- **Every named file exists.** `<home>/ai/tools/smplx/Y_Bot.fbx` (9,045,904 B, Mixamo);
  `ComfyUI/input/pof3dc_warrior_B.png` and `pof3dr4_mace.png`; TRELLIS.2 int8 (5,253,048,192 B) and
  LTX-2.5 22B distilled int8 (21,504,034,224 B) with the gemma4 LTX encoder and both LTX VAEs;
  `<home>/ai/tools/blender-5.2.2-windows-arm64`; PoF `scripts/visual-gen/pof_mesh_seethrough.py`;
  gravitone-gcloud `pipeline/gpu/hold.py`. No rigged PoF warrior survives on disk (searched
  ComfyUI output and the pof tree).
- **PoF's numbers hold** (pof `ccbe02aea`, 2026-11-06, not changed). `bestiary.ts:394`: Overhead
  Cleave telegraphMs 900, activeMs 200, recoveryMs 700, counter "roll THROUGH the swing
  (i-frames)". `tier1.ts:18`: `n/a` is "a one-shot clip, which is not gradable on loop closure",
  and none of the un-measured states "may render as a pass". `score.ts`: passAt 70 ("acceptable
  for ship"), the worst dimension caps the asset. `prompt.ts:3` asserts that "a stiff,
  code-authored motion scores low", a premise, not a measurement. `animation-capture-pipeline.md`:
  the 2026-06-23 Veo to MetaHuman Markerless chain scored **42/100** on a 4090, which is the bar
  the local route is set beside.
- **The 10-24 measurement anchors the clip.** LTX-2.5 two-panel 1280x704 from warrior A's rig:
  seed 4100 r 0.982 at lag 0 and a strike of frames 13-15 (about 125 ms at 24 fps), seed 4101
  drifted 4 frames; the tip reconstructed to 1.792 m against 1.80 m. The measured window fits
  inside the bestiary's 200 ms active window, so row 4's retime has room.
- **The UE 5.9 install is the source's tool set.** `<ProgramFiles>/Epic Games/UE_5.9`,
  `Build.version` 5.9.0, CL 60351404, `++UE5+Release-5.9`. `ModelContextProtocol.uplugin`:
  "Unreal MCP", "Anthropic MCP (Model Context Protocol) server implementation for Unreal Engine.",
  EnabledByDefault true. 50 folders under `Experimental/Toolsets`. `AIAssistantToolAccessPreference.h`
  carries the five levels. `AnimationAssistantToolset` skills `sequencer_control_rig.py:403`:
  "setters raise when bSetKey=true without focus", so the timing pass needs a live editor with the
  sequence open, not a commandlet. The shift never launches one.
- **One more boundary, not scored.** `realtime-combat-semantics` gives 0.1-0.5 s as the recovery
  band ("over half a second the character feels unresponsive"). The bestiary's 700 ms (and Ground
  Slam's 1.1 s, "biggest punish window") are enemy recoveries, where length is the punish window.
  The band reads as an actor-responsiveness rule and does not say whose recovery it means.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Source attack motion from a body; confine the agent to timing and blending | one, plus Can It Code? on the negative root only | [00:03:27], [00:04:18] | 3/2/2 | +1 | **Lead**, tested by the replica | +3, V2 | `motion-source-route-by-action-class` lists "or author the motion" as a fallback and never weighs agent code authoring against a body source. Convergence counted for the shared root; Can It Code? contradicts the remedy (its agent authored poses and gained weight), so the discriminator above stands |
| 2 | "Frame by frame" is the own-rig keypoint model, not an LLM reading frames | one | [00:04:05]; description "DINO (frame-by-frame pose reading)" | - | - | Caught | catch | `own-rig-synthetic-keypoint-training`, `two-view-reference-composition`, `panel-sync-gate`. Corrects the plan; drives arm A |
| 3 | A video-to-FBX service as the second route | one | [00:04:13] | - | - | Untriaged | thin | Cloud signup, no local use. The local cousin in the 5.9 install is `MetaHumanAnimatorToolset`, PoF's markerless route, measured on a 4090 only |
| 4 | The agent's pass on body motion is a retime into the attack budget, keeping the measured contact | one | [00:04:20] | 2/2/1 | 0 | **Lead**, measured in the replica | +3, V2 | `exaggerate-at-the-contact-frames`: "this technique changes poses, not timing". `contact-window-travels-with-the-clip`: a narrowed window is "a deliberate authored choice". Nothing covers compressing captured startup into a telegraph budget |
| 5 | Environment from a scanned library, never placed piece by piece by the agent | one | [00:02:22] | 0/2/1 | -2 | Caught | +3 | `machine-builder-kit` ("let them author only rules and wiring against assets someone else made"); `acquired-is-not-generated` for the verdict on bought assets |
| 6 | Effects from existing packs, tuned | one | [00:03:01] | 0/2/1 | -2 | Caught | +3 | Same line; thirdjam `tools/mcp/ANIMATION.md` §7, Niagara from an engine template through MCP |
| 7 | UE 5.9 ships a first-party agent surface: Unreal MCP on by default, 50 toolset plugins, an in-editor assistant with five access levels (Ask, Read, Edit, Auto, Full), a Fab tool set | vendor | [00:00:51]-[00:01:43]; vendor files above | n/a | - | **Currency**, ledger only | corroboration table (vendor file as source) | No published claim moved: the corpus names no UE agent surface (`process--headless-dcc-capability-limits` describes PoF on 5.8 headless and stays true), so no `verified_on` moves and no `/deepen`. PoF `docs/ue58-mcp-phase2-tool-map.md` counts 5.8; thirdjam counted 106 toolsets, 1,871 tools on a 4090 box |
| 8 | Fab "installs free assets by itself" needs a person: a signed-in account, the listing in the library, and an EULA that "cannot be accepted from here" | vendor | `Fab/Source/FabToolset/Private/FabToolset.h`, the doc comment above `InstallFabListing` | n/a | - | **Currency** (corrects the source), ledger only | corroboration table (vendor file as source) | No corpus home claims otherwise. Bites if a PoF agent ever shops Fab: the EULA step is the operator's |
| 9 | In-scene screenshot, review, update loop | one | [00:01:12] | 0/2/1 | -2 | Caught | +3 | `capture-contract`; `no-gate-self-certifies` (the maker grading its own capture) |
| 10 | Research reference games before coding combat; run overnight | one | [00:02:05] | - | - | Untriaged | thin | `active-defense-two-axis-split`; `unattended-build-loop` |
| 11 | The agent-built boss came out under-tuned | one | [00:05:39] | - | - | Untriaged | thin | Build-log evidence; `combat-pacing-and-dramatic-arc` has no first-fight tuning datum to date |
| R | Replica: Overhead Cleave from our own rig (source method) against the agent writing it from words | - | - | - | - | **Held**, blockedOn | render-bound | Below |

## The replica, held: `shift-replica-boss-cleave-own-rig-vs-code`

The tank boss's **Overhead Cleave** (PoF `bestiary.ts:394`, 900/200/700 ms) thrown three times in a
25 s beat, the hero rolling through the second, rendered in Blender EEVEE at PoF's high
three-quarter game camera and a 35 mm close shot, two arms side by side. Step 0 (shared): boss mesh
from `pof3dc_warrior_B.png` and the mace from `pof3dr4_mace.png` on TRELLIS.2 int8, fit to
`Y_Bot.fbx`, see-through gate, Y Bot as proxy body on a gate failure.

- **Arm A, the source's method on our stack.** A two-panel LTX-2.5 clip (front and side
  orthographic first frame at 1280x704, 121 frames at 24 fps, up to 4 seeds) through the sync gate
  (r at lag 0 >= 0.95, best lag 0, re-roll, never shift); a keypoint head on frozen DINOv3-L patch
  features trained on 3,000 random poses of our rig per camera (6,000 EEVEE renders, 448 px, blur,
  JPEG and noise); triangulation, twist from off-axis points clamped to limits; bake on the rig;
  then a retime-only Fable 5.2 pass: no pose changes, telegraph 900 ms, the measured contact inside
  the 200 ms active window, recovery 700 ms, every remap reported.
- **Arm B, the source's failed first approach.** Fable 5.2 writes every key from words on the same
  rig (27/6/21 frames at 30 fps), then two edit rounds against the judge's `topFix`, scored after
  each round, to test "every time it got worse".
- **Grading.** A blind fresh Claude judge given `buildCritiquePrompt`'s exact text and PoF's
  filmstrip sampling, arms anonymised, both orders, at both cameras; Tier-1 recorded `n/a` for a
  one-shot; then the operator, sighted. **Ship = the worst of PoF's six dimensions >= 70 at both
  cameras.** Read beside: sync r and lag per seed, detector PCK@5px on held-out renders and median
  row residual on the real clip, mace-tip length against the rig, measured contact window against
  200 ms, planted front-foot drift in cm, arm B's scores per round.
- **Cost.** About 100-110 GPU min including detector training (the plan's 30 covered the clip
  only); arm B and both agent passes 2-3 h on CPU and subscription.
- **Unreal leg, held separately** on the operator's call to launch a live UE 5.9 editor on Lynx
  (the shift never runs UBT or an editor): a content-only 5.9 project, arm A's FBX retargeted to
  `SK_Mannequin` (thirdjam `ANIMATION.md` §4, 4.1 s in Python), the same retime through MCP
  (`bake_to_control_rig_from_reference`, `set_key_time`, `export_anim_sequence`), captured in the
  editor. It is the same step in the engine the source used, and nothing in the main row waits on it.
- **Blocked on** the operator's word that arm A sits outside R6's close. **Verdict:** sighted,
  after the batch: keep developing, close or drop; which swing has weight, and does either ship.

The Water-mage sibling offers itself as arm C on this clip. It is the sibling's evidence, graded on
its row; nothing in this row depends on it, and this row's verdict stands without it.

## Against the operator's routes

- Operator direction: this video stands alone and produces its own evidence of its technique at
  production quality; the ship line is PoF's own ruler at both cameras.
- LTX for the clip because the sync gate was measured only on LTX; the clip is never watched, so
  the H3 preference for watched shots does not bind. No Flux, no download.
- Tests need content with a goal: the beat is PoF's real bestiary attack, judged as game footage.
- Never marked proven; full runs start only on the operator's word.

## Proposals (not landed)

- `own-rig-synthetic-keypoint-training` and the golden path's "has not been reproduced here": move
  to measured only after arm A returns PCK and the real-clip residual.
- `motion-source-route-by-action-class`: weigh agent code authoring against a body source (row 1)
  only after the verdict, with the discriminator above.
- `contact-window-travels-with-the-clip` or `exaggerate-at-the-contact-frames`: a boundary on
  retiming captured startup into a telegraph budget (row 4), only with the replica's numbers.
- `realtime-combat-semantics` "Reaction budgets": say whether the 0.1-0.5 s recovery band means the
  actor's own recovery or also an enemy's punish window.
- PoF `animation-capture-pipeline.md` step ① and ③: a local two-view own-rig route beside Veo and
  Markerless, only after a ship verdict. No PoF or gravitone code changes.

## Plan homes

Rows drew on `generated-video-motion-extraction`, `motion-quality-gating`, `realtime-combat-semantics`,
`generative-artifact-gating` and `unattended-build-loop`, plus `machine-builder-kit` outside the
list. `combat-pacing-and-dramatic-arc` drew only untriaged row 11: the source gives no measured
fight.
