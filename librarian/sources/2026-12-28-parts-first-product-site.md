---
source: "youtube:JAK_xEmRack"
kind: first-party build walkthrough with a sponsor half, plus the maker's open skill repository
url: https://www.youtube.com/watch?v=JAK_xEmRack
title: "Opus 5.6 + 3D Builds Just Reinvented Web Design (Full Breakdown)"
author: "Chase AI"
extracted: 14
accepted: 0
declined: 0
leads: 3
already_covered: 4
untriaged: 6
currency: 1
held: 0
measuring: 1
dispatched: 0
applied: 0
shipped: 0
fetches: 3 (lander, including the repository clone), 5 (miner)
run_id: shift-1228-parts-first-product-site
siblings: 2
rescan_when: "the operator gives a verdict on shift-replica-1228-rivet-teardown; or a second independent source checks a parts specification before modelling; or cth9191/blender-to-web publishes a release; or 8 weeks elapse (2027-02-22)"
---

# A product page built from a parts list, mined under /shift, 2026-12-28

Plan `plan-20261228-001813`, cluster `parts-first-product-site`: one video, one channel, so **one voice**. The
repository is https://github.com/cth9191/blender-to-web (MIT), read at commit `23c7eeb` by the lander. It has the
same author as the video, so it adds evidence and no voice.

Expected yield for this class: a full method for a replica and few upper-layer accepts. That held. **Nothing was
accepted**, so no subject was edited.

## The plan's two questions

**Does a parts list before modelling make the exploded view true?** The source does not show it. No build without a
list is compared. What it shows is narrower: a fresh reader checked the file by arithmetic and reported 14 problems
before any geometry, and a later check on the built files still found faults, because late fixes had broken
neighbours. The list alone was not enough.

**Is the direct route to three.js enough?** The maker says so for a web page. Both routes started from the same
finished CAD model, so the comparison covers what comes after the geometry, not the geometry.

## Triage

Rule: `/intake` Phase 5, accept when GAIN - RISK >= 3 and GAIN >= COST. Leads and currency run under the
corroboration table. Highest net score here: +1. No home below is in `librarian-scan`'s top 15.

| # | Row | Home | G/R/C | Decision |
| --- | --- | --- | --- | --- |
| 1 | Check the parts specification by arithmetic before geometry, then measure the built assembly | no owner; nearest game-production/machine-builder-kit and image-to-3d-input-gating | 2/1/2 | untriaged, banked |
| 2 | Teardown order and spacing are written into the parts data | contested: narrative-scroll-surface or depth-ordered-layered-art | 1/1/1 | untriaged, banked |
| 3 | Compile every view mode before the first switch | game-production/render-submission-economy | 1/0/1 | untriaged, banked |
| 4 | Test hidden faces per separable section, not per whole model | game-production/generated-mesh-acceptance | 1/0/1 | untriaged, banked |
| 5 | On a built machine the small loose pieces are the look | game-production/generated-mesh-acceptance (floater-vs-part-face-share-rule) | 1/0/1 | untriaged, banked |
| 6 | Page figures come from the source list (588 printed, 252 real) | narrative-scroll-surface/illustration-carries-the-claim | - | already covered |
| 7 | Film behind a button, not a hero loop | motion/unprompted-motion-lifecycle | 1/2/1 | untriaged, not banked |
| 8 | Fresh judges against a pass rule written first | agent-operations/blind-judging-of-agent-runs; machine-authored-documentation/preregistered-kill-criterion | - | already covered, read in full |
| 9 | Device tier from core count and memory | adaptive-fidelity-tiers/measured-not-declared-capability | - | already covered; the source is the weaker side |
| 10 | Whether to download 3D at all is decided before a frame can be measured | adaptive-fidelity-tiers | table rule | lead |
| 11 | Claude 3D Builds: beta, exports STL, 3MF and STEP | none | table rule | currency |
| 12 | Direct route: $19 and 57 min after the CAD model exists | none | table rule | lead |
| 13 | Scroll-scrubbed rendered frames were dropped for live 3D | narrative-scroll-surface | table rule | lead |
| 14 | A project instruction file loads itself into the blind judges | probe-confirmed-model-proposals/isolated-proposer-call | - | already covered (added by the lander) |

### 1. Check the specification, then the assembly

Anchors: `prompts/parts-inspector.md:3` and `:14-27`, `references/lessons.md:8` and `:10`,
`template/tools/assembly_check.py`. The inspector works through fit, clashes, contact, whether a shape can exist,
moving parts at their extreme poses, counts, and missing numbers.

**The absence was searched, and it holds.** Ten plain-language queries through `registry-query` and a text search of
`knowledge/`, `recipes/`, `practices/` and `skills/` for assembly, interference, clearance, envelope, parts list and
floating parts found no rule that checks an assembly. Nearest: `procedural-part-vocabulary` validates one part's
parameters, `part-cut-planning` decides cuts for generated meshes, and `six-dimension-motion-rubric` says that
interpenetration and joint limits have "structural tests" without giving them.

**Two blind spots in the source's own check**, found by reading the script. They belong in any rule made from it:

- Its overlap test counts crossing triangle pairs, so a part wholly inside another is not reported. The lander ran
  the same call in Blender 4.2.16: a small box enclosed in a larger one gave 0 pairs, and the same box crossing a
  wall gave 8.
