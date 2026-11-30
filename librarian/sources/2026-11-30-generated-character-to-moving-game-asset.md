---
source: batch
kind: batch
url: "youtube:XF-ouvnWlx8, youtube:Wn12lq8QwlM"
urls:
  - https://www.youtube.com/watch?v=XF-ouvnWlx8
  - https://www.youtube.com/watch?v=Wn12lq8QwlM
title: "Generated character to moving game asset, /shift batch of 2 videos from 1 channel"
author: "1 channel: Stefan 3D AI (second-hand reviews with his own tests; about twenty prior notes, so a heavily mined voice). The mocap video is paid for by the video generator's host, not the free tool it reviews; the image-to-3D video is the reviewed vendor's own affiliate sponsorship, ranked on the creator's own arena"
words: 6060
extracted: 29
accepted: 0
declined: 0
leads: 2
already_covered: 11
untriaged: 5
currency: 5
dispatched: 0
applied: 0
shipped: 0
held: 0
run_id: generated-character-to-moving-game-asset
siblings: 2
fetches: 2
rescan_when: the operator reopens video-to-motion (R6, closed 2026-11-08) and the upstream mocap app ships a Windows-ARM64 or aarch64 path (lead L1); or the operator says what "looks terrible" meant for the parts-built hero R4 and reopens that line (lead S1); or a second channel reports post-solve contact correction or the effect of contact locking on depth checks (rows U1, U2); or 8 weeks elapse (2027-01-25)
---

# Generated character to moving game asset, mined under /shift, 2026-11-30

Plan `plan-20261130-132547`, cluster `generated-character-to-moving-game-asset`, board run
`generated-character-to-moving-game-asset`. The question: how does a generated character become an
animated game asset on our stack? Motion recovered from a generated video by a local mocap app,
against paid mocap; and a high-density image-to-3D character built from separate parts, against
the operator's local TRELLIS route. Two miners read the cached captions in full. Nothing on screen
was watched. No GPU, no install, no download, no login. Phase 7.7: gate=skipped.

- **X** = `youtube:XF-ouvnWlx8`, Stefan 3D AI, "Is This The End of Paid Mocap? Local tool is much
  better" (3,024 words, 15:35). He runs six or seven AI-generated clips through three solvers (a
  free local MIT app, a paid cloud service, and the free engine-tied one) and judges them by eye in
  the engine. The miner fetched the app's README.
- **W** = `youtube:Wn12lq8QwlM`, Stefan 3D AI, "New Best 3D AI Generator Is Finally Here - Tripo
  H3.5" (3,036 words, 15:57). Side-by-side generations across four hosted models, then a modular
  knight built from separately generated parts, retopologised, baked and rigged in 4-5 hours. One
  fetch of the vendor site returned 403. The linked Patreon comparison report was not fetched.

**Class and expected yield, stated first:** two second-hand reviews from one channel, one of them
vendor-sponsored. Expected: currency rows, catches, one lead, nothing to remake. That held: 0
accepted, 2 leads, 5 currency, 11 caught, 5 untriaged, 6 dropped.

**Voices.** One channel, so **the cluster has no convergence** and no row gains a voice from its
sibling. Neither video lifts an earlier row of this channel's, including the 2026-11-10 rows (B-M15
agent-driven bake, lead 2 on estimated property maps). The README is a primary for what the app
*is*, not a second voice on any quality claim: it states "No quantitative accuracy benchmarks".

**Admission.** The **+3 bar** governed the scored rows (U1, U2, U3, S8, S9). It comes from
`/intake` Phase 5 Step 3 (v2.21) and Step 4, read against `SCORECARD.md` on 2026-11-30: the last
nonzero fp is 2026-11-19, no later run records a re-derivation, so no step-down. The highest raw
score is U2 at +1. `auto=0/5/0`, **fp=0**. Currency rows and leads ran under the corroboration table.

## What landed

This note and its ledger lines. No corpus file changed, no backlog row, no code, no project touched.

## What the promotion read found

The lander re-read both reports whole, the operator-tasks record of the 2026-11-08 verdicts, the R4
replica's `result.json` (`changedAfterLooking`), the section "Knowing that a single view has run
out" in `motion-source-route-by-action-class`, the native-frames paragraph in
`contact-window-travels-with-the-clip`, and both cached transcripts at the anchors quoted below.

- **Confirmed (R6 closure).** The 2026-11-08 record says GVHMR "needs pycolmap, which has no ARM64
  build, and the box has no compiler. GVHMR is also research and non-profit only, which matters for
  PoF", and the answered list has "R6 video-to-motion route dropped".
