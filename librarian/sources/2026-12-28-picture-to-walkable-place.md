---
source: "youtube:SIwSZn8RBgs"
kind: first-party practitioner walkthrough with an open repository (one maker, sponsored)
url: https://www.youtube.com/watch?v=SIwSZn8RBgs
title: "How to Make 3D Environments with AI for Unreal and Blender"
author: "Unreal Sensei"
extracted: 13
accepted: 1
declined: 0
leads: 2
already_covered: 3
untriaged: 6
currency: 1
held: 0
measuring: 0
dispatched: 0
applied: 0
shipped: 0
fetches: 3 (lander: thesis page and PDF, fSpy page, repository clone), 3 pages and 2 clones (miner)
run_id: shift-1228-image-to-walkable-environment
siblings: 3
rescan_when: "the operator gives a verdict on shift-replica-1228-picture-to-place; or github.com/UnrealSensei/sensei-environment-workflow records a run without the sponsor's tools, a segmenter wired into the pipeline, or collision in its importer; or 8 weeks elapse (2027-02-22)"
---

# One picture to a lit film and an engine level, mined under /shift, 2026-12-28

Plan `plan-20261228-001813`, cluster `image-to-walkable-environment`: one video, one channel, so **one voice**.
The method is text in [sensei-environment-workflow](https://github.com/UnrealSensei/sensei-environment-workflow)
at `612009b5` (MIT). The sponsor's kit, `mxr-software/marso-skills` at `d52dd781`, sits underneath it, so agreement
between the two is not independent. The question was which review stops and repair loops earn their cost.

Expected yield: high for the person building a scene, small for the registry. One technique was accepted.

## Triage

Rule: `/intake` Phase 5, accept when GAIN - RISK >= 3 and GAIN >= COST. Leads and currency run under the
corroboration table. Line numbers are in `sensei/` at `612009b5`; the lander opened every one named here.

| # | Row | Home | Voices | G/R/C | Decision |
| --- | --- | --- | --- | --- | --- |
| 1 | Recover the camera, then place by rays | game-production/concept-scene-parity | the maker; Criminisi 1999 | 3/0/2 | **accepted** |
| 2 | A scene matched from one camera is not yet walkable | undecided: procedural-level-planning or wiring-contract-doctrine | the maker's code | 2/0/2 | untriaged, banked |
| 3 | Half-hidden object: redraw it whole, then correct one axis | game-production/image-to-3d-input-gating | the maker | 3/4/1 | untriaged, **proposal** below |
| 4 | Spun and jointed small props: model them even up close | game-production/generative-artifact-gating | the maker | 3/4/1 | untriaged, **proposal** below |
| 5 | An object mask flags, a written line per object decides | game-production/concept-scene-parity | the maker | 2/0/2 | untriaged, banked |
| 6 | Pilot one object per risk this scene has | game-production/unattended-build-loop | the maker | 2/0/2 | untriaged, banked |
| 7 | Neutral objects are the light meter | game-production/concept-scene-parity (isolate-the-light-before-the-surface) | the maker | 1/0/1 | untriaged |
| 8 | Stop on a plateau, never undo silently | refine-or-pivot-with-every-round-kept | - | - | already covered |
| 9 | A check that checked nothing fails | law L12 | - | - | already covered |
| 10 | Back faces and unit scale at the engine edge | unit-convention-at-the-engine-edge and its neighbours | - | - | already covered (miner's mapping) |
| 11 | Unreal 5.8 import and Nanite settings | none | the maker | table rule | lead |
| 12 | The sponsor's kit has a mixed licence | none | licence files (miner) | table rule | currency |
| 13 | The sponsor's material model is "guaranteed to be correct" | none | sponsor claim | table rule | lead |

## 1. The accept, and whether its convergence is real

The row scores +3 only with the convergence point, so both outside sources were opened.

- **Criminisi's thesis counts.** The abstract alone would not have settled it: it says the camera parameters are never
  needed, which reads like a different method. The chapters settle it. From one picture, reference
  heights and known facts about the ground plane give the heights and floor positions of what stands on it: on a
  photograph with two heights and two measured sides (5.6.3), on a painting with one height and a square floor
  pattern (5.6.4). It is a 1999 derivation with measured errors, and it owes nothing to the maker.
- **The fSpy documentation does not count.** It covers finding the camera from vanishing points. It says nothing about
  sizes or placement, so it supports one step and does not reach the rule.

One independent source is enough for the point: 2 for a new technique outside the top 15, plus 1, risk 0. Projecting
before moving anything, and the grey boxes, rest on the maker alone.

**Prior art.** `concept-scene-parity` scores from "the concept's own camera", fixes the pose and logs it read back. It
never says how the pose is found. No other subject does either, by search. `generated-asset-world-scale` says a picture
carries no ruler; that stays true, because the anchor comes from outside. Every existing sentence survives, so this is
an append.

**Not render-bound.** It tells no generator anything, and its error is read in pixels and metres, not by a viewer.

**What the read changed in the miner's draft:**

- "One size fixes everything" is false for a room seen square-on. The picture then does not hold the focal length, and
  depth is free up to one stretch. The thesis shows the same ambiguity on a fresco (7.3.1). The maker's own fit used two
  desk sizes, height and depth. The technique asks for the second fact.
- That error is invisible to the draft's own check. A lander computation with a known scene: focal guessed at 950 and
  1900 pixels against a true 1350 gave depths wrong by 30 and 41 percent, with heights and sideways positions exact and
  the front projection unchanged. One known depth brought the median depth error to 0.4 percent at 2 pixels of noise. The
  technique therefore adds a look from the side.
- "Do not average several anchors" holds for drawn pictures only. In a photograph more references lower the error
  (3.94, 3.47, 3.27 cm in the thesis, 5.4.4).
- A hidden contact point stops the method (5.7). The draft did not say so.
- fSpy warns that pictures with altered perspective control do not work well. The maker's shifted-lens case is one.

**Phase 7.5: unapplied.** No managed project places objects from a picture today. `pof` had an image-to-blockout route,
and it was removed in `7a2a580bc`. The computation above checks the geometry and is not an A/B. Return: the next Poof or
bp place built from a picture, where the count is how many boxes land within 10 pixels first time, and how far one
known depth is off when it is left out.

## Proposals: two standing rules this source disagrees with

Neither rule was changed. A scope rewrite is the operator's.

### Row 3. A half-hidden object

- **The registry** (`scene-partition-is-the-gated-unit`): "a region occluded past the threshold is refused or demoted to
  backdrop", because "no crop or re-extraction recovers it".
- **The source** (`pipeline/lessons.md:125`, `:162`): have the image model redraw the object whole, expect it to keep the
  proportions of the visible part whatever size is stated, and correct the mesh by scaling one axis. A barrel half
  hidden behind a table came back 0.92 m wide for 0.90 m tall; scaling the working copy fixed it.
- **Where they differ.** The registry protects evidence: the hidden part is not in the picture. The source invents that
  part and accepts it.
- **Possible discriminator.** Is the hidden part predictable from the visible part, as on a barrel, or is it information,
  as on a machine with an unseen side? One maker and one barrel do not settle it.
- **Decision for the operator:** keep refusal, or add redrawing as a third route for predictable shapes, labelled as
  invented.

### Row 4. A small prop seen close

- **The registry** (`declare-the-producer-per-asset-class`, question 4): "Chairs with legs, a plant, a small prop on a desk
  seen close. That is where a generator earns its cost."
- **The source** (`pipeline/lessons.md:216-218`): a cup, a pot, a lamp and later a barrel were generated, and all four were
  reworked or replaced by modelled ones. "Route by how hard the shape is, not by category." The upholstered chair was the
  one that needed generating.
- **Where they differ.** Only on the example. Questions 2 and 3 already send exact profiles and moving parts to a
  script, and a lamp with a joint would stop there. A cup reaches question 4 and gets the opposite answer.
- **Possible discriminator.** Is the shape a profile spun round an axis, or simple parts on joints? Then model it at any
  distance.
- **Decision for the operator:** leave the example, or put a question about spun and jointed shapes before question 4.

## Banked rows

- **2, not yet walkable.** `templates/environment/scripts/ue/build_assets.py:304` sets `auto_generate_collision` to False,
  and a search of the tree finds no player start. `terrain-synthesis-acceptance` owns walkability for terrain only.
  Promotes with an engine document on what a character does on a mesh without collision, or a second build.
- **5, mask flags and the written line decides.** `scripts/blender/object_compare.py:20-29` and `pipeline/PIPELINE.md:31-40`.
  A mismatch in the written read blocks even when the numbers say ok. The subject offers an eye or an instrument; this
  is one instrument steering the eye.
- **6, pilot per risk.** `pipeline/lessons.md:1010` and `pipeline/PIPELINE.md:304`. A pilot list inherited from an earlier
  room missed the fault that then reached 247 meshes.
- **7** stays here only: `pipeline/lessons.md:721`. Return condition: a look round in a managed project where whites and greys
  lean one way.

## Leads

- **11.** The import and Nanite settings the maker reports for 5.8. Return: a pilot import on 5.8 or 5.9 on this machine.
- **13.** Return: a test of the material service by someone who does not sell it.

**Currency, 12.** By the miner's read of the licence files, four folders of the sponsor's Apache-2.0 repository are marked
proprietary: `marso-scene-decompose`, `marso-scene-graph`, `marso-blender-place-scene`, `marso-blender-scene-assets`.
Nothing from them was copied, and the lander did not open them.

## Which stops and loops earn their cost

One maker's record read by one miner, not a measurement. Worth keeping: the grey-box check, the close look at finished
assets (all six faults he fixed after the one-shot run were surfaces, edges or missing parts), a pilot chosen from this
scene's risks, and the lit-scene stop before the engine. Worth capping: critic loops, since about 25 rounds once brought no
gain.

## Replica

`shift-replica-1228-picture-to-place` is being built from this video now and is banked once, as `measuring`. Its result is
unknown here, and nothing from it lands before the operator's verdict.

## Limits

- Every number from the maker is their own and unrepeated. Nothing in the source compares projection with placing by eye.
- The lander read the named lines, the camera and placement lessons, and the thesis sections cited; not the footage.
- The maker says running without the sponsor's tools is "untested so far".

## Replica verdict, 2026-12-28

Dropped by the operator: "Not valuable or interesting". Nothing was landed from it.