- Its floating test asks whether an object touches any other object. Two loose objects that touch each other pass
  (read in the code, not run).

It also samples moving parts at the times it is given, not at joint limits, and it "does not decide a pass" by its own
docstring. The 14 problems are described as "real problems" in one file and "real clashes" in another, and the list
itself is not published. Contested home gives RISK 1.

Promotes when a second independent source reaches the rule, or a build records what the arithmetic pass and the
measured pass each found.

### 2. Teardown order and spacing

Anchors: `references/page-patterns.md:123`, `references/mistakes.md:58`, `references/heavy-model.md` section 7. Nested
sections share a centre, and the exporter writes children alphabetically, so the order is written down. Pieces go end
to end along the long axis with a gap of about 8% of their own length, and projected boxes are asserted apart.

**The absence is only partly true.** `depth-ordered-layered-art/order-across-every-reachable-pose` already rules on
pictures that explode: whoever is outside leaves first, a move vector points away from every face it touches, parts
threaded through each other share one spring, and the check replays the motion with reversals. The subject excludes
scenes where a depth buffer decides the order, so a 3D scene is outside its stated scope. What it lacks is spacing.
The row was scored as an amendment for that reason.

### 3. Compile every view mode first

Anchors: `references/page-patterns.md:105`, `references/mistakes.md:43-45` (a 1.6 s hitch on the first switch, traced to
shader compilation). The three.js page describes `compile()` as "useful to precompile shaders before the first
rendering" and says the scene's lighting and environment must be configured first; `compileAsync()` is recommended
over it whenever possible.

`prepare-off-the-render-thread-commit-on-it` already owns first-use cost: time it on the frame that pays, prepare what is next,
and use the startup cue. It covers work that can leave the render thread and says work that needs the graphics context
is shrunk. A compile that the interface itself runs in parallel is the boundary case.

### 4. Hidden faces per separable section

Anchor: `references/heavy-model.md:38`. A whole-model visibility test deletes faces hidden by a neighbour. They become
holes when the pieces separate, and comparison images of the assembled model cannot show them. The same file says not
to cull moving objects at all. The floater rule's adjacency corollary asks for visibility testing between shells and
does not say what the set of occluders may be.

### 5. Small loose pieces

Anchors: `references/mistakes.md:5-11`, `references/heavy-model.md:39`. A cut that removed loose pieces under 3 to 4 mm
deleted the bolts; about 1.5 mm kept them. The floater rule counts any component under 0.5% of faces as a speck, which
would count bolts as debris. That rule was written for generated meshes, so this limits its scope and does not refute
it. One model, one owner's eye.

### 7. Film behind a button

The video's reasons are page load and mobile layout ([00:15:41]), spoken and not measured. The repository gives a
different reason: a quiet idle loop made the visitor wait after pressing the button (`page-patterns.md:22`).
`unprompted-motion-lifecycle`, read in full, requires a visible stop for motion over five seconds. It says nothing
about load cost.

## Catches, checked at the home

- **Row 8** had been matched by title only. The home holds: `blind-judging-of-agent-runs` hides the producer, seals the
  judge's workspace and separates judge families, and `preregistered-kill-criterion` is titled "Write the pass bar before the
  arms exist". The source's judges are two agents of one family, which the home labels single-family and provisional.
- **Row 9**: `page-patterns.md:112` picks the file from `hardwareConcurrency` and `deviceMemory`, the declaration the
  technique refuses with reasons.
- **Row 14**: `lessons.md:33` and `blind-judge.md:63`. `isolated-proposer-call` gives the rule: start the call from an empty
  directory. `sealed-judge-workspace` does not name instruction files as a leak; a link between the two is a small
  proposal, not a row.

## Leads and currency

- **10. First download.** The subject already publishes a declared default before the first measurement and wants
  richness to arrive, not be removed. A multi-megabyte model is a cost that a later downgrade cannot return. Return
  condition: a page of ours, or a second source, with measured load on a weak device.
- **11. Claude 3D Builds.** The support article (19151300), re-read by the lander, says: beta on Pro, Max and Ultra;
  exports STL, 3MF and STEP; stress tests "don't account for joints, tipping, or sudden impacts". It has a Parts panel
  and does not say whether part names, joints or hierarchy survive an export. The ship date of 2026-12-21 is the miner's reading
  of the changelog.
- **12. Cost of the two routes**, the maker's figures: three.js direct $19 and 57 min for the site; through Blender $242
  and 9 h for materials, site and film. The shared parts list and model cost $116 and 5 h 20 min before either. Return
  condition: a second build that reports both routes.
- **13. Scrubbed frames.** 112 frames and 124 credits, dropped after the owner compared them with a section that could be
  dragged (`mistakes.md:21-27`). The source calls the technique sound. Return condition: a second case.

## Contradictions in the source

- The video says "a 3090" ([00:14:50]); the repository says RTX 5090.
- The prompt says not to change the model's shape, yet 401 parts became 2,450 pieces. The units are not explained.
- The evaluator loop is described for the Blender route only.

## Replica

`shift-replica-1228-rivet-teardown` is being built from this video and is banked once, as `measuring`. Its result is
unknown here, and nothing from it lands before the operator's verdict.

## Limits

- The lander read the repository, not the footage. Timestamps and on-screen text are the miner's reading.
- Every cost, frame rate and count is the maker's. Nothing in the repository was run; only its overlap call was
  reproduced, on two boxes.