- **Corrected (the plan's lead).** The plan's return condition, "an ARM64 install from weights
  already on disk", cannot be met. The README says "Requires 64-bit Windows, a compatible NVIDIA
  GPU/driver and OpenGL 4.3", lists GVHMR among its seven models, and puts the six full-body
  workflows at about 77.8 GB. Only the neutral SMPL-X body model is on disk. The plan's "SAM 3D body
  model" is a caption garble; the README names a SAM 3.1 checkpoint.
- **Corrected (the plan's catch).** The plan filed parts-then-assemble as a catch backed by the
  operator's "generate parts and assemble" preference. That preference was the 2026-10-20 **scene**
  route. For a **hero** this exact recipe was built on Lynx as replica R4 and dropped by the
  operator on 2026-11-08 ("looks terrible"). So row S1 is a lead that waits on the operator, not a
  catch to lean on.
- **Confirmed (R4's failures).** R4's log names placement (torso and helm about 10 cm behind the
  legs, from vertex-median centring), a `udf` remesh that shredded the torso (1141 non-manifold
  edges, fixed by `solid`), hard black triangles from custom normals, and skirt weights tearing
  between the thighs on the walk ("reduced, not gone"). None of them is a part's proportions, which
  is what W claims a more faithful generator fixes.

## Candidates

Rule column: "Phase 5, +3" for scored rows; "corroboration table" for currency and leads; "catch"
for rows the corpus already holds. G/R/C is the miners', re-read by the lander.

| # | Candidate | Anchor | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- |
| C1 | A free local MIT app wraps seven body and hand solvers behind one contact editor, retargets to Mixamo, VRM and PMX, exports FBX or BVH, and streams to Blender and UE Live Link; x64 Windows with NVIDIA, about 78 GB installed, gated body-model downloads, third-party licences per model | README; X [00:00:00]-[00:05:44] | Currency, ledger only | corroboration table | `generated-video-motion-extraction` names no tool, rightly. R6 is closed, so it routes nothing |
| C2 | On generated clips, by his eye: the free local app won 5 of 6, the free engine-tied solver "quite close", the paid cloud one an "absolute outsider" (floating, hands through the floor, foot slide) | X [00:07:47]-[00:13:05] | Currency, ledger only | corroboration table | `motion-source-route-by-action-class` routes per action class; his verdict is not per class, unblinded, one viewer, his own clips. If R6 reopens, the arm to beat is a free solver, not a paid one |
| L1 | Reopen video-to-motion only on an ARM64 route and a licence read | README; operator-tasks 2026-11-08 | **Lead** | corroboration table | Below. Reopening a closed route is the operator's call (E1-shaped) |
| K1 | Tell the solver the camera is static | X [00:04:14] | Caught | catch | `generated-video-motion-extraction` § Gate the clip ("a still camera"); `effect-free-motion-source` |
| K2 | Export to the engine mannequin, or retarget | X [00:06:20] | Caught | catch | `mesh-finishing-for-engine-readiness`, `rig-preset-and-bone-remap-binding`, `reference-skeleton-size-check` |
| K3 | Feet sinking into the floor may be the import offset, not the solve; he did not check | X [00:11:24]-[00:11:49] | Caught | catch | `montage-budget-and-root-motion-lint` and the 2026-11-08 floor and slip measures |
| K4 | Generate, solve with the preset known for the case, agent assembles in Blender, human reviews speed; the agent alone keying from a reference needed "a lot of iterations" | X [00:13:30]-[00:14:45] | Caught | catch | `motion-source-route-by-action-class` § Procedure. A negative for the 2026-11-10 keying-reference route, by its own author |
| U1 | Correct the motion after the solve against declared contacts and a declared ground model (flat, multi-level or a set height), never an assumed flat floor | X [00:04:14]-[00:04:39]; README | Untriaged, raw 2/2/2 = 0 | Phase 5, +3 | No home repairs contacts after the solve; the golden path's gates reject before it. The README states the feature, not its effect |
| U2 | A contact-locked solve erases the single-view-ran-out signal: the depth-drift check has to run on the uncorrected solve, or on contact frames the lock did not touch | X [00:10:32]; README; the technique's own text | Untriaged, raw 1/0/1 = +1 | Phase 5, +3 | Below. The strongest row here, and the proposed sentence |
| U3 | A clip generated in slow motion carries its retime factor, or any timing read from it is wrong | X [00:11:49], [00:14:20] | Untriaged, raw 1/2/1 = -1 | Phase 5, +3 | `contact-window-travels-with-the-clip` states windows in native frames at the native rate; it does not say a slow-motion clip's native rate is not real time. Prose only |
| S1 | Hero from parts: the claimed fix (proportions) does not touch R4's logged failures (placement, remesh graph, weights) | W [00:11:45]-[00:12:35]; R4 `result.json` | **Lead** | corroboration table | Below. `part-cut-planning` (a cut across a deforming span seams where the mesh bends: R4's skirt); `generator-normalization-band` |
| S2 | Flat parts (tunic, cape) generated low-poly directly, no bake | W [00:11:20] | Caught | catch | `high-to-low-bake-coverage` § When not to use |
| S3 | Choose the reduction route per part: hosted retopology for heads, decimation for small parts | W [00:12:35]-[00:13:25] | Caught | catch | `mesh-finishing-for-engine-readiness`; `unwrap-only-the-low-poly`; `pack-existing-vs-smart-unwrap` |
| S4 | The generator's bundled retopology bake is "not that good", so rebake | W [00:13:00] | Caught | catch | `high-to-low-bake-coverage`; `export-proven-by-read-back` |
| S5 | An agent drives the high-to-low bake per part | W [00:13:25]-[00:14:15] | Caught | catch | Same voice as 2026-11-10 B-M15, no lift; `headless-dcc-capability-limits` |
| S6 | Metallic and roughness from the colour map through an image-edit model | W [00:14:15]-[00:14:40] | Caught | catch | 2026-11-10 lead 2 and B-M2; `high-to-low-bake-coverage` ("Do not let an estimated channel enter a set that is labelled as baked"). Same channel, so lead 2's second-voice condition does not fire |
| S7 | Geometry outruns texture: take the geometric channels and author colour elsewhere | W [00:02:57]-[00:03:22], [00:07:34] | Caught | catch | `high-to-low-bake-coverage` § When not to use; `texture-pass-must-consume-the-bake` |
| S8 | An auto-rig adds spring-bone chains to free-hanging cloth, separate from the deforming skeleton | W [00:14:40]-[00:15:06] | Untriaged, raw 2/2/2 = 0 | Phase 5, +3 | No technique on secondary-motion chains; nearest `rig-preset-and-bone-remap-binding`. No live character-rig line; fold into S1's arm if it reopens |
| S9 | Faithful generators keep a deliberate asymmetry that older ones straighten | W [00:04:13], [00:05:53] | Untriaged, raw 1/2/2 = -1 | Phase 5, +3 | `canonical-pose-rule` makes our references symmetric, so the regularisation is harmless on them |
| S10 | Tripo H3.5, late November 2026: preview at a discount, up to 5M faces (from about 2M), 8K textures, ranked above Tripo 3.1, Hi3D v3 and Rodin on detail; Hi3D v3 sharper on straight hard-surface lines; textures still blur | W [00:00:00]-[00:01:15], [00:08:24]-[00:09:14] | Currency, recorded, not routed | corroboration table | 2026-11-06 tool-state row. The operator chose local TRELLIS (2026-10-20); PoF weapons stay on TRELLIS. Sponsored, own arena, no numbers; vendor site 403 |
| S11 | Detail and hard-edge sharpness trade between generators | W [00:08:24]-[00:09:14] | Caught | catch | `declare-the-producer-per-asset-class`; the operator's organic-through-TRELLIS, hard-surface-code-built pattern |
| S12 | About 20 min to assemble the parts, 4-5 h for the whole character "as a speed run" | W [00:12:10], [00:15:32] | Currency, ledger only | corroboration table | `regeneration-vs-repair-economics` holds no whole-character hours. One voice, self-report |
| S13 | The generated detail is accurate enough to bake | W [00:09:14]-[00:09:39] | Currency, folded into S10 | corroboration table | `generated-mesh-acceptance`: grade the dense source before spending a bake on it |

Dropped (6): the engine-tied solver's setup friction (a tool we do not run); the sponsor segment
on the video host; the untested face-tracking dismissal; 3D-printing praise; a three-to-six-month
automation forecast; the vendor's part-splitting canvas, "not yet that capable", which re-sights the
2026-11-06 part-segmentation lead (return condition "model on disk") and adds nothing.

## Lead L1: video-to-motion, only on an ARM64 route and a licence read

The app would replace R6's hand-built GVHMR install, and it carries R6's blocker inside it: GVHMR
is one of its seven solvers, it requires x64 Windows with NVIDIA, MAMMA and PromptHMR need native
builds with a compiler Lynx lacks, and each solver and body model keeps its own licence. It also
assumes a human body model, so per `motion-source-route-by-action-class` Q2 it would not serve
PoF's monsters even if installed; it narrows to the human-proportioned roster.

**Return when** (a) the upstream ships a Windows-ARM64 or aarch64 path, or one solver (FlowHMR or
ExMR alone) installs with no x64-only wheel and no native build (its `requirements-windows.txt` was
not read), **and** (b) each chosen solver's and body model's licence permits PoF's use, **and** (c)
the operator reopens R6. Until then no install and no night download of about 78 GB.

## Lead S1: the parts-built hero

W's main claim is that a more reference-faithful generator leaves "not that much problems in size
and proportions when you align parts together" (W [00:11:45]). R4 is the controlled comparison the
video lacks: the same recipe, our tools, and a sighted verdict. Its failures were placement, the
remesh graph, custom normals and skin weights across a deforming span. A more faithful generator
fixes none of them.

What W does differently, and R4 did not test, is **detail density before the bake**: W works dense
(up to 5M faces per part), assembles, then retopologises and bakes per part. R4 decimated to 12k per
part inside the graph and baked from a 768-resolution remesh. The 2026-11-08 verdict does not say
whether "looks terrible" meant the surface (which density could move) or the assembled figure and
its motion (which it could not).

**Return when** the operator answers that question and reopens the parts-built hero line. If the
answer is "the surface", the arm differs from R4 in one variable: TRELLIS.2 parts at the graph's
upsample resolution without the in-graph decimate, then R4's own Blender finish, held to R4's three
fixes (extent-centre placement, `solid` remesh, skirt weights to the pelvis), judged against R4's
turntable and walk. If the answer is "the figure", this video has nothing to offer. TRELLIS.2 is on
disk, so no download.

## Row U2: contact locking and the depth check

`motion-source-route-by-action-class` § "Knowing that a single view has run out" rules out
limb-length variance because "a solver that fits a body model holds limb lengths constant by
construction", and names **depth-axis motion of a contact that the image shows as fixed** as the
measurement. A solver that foot-locks planted contacts (X [00:10:32], "where feet are locked ... we
can control that"; the README's timeline contact editing) pins exactly that contact, so its depth
drift reads zero by construction: the same trap the section names for limb lengths. Safe sentence,
if anyone writes it: "run the depth-drift check on the solve before contact correction, or on
contact frames the correction did not touch, since the correction removes the evidence." It scores
1/0/1 = +1 (a boundary amendment that keeps the file's rule, one voice, reasoning from the file's
own text), below +3, and no fleet line runs a video solve while R6 is closed.

## Replication

Nothing remade, and no GPU row. A remake of X's clips would only test a solver we cannot run on a
route the operator closed. A remake of W's knight is R4 again, which the operator dropped. Neither
has a `render.use` the operator has not already answered.

## Against the operator's routes

- **Video-to-motion stays closed (2026-11-08).** Nothing here meets the conditions that closed it.
- **Weapons TRELLIS, monsters bake, props parametric: untouched.** The hosted generator is paid
  cloud, and the operator chose local TRELLIS.
- **The parts-built hero stays dropped** until the operator says otherwise (S1).

## Proposals (not landed)

- **Operator question (S1):** what did "looks terrible" on R4 refer to, the surface or the
  assembled figure and its motion? Only the first answer opens an arm.
- **Operator call (L1, E1-shaped):** reopening R6 on an ARM64 build of the mocap app, once (a) and
  (b) hold.
- **Corpus (U2):** the one-sentence boundary above for `motion-source-route-by-action-class`,
  waiting for a second voice or a live video-solve line.

## Plan homes

Rows drew on `generated-video-motion-extraction` (`motion-source-route-by-action-class`,
`contact-window-travels-with-the-clip`), `mesh-finishing-for-engine-readiness`,
`generated-mesh-acceptance`, `regeneration-vs-repair-economics` and the bake and part techniques
named above. `motion-quality-gating`, `animatable-character-design`, `generated-asset-world-scale`,
`image-to-3d-input-gating`, `generative-artifact-gating` and `asset-class-poly-budgeting` drew no row
beyond the catches: neither video states a gate, a scale fact or a budget the corpus lacks.
