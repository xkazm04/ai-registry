---
source: repo
kind: practitioner build-walkthrough in repository form (a studio app over a local video model, with vendored agent skills)
url: https://github.com/erdinoral/minimax-h3-studio
title: "minimax-h3-studio"
author: erdinoral
commit: a03ad26295c5f129e6316fc9e64b5688e98f66a5
words: README ~2k landing / ~97k in-tree md (docs + studio docs ~20k, vendored skills ~60k) + studio lib code and 112 tests
extracted: 14
accepted: 0
declined: 0
leads: 6
already_covered: 2
untriaged: 6
dispatched: 0
applied: 0
shipped: 0
run_id: intake-h3studio
siblings: 1 (intake-a23gf-l3, no subject overlap)
rescan_when: a release that publishes a measurement for any planning rule (cut vs continue, context length), or a new micro-expression source; otherwise when the emotion-direction lead is re-proofed with more seeds
---

# minimax-h3-studio, 2026-12-10: video-making techniques, one render proof

The operator asked for a source on how video is made rather than on still-image prompting. The tree is a
working studio over the same local video model this fleet runs. It has a director layer that plans shots,
a continuity layer that chains clips, and about 60k words of vendored agent skills (the MiniMax Design Hub
texts, which carry no licence, so this note only paraphrases them). Swept: docs/, studio/docs/,
studio/lib/, studio/prompts/, studio/skills/vendor/, the tests, then the README.

Routing count: 1 load-bearing decision with no home in the corpus (emotion direction as shown versus leaked
beats), so the run stayed in intake. No forge handoff and no XL trigger.

Declared focus (from the scorecard): carry a pre-production comparison through to the generated clip, on a
shot where the variants can differ. Applied here as an emotion-direction A/B rendered to the final clip.

## Design record

- **decision:** camera variety comes only from cuts; a continuation never changes the camera.
  **forces:** a continued clip inherits its last frame, so a camera change mid-chain drifts.
  **buys:** identity holds across continue rows. **rejects:** camera moves inside a chain.
  **where:** `studio/lib/director.py:361` "Camera variety comes from cuts, never from continue rows."
  **stage:** shot planning. **corpus:** partial; the shot-chaining material has continuity, not this rule.
- **decision:** a cut rebuilds the shot from cast reference cards, which re-anchors identity. Continuations
  are capped at three before conversion to such a cut, and a character missing from the parent's last frame
  forces a cut.
  **where:** `studio/server.py:10124` "a cut re-anchors identity"; `studio/prompts/director_system.md:77`
  (blind continue forbidden when the character is absent). **corpus:** partial (chained-H3 continuity was
  dropped by the operator on 11-19; this is the mechanism that line lacked).
- **decision:** the end state of a shot is a field handed to the next one, and continuation is gated on the
  user accepting the actual end state.
  **where:** `studio/lib/cinema_planner.py:52` "copy the previous ending_frame into this section's
  opening_frame"; `studio/lib/build_planner.py:763` "actual end state has not been accepted".
  **corpus:** close to film-craft-before-keyframes (shared boundary keyframes); catch.
- **decision:** continuity fails closed: a declared chain state must exist and match.
  **where:** `studio/lib/native_continuation.py:39` "never silently degrade a new chain." **corpus:** catch.
- **decision (vendored skills):** an emotion is directed as what the character tries to show and what leaks
  through, with a polarity guard on mouth wording.
  **where:** `studio/skills/vendor/micro-expression-video-generator/references/source-notes.md:53`;
  `studio/skills/vendor/micro-expression-video-generator/references/video-prompt-guardrails.md:38` "video models often convert ambiguous mouth-corner language into
  smiling." **corpus:** NONE. `cinematic-language/techniques/performance-direction.md` covers action beats
  and directed stillness, but has no emotion structure, polarity lock or drift lexicon. This is the one row
  that was render-proofed.

Marketing gaps (README claims the tree does not implement): the cast-overlap hard cut is not implemented,
`storyboard.py` is a stub, and no planning rule is measured anywhere.

## Render proof: emotion direction (Phase 6b)

