---
source: youtube:JDxBjJOCohA
kind: video
url: "https://www.youtube.com/watch?v=JDxBjJOCohA"
title: "How To Make AI Animation Videos Using Claude"
author: "Matteo AI (practitioner build walkthrough, sponsored by the hosted generation service it demonstrates)"
words: 1492
extracted: 9
accepted: 0
declined: 0
leads: 3
already_covered: 7
untriaged: 0
currency: 0
dispatched: 0
applied: 1
shipped: 0
run_id: intake-rtai-trailer-1202
siblings: 0
fetches: 0
---

# An animation pipeline walkthrough, used as the occasion to restart the RTAI trailer (2026-12-02)

Board run `intake-rtai-trailer-1202`, 0 siblings live. The operator's framing: take this source as evidence and
make an animated ~1 minute trailer for the rtai game, deducing its characters and story, with combat; round 1 fixes
story and scenes in one art style, later rounds vary style and engine. The trailer line `trailer-rtai` was frozen on
2026-11-08 until it had new character references and story directions; this run is the operator's restart, and the
references are now the owner's own concept posters in the game tree.

**Class and expected yield, stated first:** a sponsored practitioner build walkthrough (one creator, tour half
about the hosted service, operating half about the order of work). Reliable for what the creator did, n=1. Expected:
catches against a corpus that has mined a dozen sources of this exact shape since 2026-11-06, maybe one boundary.
Fetch budget: not spent (the claims corroborate or contradict corpus-internally and against our own verdicts).

## Candidates

| # | Claim (source's terms) | Anchor | Outcome | Where it already lives |
|---|---|---|---|---|
| 1 | A style bible derived from a few reference images, saved as a skill, so every later prompt already knows the look | [00:02:09] | already covered | visual-style-locking (style-block-restated-every-call, style-onboarding-from-sample) |
| 2 | Plan story beats, a director's treatment and a shot list (angle, light, acting, sound) before any image | [00:02:59] | already covered | ad-concept-development/llm-seat-assignment; trailer-structure (the cut clock) |
| 3 | Only approved images are references from then on | [00:03:51] | already covered | visual-style-locking/approved-reference-sheet |
| 4 | A redraw is sent back with a note naming the one fault ("focus on the sweater") | [00:04:16] | already covered | the shift draw rule: one named-fault redraw per still |
| 5 | A keyframe per shot forms the storyboard, and each clip starts from its own frame | [00:04:42] | already covered | video-assembly/generated-shot-sourcing; Front Row Job 11-20 (board-first, closed positive) |
| 6 | Dialogue written with acting notes per line | [00:05:08] | already covered | performance-direction; eleven_v3 audio tags in use |
| 7 | Draft every shot at 480p, render only kept takes at full quality | [00:06:00] | already covered | visual-style-locking/draft-proofing-locked-ratchet; operator rule "full videos, speed over quality" |
| 8 | Use the end of one clip as the reference for the next so shots flow | [00:06:20] | **lead (contradicted here)** | our own 11-19 verdicts: chained-H3 continuity dropped twice (style drift, a flipped screen direction, quality falling scene by scene) |
| 9 | Strip each clip's built-in music, trim dead air, one colour pass so shots match, lay the score | [00:06:51] | already covered | Front Row Job plan 15 (native audio dropped, one grade over the whole cut); trailer-structure/cue-first-assembly says the score comes FIRST, which the source inverts |

Row 9 is a second, smaller contradiction: the source scores after cutting; the corpus's cue-first rule and this run
both put the cue first (the cut clock was written as music sections before any clip existed).

**Lead (row 8):** last-frame chaining between shots. Return condition: a source that shows chained shots holding
style and screen direction across 5+ cuts *with* a measurement, or a new continuity idea that is not a last-frame
hand-off. Until then the board-first route (every shot from its own approved keyframe) stands.

## Applied: the RTAI trailer, round 1

The application is the trailer itself (run folder `.ai/shift/replicas/rtai-trailer-1202/`, ignored by git: it shows a
managed project's assets). Route: the Front Row Job route, unchanged where it was proven - Codex keyframes from
approved sheets, H3 Flex FL2VA 6-step clips from each shot's own still, native audio dropped, one grade at the cut -
plus a cue-first score (three music cues laid on a cut clock written first) and stock-voice dialogue with a ghost FX
chain. Story, characters and the cut clock are in the run's `story.md`. Verdict is the operator's, on the review page.

### What the application measured

- 19 clips, H3 Flex FL2VA 6-step, 832x448x124 at 24 fps, seed 20261202; 60.5 GPU min. Codex: 9 sheets and plates,
  20 stills, 1 named-fault redraw (S19 ghosts generic; redraw kept with Tonnage still generic). Audio: 3 music_v2 cues,
  each exactly its plan length (17.0 / 26.0 / 10.6 s); 15 eleven_v3 lines on stock voices (voice slots full 30/30);
  11 effects; mix -14.7 LUFS integrated. Speech-to-text over the animatic mix heard 14 of 15 lines; the one lost line
  sat 0.3 s before a press-slam effect and was moved ahead of it.
- Combat beats (S12, S14-S17) animated as briefed on the first take; the weakest were S04 (busy wide shot, near static
  in two prompt versions), S06 (look-up not performed) and S19 (ghosts multiply into a crowd).

## Leads from the seam (not from the source)

- **Colour rules that name subjects summon them in a video model.** The still look block carried role-assigned colour
  rules naming police, ghosts and fire. Passed unchanged into the clip prompt, the empty-of-figures shot S05 erupted
  fire and teal ghost figures one second in; the same seed with a per-shot block naming only in-frame colours held
  (n=1 pair; S06, which has Rivet in frame, did not misfire under the full block). Bears on
  visual-style-locking/style-block-restated-every-call, which says restate the FULL block into motion: this would
  scope that sentence (a rewrite, so it does not auto-accept). Return condition: a second pair on another shot with
  no figure anchor, or the operator's read of the S05 pair.
- **Clip time moved 2.6x inside one sitting with no graph change.** S01-S11 took 262-317 s each, S12-S21 101-106 s,
  same ComfyUI 0.42.1, same model and graph (checked against the 6-step b.json). Not diagnosed (launch flag, power or
  display state are the candidates). Return condition: a run that logs launch flags and power state beside clip time.

## Style board (operator request, same session)

20 Codex frames of S16, 10 art styles and 10 cinematic directions, on a private artifact with a db store for the
operator's shortlist; overnight the shortlist renders the rampage S14-S17. Read before shortlisting: the art styles
spread wide (A09 pixel art missed, came back painted); 8 of the 10 cinematic directions converged on one photoreal
night look (B03 neon and B07 sodium the exceptions) - the corpus's default-look attractor, observed.
