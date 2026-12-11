---
source: "github:imagineVid/Awesome-wan-3-0-prompts-and-skills @ 6d6a5a27"
kind: vendor repository (a prompt collection in an awesome-list's clothes)
url: https://github.com/imagineVid/Awesome-wan-3-0-prompts-and-skills
title: "Awesome Wan 3.0 Video Prompts & Skills, read for multi-cut screen direction inside one generation"
author: "ImagineVid (vendor curator); the one case that counts is an independent creator's own prompt"
words: 3717
extracted: 13
accepted: 0
declined: 0
leads: 4
already_covered: 7
untriaged: 0
currency: 1
held: 2
dispatched: 0
applied: 0
shipped: 0
fetches: 5
run_id: video-prompt-collections
siblings: 3
rescan_when: "the collection adds cases whose prompt_source is a verbatim creator prompt, or Wan 3.0 weights are published; or 8 weeks elapse (2027-02-04)"
---

# Awesome Wan 3.0 prompts, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `video-prompt-collections`. The question: does a curated
video-prompt collection carry anything video-specific (camera paths, shot pacing, screen direction
across cuts inside one generation) that the corpus lacks, beyond still-style wording?

A vendor funnel: 7 cases, each ending in a link to the vendor's generator. There are no skills despite
the name. The LICENSE grants CC BY 4.0 for the vendor's own text and code, and excludes third-party
prompt text, creator names, images and videos. Nothing was copied: every design below is in our own
words. Nothing in the clone was run. `words` is the English README. A miner read the operating docs,
the scorer and all 7 data entries. The lander re-read the scorer, the data, the licence and case #2,
and recomputed the scores with its own script outside the clone.

**Result: one currency row lands; nothing in the upper layers.** One replica and one method proposal
are held, 4 leads, 7 catches.

## Boundary finding: a prompt beside a clip is not the prompt that made it

The README promises that every case keeps the "full reusable prompt" and a playable result, and that
showcase-only posts are excluded. The data says otherwise. All 7 canonical prompts carry a provenance
value containing `rewritten`, so every prompt the catalogue leads with is the curator's text. The
clip's creator's own prompt is in the tree for 1 case (#2, collapsed under the curator's brief), points
off-tree to a prompt-channel post for 1 (#1, not fetched), and does not exist for 5. Five clips come
from vendors, platforms or demo reposts. The README's own "What is" section and the policy do admit
"labeled reconstructions", so the collection contradicts itself, and the data side is the true one.

The gate does not check the pair either. Any provenance containing `rewritten` passes the hard gate and
earns +15. Recomputed: once the hard gates pass, the lowest score is 51 (a rewritten prompt of 10-29
characters, no engagement), which is above the reject line of 45, so **the score can no longer refuse
an entry**. It can only send one to review. The miner gave the floor as 60, which holds from 30
characters up. The 7 entries score 76-101 against an accept bar of 55. "Verified Cases 7" and
"Editorial pick 4" recompute (7 entries, 4 featured).

**The one real case.** An independent creator's seven-shot 2D cel fight. Fetched: the post compares one
prompt across Wan 3.0, Seedance 2.0 and Seedance 2.5 (3 clips, 15.02, 15.05 and 15.07 s), and says the
prompt is in the replies. The text does not say which clip is which model, so "clip 1 is Wan" is an
inference from title order, made by both the curator and the miner. The post carries a creator-programme
tag of the Seedance vendor's platform, so the comparison was made inside a rival vendor's programme.
Read it as one creator's demonstration, not as a neutral benchmark.

What the creator's prompt does that the catalogue's version drops (described, not quoted): it fixes the
camera on one named side of a compass axis, ties screen-left and screen-right to that axis, and numbers
every crossing motion (a throw, two sweeps, the final thrust) with its direction in world and in screen
terms and the shot it happens in. It also names the shot where a wound appears and the shots it
persists through, gives each of the 7 shots a duration (summing to 15 s), and drops all sound for a
half-beat before the final impact.

## Triage

Accept bar +3 (/intake Phase 5). Currency runs under the corroboration table. Render-bound rows wait for
the operator's verdict. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Read | Outcome |
| --- | --- | --- | --- | --- |
| 1 | Fix the camera's side to a named axis and give every crossing motion a numbered direction in screen terms, tied to its shot | 1/2/1 | partial | **lead**, carried by the replica. `scene-grammar-progression` owns axis discipline and gaze direction but says nothing on the direction of moving objects or strikes. Render-bound, one creator |
| 2 | Lock the shot count | - | likely catch | covered: `generated-shot-sourcing` beat floor; the H3 cut format numbers each shot |
| 3 | Continuity across in-clip cuts only progresses: name the shot where a mark appears and the shots it persists through | 1/2/1 | partial | **lead**. `identity-split-from-state` switches a variant sheet between separate takes; inside one multi-cut generation the references ride every step, so the carrier would be a per-cut guide frame. Render-bound |
| 4 | Per-shot durations that sum to the clip | - | likely catch | covered: beat floor |
| 5 | Silence for a half-beat before the impact, then one boom | - | likely catch | covered: `dynamic-reset`, `trailer-punctuation-grammar`. Whether native audio obeys it inside one generation is judged in the replica |
| 6 | Fast cel action briefed as key poses, smears and impact frames, never continuous travel | 1/2/1 | thin | **lead** (wording; the 12-10 template A/B is the prior) |
| 7 | Reference roles: identity, location, voice | - | likely catch | covered: `reference-role-map`. That case is a reconstruction anyway |
| 8 | Beats timed as ranges | - | likely catch | covered, with a transfer warning: the local H3 format times cuts only and forbids ranges |
| 9 | Cut only when the story beat changes | - | likely catch | covered: `scene-grammar-progression` |
| 10 | Before replicating from a collection, check that the clip's creator wrote the prompt | 1/0/1 | real gap, one run | **held** at +1. See below |
| 11 | A same-prompt multi-model post is a free falsifier: watch it before rendering | 1/2/1 | partial | **lead**, folded into the replica brief |
| 12 | Wan 3.0: 30 s in one pass, multimodal inputs | 1/0/1 | currency | **landed** in `process--generated-shot-sourcing` (corroboration table, vendor primary opened) |
| 13 | A shot-template slot list | - | likely catch | covered; the 12-10 A/B found templates no better than native prompting |

**Row 10, held.** The miner proposed it as a bullet in this registry's
`.claude/skills/shift/references/replication.md` §1, plus a prompt-collection sub-class in
`.claude/skills/intake/references/source-classes.md`. Scored: GAIN 1 (a boundary case for a rule that
assumes a prompt shown beside a clip produced it), no convergence, RISK 0 (tree opened, scores
recomputed): +1. The sibling Hailuo list fails differently, because it has no clip at all, and the 12-10
image-prompt mirror counted its verbatim creator prompts but did not choose a replica by them. Even with
both as voices it would reach +2. A method edit from one run is a lesson until three runs confirm it
(/intake Phase 11), so it went to the shift skill's lessons and the reference was left unchanged.
Measured on this source: 7 replica candidates by "prompt and clip shown", 1 after the check. Return: a
later run finds a banked replica built from a curator's reconstruction, or the check changes a replica
pick again.

**Row 12, landed.** The miner held it because release status and weights were unknown. Opened in-run:
the vendor's beta post (2026-08-07: up to 30 s, double the prior 15 s; text, image, video and audio
inputs plus documents), a ComfyUI partner post (2026-08-25: 2-30 s in one pass, 480p-1080p, audio that
can be switched off, API templates), and the vendor's Hugging Face model list (nothing past the 2.2 line).
The seam hunt found a second fact on the same table: its Wan 2.6 / 2.7 row says "open family", and the
vendor's org publishes no weights for either. That row got a dated note rather than a rewrite. The
miner's "early access about 07-31 to 08-05" was the creator's pre-release access; the vendor's public beta
began 2026-08-06 or 07.

## Replica, held: `shift-replica-vpc-seven-cut-fight`

The plan's candidate stands. The creator's prompt uses no Wan-only control: it is prose with shot labels,
and the local H3 format has a native counterpart in `[Shot N] At 00:0S.SSS, the camera cuts to`. The scene
is an original one of the same kind and difficulty: two fighters of mismatched size, 2D cel, a fixed
camera side, four crossing motions, a rising orbit, an eye close-up, a wound that persists, and a silence
drop before the impact. None of the creator's characters, setting, colours or wording is used.

**Two arms, at the final clip.** (a) Board-first per cut, the route the operator closed positive on
2026-11-20: 7 first-and-last-frame clips from the same 14 boards, cut in the edit. (b) One generation on
the first-and-last-frame Flex route: the first board, the last board, and 7 timed `[Shot N]` blocks that
state the screen direction. The operator's decision is not reopened: (a) is the standing route, and the
row asks only whether (b) can match it for short action.

**The pinned-keyframe arm was dropped.** A reference-mode generation with every cut's board pinned by a
guide would decide one more thing: whether pins rescue a failed (b). At this length it cannot decide it
cleanly. Reference-mode turbo takes returned held frames at 192 frames and not at 158 or fewer (gravitone
`pipeline/production-shots.py` docstring), and this clip is about 362 frames, so a failure would mix
length with direction. Return: if (b) delivers its cuts but loses screen direction while (a) holds it, a
follow-up row pins the boards in two halves of 158 frames or fewer.

**Known risks, written into the brief.** The first-and-last-frame route "generally favors a single shot"
(MiniMax's prompt guide); the node's maximum length is unrecorded, so 362 frames may fall back to 345;
the rising orbit (shot 4) is how a camera crosses the line; and an eye close-up with no side (shot 6) is
followed by a wide (shot 7). Before any GPU time, the creator's own three-model post is watched (link only,
never an input). If direction already breaks on the frontier models, that predicts H3.

`render.use`: gravitone productions' multi-cut action. A win for (b) gives short action sequences of up
to about 7 cuts a one-generation route beside board-first; a loss closes the question.

**State 2026-12-11.** Ran to completion: 9 clips, 24.7 of 90 GPU min, stop rule not triggered (arm B
matched 5 and 6 of the 6 asked cut times). Nothing proven. The operator's watch is the verdict; details
in the backlog row's `checked`.

## Builder specs

None. The miner's lexical "every crossing motion states its screen direction" lint has a home in
gravitone (`pipeline/foundry/scene_lint.py`, `lint_shots`), but only a demo and the selftest call it.
The production route runs no shot-list lint, so there is no wired seam. Return: the replica shows
direction flips as the failure, and a production route gains a shot-list check.

## Leads

- **Per-motion screen direction** (row 1) and **continuity inside one generation** (row 3): return on
  the replica's verdict.
- **Cel action as key poses and smears** (row 6): return when a cel production on H3 shows interpolated
  travel as its failure.
- **Same-prompt comparison posts** (row 11): return when a second replica source carries one, and
  watching it changed a decision before rendering.
