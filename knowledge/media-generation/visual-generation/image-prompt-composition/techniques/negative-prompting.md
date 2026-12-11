---
layer: technique
type: technique
subject: image-prompt-composition
technique: negative-prompting
status: forged
laws: [checkability-routes-the-pixel, style-is-restated-not-remembered]
shared_with: []
use_when:
  - a recurring defect keeps appearing across generations
  - adapting one prompt contract to vendors with and without negative-prompt support
---

# Negative prompting

## The concern

A negative prompt is not a wish list of everything ugly. It is the
**enforcement channel for the project's standing exclusions** — the things
the positive prompt bans in prose, restated in the form the sampler acts on.
On guidance-based models the mechanism is literal: the sampler amplifies the
difference between the positive and negative conditionings, steering each
step away from the negative's direction. That mechanism has consequences the
naive copy-paste negative ignores: its strength scales with the guidance
setting, an overweight negative distorts the positive it was meant to
protect, and on some vendors the channel does not exist at all and the
exclusions must live elsewhere.

**The absent-channel case is a model class, not an edge case.**
Guidance-distilled model families — the fast, few-step generation of
samplers — have no negative direction to amplify: the mechanism the negative
prompt rides on was distilled away, so a supplied negative is ignored or,
where guidance is forced back up, degrades the image instead. On that class
the exclusions are carried as positive phrasing ("clean solid background",
"flat colour areas, no gradients") — and the same wording ships to
negative-supporting models too, so the contract stays single-sourced. Even
where the channel exists, heavy negative blocks measurably shift composition
and style, which is one more reason the procedure below derives a short
contract negative instead of a folklore list.

**At a guidance scale of exactly one the negative is not weak, it is
absent.** Guidance blends the two predictions as unconditioned plus scale
times the difference, so at one the result is the conditioned prediction
alone and the negative contributes nothing; common runtimes then skip the
unconditioned pass to halve the cost. A guidance-distilled model sampled at
one by its own reference graph still shows a negative node that is wired,
encoded and read by nothing, and it looks like the present-channel case.
Before tuning a negative, confirm the unconditioned pass runs at all. A
guider that takes separate scales per modality can fall back to the single
scale when they are equal, so check the scale the sampler actually receives.

**Attention-space guidance can restore a negative at scale one, and it is an
architecture patch.** Normalized attention guidance applies the negative
inside the attention outputs, extrapolating the positive branch away from
it and renormalising, so it does not need the output-space guidance that
distillation removed. It brings the second pass back, and it acts only if the
model's own attention blocks call the hook the patch installs. A generic
implementation attached to a model family whose blocks never call that hook
doubles the cost and changes nothing. Read which block types call the hook
before trusting the node, then prove it on the defect (one seed set with the
node bypassed, one with it on) before it enters a default graph.

## Procedure

1. **Derive the negative from the project's contract, not from folklore.**
   Every entry answers "which failure of *this* project does this prevent?"
   A composited-plate project's negative has three families:
   - **the architectural ban** — text, letters, numbers, words, typography,
     labels, captions, watermark, signature, logo (the vector layer's
     territory, doubly enforced here and in the positive no-text clause);
   - **the style's opposites** — for a flat vector look: photorealistic,
     photograph, 3D render, gradient, glow, bevel, drop shadow, noise
     texture (each one a specific way the look has been seen to break);
   - **the composition's enemies** — clutter, busy background, tiny
     details, ornate (the block-size discipline, stated negatively).
2. **Keep it one line and stable.** The negative is part of the restated
   style contract: authored once with the style block, sent verbatim on
   every call, never improvised per image. A per-image negative is a smell
   — it usually means a subject problem being patched at the wrong layer.
3. **Weld it into the compiler with a per-vendor adapter.** Vendors that
   accept a negative parameter get it as one; vendors that do not get the
   same exclusions folded into a positive-prompt exclusion clause ("no
   gradients, no shading, no photographic texture…"). The contract is
   vendor-neutral; only the delivery differs.
4. **Tune against guidance, not by adding words.** If the negative is being
   ignored, raise the guidance scale a step before lengthening the list —
   its effect scales with guidance, and below the low end of the scale it
   barely acts. If a heavy negative is making outputs stiff or degraded,
   lower guidance a step or cut entries; do not fight distortion with more
   negation. On a guidance-distilled model sampled at exactly one this
   step inverts: the negative is not under-weighted but unread, and raising
   the scale is the degradation path named above. There the choices are the
   positive exclusion clause, attention-space guidance verified for that
   model family, or a grading step that fails the output.
5. **Retire entries that stop earning their place.** Newer model families
   need far less negation — long boilerplate negatives on them constrain
   more than they correct. When migrating models, re-derive the negative
   from observed defects on the new model, starting near-empty.

## Decision rules

- **When a defect appears once, ignore it; when it recurs across seeds and
  subjects, add its name to the negative** — one term, then re-observe.
  The negative grows by evidence, entry by entry, like a regression suite.
- **When the defect concentrates on one subject, it is not a negative-prompt
  problem** — it is a text-magnet or checkability problem in the action
  block; fix the noun (shape-language-over-nouns), because the negative
  channel cannot reliably beat an invitation the positive prompt extended.
- **When something must never appear, do not rely on the negative alone.**
  The negative biases; it does not guarantee. Unconditional bans (text on a
  plate) are enforced three times — positive clause, negative prompt, and a
  grading step that fails the output — because each layer leaks a little.
- **When the accent colour bleeds where it is banned**, the fix is the
  positive role sentence ("used only on… and nowhere else"), not a negative
  entry naming the colour — negating a colour you also require confuses
  the guidance in both directions.

## When not to use it

Do not use the negative to express composition ("no second arrow") —
element-level structure belongs to the positive prompt's countable language;
the negative operates on qualities and categories, not on layout. Do not
carry a negative between projects with different styles: a flat-vector
project's "no gradient" would sabotage a soft-lit painterly one. And on
models with no negative channel, do not simulate one with paragraphs of
positive-prompt negation — one tight exclusion clause is the ceiling of what
prose negation can do, and budget spent past it is wasted.
