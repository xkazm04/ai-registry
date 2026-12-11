---
layer: application
type: application
subject: image-prompt-composition
technique: negative-prompting
stack: node
status: forged
verified_on: 2026-12-11
verified_against: node@24
applied: task
ab_verdict: unmeasurable
---

# Node: an LTX graph whose negative prompt is read by nothing

*Verified by reading the consuming tree (gravitone) at `19c89737`, whose CI pins node 24 (the witness for the stack), and the installed runtime's source (version file
0.42.1), 2026-12-11. Nothing was rendered and nothing was changed in either tree.*

## The seam

The local image-to-video graph `pipeline/video/ltx-i2v-api.json` carries a negative prompt node, `452:419`,
"pc game, console game, video game, cartoon, childish, ugly", copied from the vendor blueprint. Its notes
(`pipeline/video/ltx-i2v-api.md:64-66`) say it "leans against illustrated looks". Both guiders, `452:427` and
`452:445`, are `LTXVDualCFGGuider` with `video_cfg` 1 and `audio_cfg` 1, and the graph's writer
(`lib/imaging/video/comfyLtx.ts`) never changes either scale or the negative.

In the runtime, the dual guider falls back to single-scale guidance when the two scales are equal
(`comfy_extras/nodes_lt.py:1227-1230`, "equal scales: fall back to standard single-CFG"), and the shared
sampling function drops the unconditioned pass when the scale is 1 (`comfy/samplers.py:610-611`). Even
without that skip, guidance at 1 returns the conditioned prediction alone. The negative is encoded and never
used: the technique's absent-channel case, in a graph that looks like the present-channel case.

The runtime also ships a generic attention-guidance node (`NAGuidance`, `comfy_extras/nodes_nag.py`). It
installs `attn1_output_patch` and forces the unconditioned pass back on (`nodes_nag.py:84-85`). The hook is
called only in `comfy/ldm/flux/layers.py:247,352`, `comfy/ldm/krea2/model.py:102` and the generic
`BasicTransformerBlock` (`comfy/ldm/modules/attention.py:1125`). The LTX blocks
(`comfy/ldm/lightricks/model.py:510`, and the audio-video block `comfy/ldm/lightricks/av_model.py:85`) never
read `transformer_patches`. On this model the node would double the cost and change nothing. The
community node reported for this family (an "LTXV NAG" node in a third-party pack) is not installed.

## A and B

- **A (today):** the negative node is live in the graph and its notes; the motion line composed by
  `lib/foundry/scout/scene.ts:326` (motion, camera, light) carries no exclusion; the stills route has a real
  negative (`REPLICA_NEGATIVE`, `scene.ts:41`) that ends at the keyframe.
- **B (the builder spec, not built here):** correct the notes to say the negative is unused at 1/1, and
  carry exclusions where they are read: a positive exclusion clause on the motion line for dialogue and
  unlettered scenes, or a guider scale off 1 on the shots that need a negative, judged for the distilled
  model's degradation.

## Verdict

`unmeasurable` until a render: the code path is read, not run. Instrument: one clip rendered twice at the
same seed with only the negative text changed; at 1/1 the two outputs should be byte-identical. That control
rides on the held replica for this source. Whether the motion-line clause prevents burned-in captions is a
separate, render-bound question, banked behind that replica.
