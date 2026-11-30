---
layer: application
type: application
subject: render-submission-economy
technique: swap-a-level-only-when-its-replacement-is-resident
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
applied: simulation
ab_verdict: better
proof: structural-only
---

# A streamed world that learned the rule one incident at a time

Source tree: `thirdlife` (public) at `92fbd458` on `main`, read 2026-11-30; paths are relative to its
root. The witness for the stack is `engine/project.godot` (`config/features` names 4.7, Forward Plus).
The world is a valley several kilometres across. Each venue in it is a game that runs on its own tick
schedule and is drawn, by distance, as its real nodes near the camera, then as merged "mid" and
"far" pictures. Nothing was changed in the tree for this application. It records what the tree's
shape says about the technique, and walks three real incidents from the tree's history under the
policy without the technique and the policy with it.

## The structural fact: every rule is present, and each arrived as a fix

The seam was chosen to falsify the technique. If a world this size could swap levels by distance
alone and show no holes, the readiness rule would be ceremony. It cannot, and the code shows it:

- The swap is decided from the plot's edge, with a band both ways:
  `engine/kernel/world/draw/draw_life.gd:59 "var d: float = cam.global_position.distance_to((e["rel"] as Transform3D).origin) - float(e["radius"])"`,
  then `engine/kernel/world/draw/draw_life.gd:62 "return "far" if d > picture_far_m + picture_margin_m else "mid""`
  and the narrower release at line 61. These are steps 3 and 6 of the technique.
- A wanted picture that is not built does not leave a hole. The layer falls back to any picture that
  exists, `engine/kernel/world/draw/draw_life.gd:70 "for k: String in ["mid", "far", "still"]:"`.
  A venue not yet built shows its last known picture from a content-keyed cache,
  `engine/kernel/world/draw/draw_pictures.gd:172 "not built yet shows its last known picture from it; a pack that changed has another key."`
  This is step 4 at the granularity of one venue, and step 5's prefetch carried across runs.
- The drawing level decides nothing about play. A far venue keeps ticking on its own schedule, and its
  moving bodies are drawn as marks that follow its own ticks. This is the first decision rule.

## Three incidents, each a missing rule

Each incident below is from the tree's history: a fix that landed on the night of 22-23 November after
the owner reported objects blinking at the ground and between distance levels.

1. **Rails popping whole at one distance.** Policy A, a single range per piece of rail, made 31 m
   pieces vanish at 108 m. Policy B (step 7, fade only at a swap, plus step 6's band) predicts a
   dithered fade across a band. The fix is exactly that,
   `engine/kernel/world/terrain/road_rails.gd:123 "mi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF"`.
2. **A field of grass appearing at once.** Policy A, one multimesh for every tuft in the village with
   one range, made them appear and go together, and some areas never had any. The decision rule "a whole
   population that is one item swaps as one" predicts this exactly. The fix split the field into cells,
   `engine/kernel/world/terrain/village_parts.gd:47 "The tufts were ONE multimesh over the whole village"`,
   each appearing by its own distance.
3. **Objects sinking at the mid/far switch.** Policy A re-meshed the far picture's ground on a 6 m grid,
   under objects that kept their own heights. The decision rule "fix the coarse level when it rounds
   positions differently" predicts the sink. The fix turned the grid off,
   `engine/kernel/world/draw/draw_base.gd:24 "the 6 m grid moved seed_drive's ground by up to 2.07 m under objects that kept their height"`.

The verdict is `better`, read as reasoning: under policy B none of the three would have shipped.
That is a prediction, labelled as such. What would falsify it is a blink or hole in a flight over the
current tree, where all three fixes and the fallback chain are present. The tree carries the
instrument for step 9 (`engine/kernel/world/walks/blink_detect.py`). Its last reported run, a
sky-masked valley flight, counted no holes and no sky blinks, but that run was the lane's, not this
application's.

## What the realisation cannot do

The readiness check works per venue, not per child. A venue swaps between its real nodes and its
pictures as one unit, so the "every child resident" form of step 4 has no seam here: each venue is
built whole before its pictures exist. A world whose venues streamed piecewise would need the full
rule, and this tree does not test it. The fade and band values are tuned by hand per class (rails,
tufts, pictures) rather than derived from one global scale. Step 2's single factor is absent, and a
display change would touch several constants.