Plan written before rendering (results and their meanings fixed in advance). Stack: local H3 first-frame
image-to-video with the Flex 6-step LoRA, 832x448, 124 frames at 24 fps, Front Row Job graph copied node
for node. Two micro-drama close-ups: restrained grief (letter at a kitchen table) and masked anger (insulted
shop owner). One shared Codex first frame per scenario, locked camera, same seeds across arms.

- Arm A: the performance clauses written from performance-direction as it stands.
- Arm B: only the performance clauses rewritten with the source method (timed shown/leak beats, muscle
  chains, polarity lock, no drift words). Scene, camera and audio sentences identical.
- 2 seeds per arm, 8 clips, about 24 GPU minutes under the lease.
- Discrimination (mean grey difference, between / within): grief 1.44x and 1.37x, anger 0.94x and 1.01x.
  All below the 1.5x floor; shown anyway with the ratio printed. Whole-frame pixel distance is a weak
  instrument for a face-only variable.

**Operator verdict (blind, 2026-12-10):** the operator judged only the seed-1 pairs. grief-s1 went to B and
anger-s1 to A; grief-s0 and anger-s0 were skipped. Countable checks were not given.

**Result: unmeasurable** (1 to 1, under the pre-declared split rule). Nothing lands in
performance-direction. Director's pre-read (opinion only, not evidence): no crashes, no cuts, identity held
in all 8. Arm B grief clips ended on a turned head, arm A on a lip press. The anger arms were nearly
indistinguishable to the eye as well as to the metric.

Media cleaned after the verdict: 35 paths, 36.8 MB (clips, triage links, ComfyUI outputs and inputs) plus
4.5 MB of Codex image threads.

## Leads (with return conditions)

| # | Lead | A/B it needs on our stack | Return when |
| --- | --- | --- | --- |
| 1 | Emotion as shown vs leaked beats, polarity lock, no "slowly" | the same grief/anger pair, 4+ seeds, operator countable checks (smile, slow motion, end state) | micro-drama line resumes, or a second micro-expression source |
| 2 | Cut vs continue rules (camera only at cuts, cap 3, absent-character cut) | one 4-shot sequence planned both ways, judged at the final cut | a chained production is back on the board |
| 3 | Environment plate from shot 1 as Picture 2 on a camera cut (`docs/hybrid-h3.md:138`) | cut with and without the env frame, same cast refs | next multi-shot H3 production |
| 4 | 22 vs 39 frames of carried context, "not consistently better" (`docs/continuum-update-post.md:11`) | one continuation at both lengths, 2 seeds | a continuation-heavy production |
| 5 | Pre-decode latent checkpoint with decode-only retry (`docs/decode-recovery.md:3`); converges with row 5 of `2026-09-22-h3-timeline-extend-bridge` | measured decode-failure recovery time | the next decode OOM on Lynx |
| 6 | Storyboard layout leaks into the render (`studio/skills/vendor/minimalist-product-ad-generator/SKILL.md:54`); tension with `storyboard-grid-conditioning` | 4-panel sheet vs separate anchors, same shot | next storyboard-conditioned shot |

## Untriaged (extracted, never verified, no judgement)

| # | Candidate | Anchor |
| --- | --- | --- |
| 1 | Shot table with a hard self-check before storyboarding | `studio/skills/vendor/3d-animation-short-generator/references/shot-table-spec.md:98` |
| 2 | Failure ladder for failed clips (converges across 6 vendored skills) | `studio/skills/vendor/3d-animation-short-generator/references/fallback-policy.md:5` |
| 3 | Lock dispatch on undecided wording ("may use", "optional") | `studio/skills/vendor/cinematic-title-sequence/SKILL.md:236` |
| 4 | LLM plan review must quote the shot verbatim | `studio/lib/plan_review.py:95` |
| 5 | Role preambles stop reference portraits being filmed | `studio/lib/asset_references.py:183` |
| 6 | Fixed-slot reference remapping (a shipped bug remapped Picture 1 to 2) | `docs/hybrid-h3.md:186` |

## Tooling change from this run

The operator asked for verdict choices on the page. `scripts/render-triage.mjs` sheets now carry radio
buttons per pair (each label, tie, neither, skip), an optional comment and a copyable reveal line. `skip`
records a pair the operator did not judge. The intake skill's review-page rule and template (v2.23.0) do the same for
non-blind decisions.
