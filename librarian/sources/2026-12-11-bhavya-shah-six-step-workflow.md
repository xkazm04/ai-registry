---
source: "youtube:yW6QFFrdsI8"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=yW6QFFrdsI8
title: "How I Make Realistic AI Films (Without Wasting Credits)"
author: "The Bhavya Shah"
words: 1695
extracted: 35
accepted: 0
declined: 0
leads: 4
already_covered: 22
untriaged: 2
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 1
run_id: previz-blocking-to-camera
siblings: 2
rescan_when: "the operator's verdict on shift-replica-vpc-seven-cut-fight (the per-cut repair) or on shift-replica-pbc-blocking-stills-dialogue (the two-pass arm); or the uncaptioned 07:53-09:01 becomes readable; or 8 weeks elapse (2027-02-05)"
---

# The Bhavya Shah, six-step realistic AI film workflow, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `previz-blocking-to-camera`. Same channel as
`2026-12-11-bhavya-shah-dialogue-acting-previz` (the cluster's triage table lives there), so one voice between them;
sibling `2026-12-11-higgsfield-santiago-short-film`. Sponsored (Artlist), no tool comparisons. 563 s, 1,695 words of
captions, all read. 07:53-09:01 (the finished film and the promised "2 important things") has no captions; the prompt
and shot table on screen were not readable. Despite the cluster theme it has no previz, 3D or 180-degree content. The
attached PJ Ace thread #1 was read by the miner as a summary and re-opened by the lander (see the sibling note).

**Outcome.** Nothing lands. The one rule not in knowledge is the repair: when the last cut of a multi-shot request
broke, he re-briefed that cut alone (4 s instead of 15 s) and cut it in. Our seven-cut fight failed the same way (no
throw in its last cut, both seeds), and the single-cut take that would repair it already exists. That splice is held
behind the seven-cut verdict the operator owes; it adds no row, because the held composite arm
`shift-replica-icfs-composite-take-mix` already cuts B up to S7 and takes A-S7, which is this repair. PJ #1's two-pass,
no-3D blocking is arm b of the cluster replica `shift-replica-pbc-blocking-stills-dialogue`. PJ #1's cast lock goes
into that replica's prompts as method.

## Verification

- **Transcript, lander re-read (6 of 35 rows):** Y1 (a 20-word story locks subject, time, location; the action names
  the props, [00:55]), Y11 ("if you let AI decide the entire performance... very bland"; brow tension, tears, nose, lip,
  [05:18]), Y14 ("I always write 'no music'", [07:02]), Y15 (up to 30 s allowed, "a maximum of 5 shots, or 15 seconds,
  at a time", [07:02]), Y17 (shots 1-4 good, shot 5 the bag changed, "falling like a doll", [07:28]), Y18 (remove shots
  1-4, shot 5 becomes shot 1, adjust timestamps, "15 seconds into 4 seconds", [07:28]-[07:53]). All hold.
- **PJ #1, lander fetch:** P1 (first pass locks "where everyone is", second pass from its screenshots, often one pass
  is enough), P2 ("We didn't do any 3D workflows for this film"), P6 ("CAST LOCK, ABSOLUTE: ONLY TWO PEOPLE"), P7
  ("Geography never flips"). Confirmed. 10 of 35 rows checked in all (29 %).
- **Our numbers, recomputed** from `.ai/shift/replicas/shift-replica-vpc-seven-cut-fight/results.jsonl` (execution end
  minus start): A-S7 90.654 s, B seed 1 514.579 s, B seed 2 520.801 s; the single-cut repair costs 17.6 % and 17.4 %
  of a whole re-roll (5.7x cheaper). As the miner stated. RESULT.md:31 confirms S7 shows no throw.

**Changed from the miner:** C1 (repair at the cut) re-scored 2/1/2 (+1) to 1/1/1 (0): an extra row in the
defect-extent table of `partial-regeneration-seams`, whose principle (kept material is referenced, a re-roll resamples
everything) already covers it, is a boundary case; our data measures cost, not whether the joint reads. Its CPU splice
is not banked as a new row, since the held composite arm already contains it. C3 (two passes) keeps its test, folded
into the cluster replica as arm b with the miner's own guard (pass-2 frames go in as the frame-0 guide after a Codex
reframe, never as a picture ref, because a plate among the refs owns the view: `gv:pipeline/production-shots.py:24`;
the miner cites `:22`).

## Catalogue

`gv:` = gravitone-gcloud at `19c89737`. "checked" = re-read by the lander.

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| Y1 | One ~20-word story: subject, action, location, time; the action names the props (checked) | 00:55 | M | logline step; gv scout beats | covered |
| Y2 | Prop sheet for every prop the subject handles | 01:08-01:49 | E | `approved-reference-sheet`, `reference-role-map` | covered |
| Y3 | Character sheet: portrait first, then front and back full-body from it, assembled by hand | 01:56-02:15 | A | `approved-reference-sheet` | covered |
| Y4 | Sheets at 16:9 4K | 01:49 | - | tool setting, sponsored | not ours |
| Y5 | Shot breakdown before spending: what happens, start and end, size | 02:15-02:49 | M, K | gv `lib/frames/shotTypes.ts`; scene grammar | covered |
| Y6 | Global decisions vs per-shot ones | 02:49, 04:51 | L | gv `shotPrompt.ts` StyleBlock per shot; style-is-restated law | covered |
| Y7 | Name the camera body | 03:01 | L | `lens-effect-language` | covered |
| Y8 | Depth of field chosen by story (f/2.8 for micro-expressions; deep for multi-character and action) | 03:07-03:34 | L, B | `lens-effect-language` | covered |
| Y9 | Lighting as three questions (sources and place, quality, colour), then background level | 03:34-04:26 | L | `lighting-as-dramatic-instrument` | covered |
| Y10 | Grade follows the character's point of view | 04:26-04:51 | L | `genre-visual-contracts` | covered |
| Y11 | Performance: the feeling and its reason, plus named facial physiology (checked) | 04:51-05:33 | G, L | body beats only; micro-expression line closed 12-11 | lead (row 9), below the reopen bar |
| Y12 | Camera move motivated: more shake in the in-air shots to sell speed | 05:39-06:11 | F, G | `movement-motivation` carriage texture | covered |
| Y13 | Prompt order: story, tagged refs with roles, global look, timed shots, sound | 06:11-07:02 | A, F, L | gv H3 structured format; `reference-role-map` | covered |
| Y14 | Sound section always "no music", rough effects listed (checked) | 07:02 | J | seven-cut graphs carry silence for music | covered |
| Y15 | Cap a multi-shot request at 5 shots / 15 s though 30 s is allowed (checked) | 07:02-07:28 | C, H | `generated-shot-sourcing` caps; our B ran 7 cuts in 15.08 s | lead (row 8) |
| Y16 | Draft at 720p | 07:28 | cost | `resolution-as-stage-property` | covered |
| Y17 | Shots 1-4 good, shot 5 broke: bag changed, body limp, no wind reaction (checked) | 07:28 | E, G | same locus as our seven-cut S7 | evidence for row 7 |
| Y18 | Fix only the failing shot: renumber it as shot 1, rebase timestamps, add the correction, 4 s instead of 15 (checked) | 07:44-07:53 | C, H, cost | `partial-regeneration-seams` lacks the in-clip-cut row; gv has no multi-cut job | held (row 7), behind the seven-cut verdict |
| Y19 | Watch with sound before judging | 07:53 | J | compare at the final clip | covered |
| Y20 | Control composition, framing, pose (end card) | 09:01 | F | no content | not ours |
| Y21 | LLM writes sheet prompts, then the image model renders | 01:22-01:49 | - | Codex image_gen | not ours |
| P1 | Two passes: wide animation locks positions, then closer coverage from its screenshots; often one pass suffices (checked) | PJ #1 | C, F, M | Halvorn grey-box per shot | test: replica arm b |
| P2 | This film used no 3D (checked) | PJ #1 | - | grey-box first in Halvorn and the cluster row | test: replica arm b |
| P3 | 21:9 location plates with anamorphic words shape the look | PJ #1 | L, F | plate owns the view on H3 | covered, conflicts with P1 as a picture ref |
| P4 | ~30 s sequences per prompt (8 shots / 28 s; 11 cuts / 28 s) | PJ #1 | C | B ran 7 cuts / 15 s | lead, against Y15 |
| P5 | Each reference gets a role; no reference is ever a shot | PJ #1 | D | `reference-role-map` step 4 | covered |
| P6 | Cast lock: only N people in the scene (checked) | PJ #1 | D, A | absent in knowledge and in gv `shotPrompt.ts:185` | lead (row 3), method in the replica |
| P7 | Geography lock: travel direction never flips (checked) | PJ #1 | C, F | axis discipline; gv `shotReview.ts` flip check | covered |
| P8 | Prop and costume locks (one bracelet on a named wrist; goggles off until a named shot) | PJ #1 | E, A | `performance-direction` step 5 | covered |
| P9 | Voice lock, fixed line count, no ad-libs | PJ #1 | I | our lines come from a pre-timed track | not ours |
| P10 | Lighting lock: low key, named practicals | PJ #1 | L | `lighting-as-dramatic-instrument` | covered |
| P11 | Landing lock: framings the final frame avoids | PJ #1 | K, F | content not readable | untriaged |
| P12 | One lens for the sequence, handheld only, no zoom, real time | PJ #1 | F | `movement-motivation`, `lens-effect-language` | covered |
| P13 | No music in the sound section | PJ #1 | J | Y14 | covered |
| P14 | Timed beats to a hard cut at the end | PJ #1 | H, K | seven-cut B | covered |

35 rows: covered 22, leads 4, held or test 4, not ours 4, untriaged 1 (P11; the 07:53-09:01 window is the other).

## Apply list (by defect class)

- **Blockers 4 and 3, C/H (seams, beats):** Y17/Y18 per-cut repair, held behind the seven-cut verdict; no gravitone
  seam until a one-generation multi-cut route exists (`gv:pipeline/production-shots.py` already is the one-shot repair
  unit). The composite arm's verdict shows it in a full video: the spliced S7 reads as the same fight at speed.
- **Blockers 4, 6 and 1, C/M/A (positions):** P1/P2 two-pass, replica arm b.
- **Blocker 8, D (strays):** P6 cast lock, a sentence in every replica prompt; builder spec for gravitone waits on that
  replica (a `cast` clause after the subject in `gv:lib/frames/shotPrompt.ts:185` `actionFor`, which needs a cast
  field on the shot). Shown by a stray or doubled figure count per take, by eye, in the finished film.

## Untriaged tail

- 07:53-09:01: the finished film and "2 important things", not captioned; a speech-to-text pass needs a download.
- The on-screen prompt (06:11-07:02) and the shot table.
- PJ #1's exact lock wording beyond the two quotes above; its cost and schedule figures are not checkable and not rules.
