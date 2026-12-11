---
source: "youtube:ORuSQ0Fui-A"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=ORuSQ0Fui-A
title: "The AI Film Workflow No One is Talking About...Yet"
author: "Theoretically Media"
words: 4401
extracted: 46
accepted: 0
declined: 0
leads: 5
already_covered: 21
untriaged: 1
currency: 6
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 0
run_id: identity-continuity-finished-shorts
siblings: 3
rescan_when: "the operator's verdict on shift-replica-vpc-seven-cut-fight, which unblocks the held composite arm shift-replica-icfs-composite-take-mix; or that arm's verdict; or 8 weeks elapse (2027-02-05)"
---

# Theoretically Media, Dragon Blue breakdown, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `identity-continuity-finished-shorts` (four videos, three voices: this one,
Backlash's one-minute film, and two AI Video School breakdowns, Discarded Companion and Jetty Tsunami, which are one
voice). A first-party postmortem of the author's own finished 4-minute short. Two halves: a promotional tool tour
(5:02-9:07, affiliate and partner links) and an honest operating half (12:26-19:38) that names how many generations
each scene took and which errors shipped. Only the operating half yielded. Expected yield for this class: one or two
rules with conditions, mostly corroboration from practice. Cloud models throughout, so settings are leads.

Transcript only (auto captions, 4,401 words). The film itself was not watched: every visual claim (body morph, prop
flips, respawning extras) is the author's description of his own film. On-screen prompts and the newsletter's prompt
templates were not read (the 12-10 decision that prompt templates show no edge stands).

**Answer to the cluster question.** Identity held across cuts; state did not. A cast of four, a curated pool of
selected stills per character and scene, and several stills per video shot as multi-image references kept faces and
wardrobe (he reports no identity drift). Every error he admits shipping is a state that no reference carries: a
flamethrower that flips sides, a sword sheathed one shot after the fight, extras who respawn inside a fight, a victim
"fine" after a decapitating blow, a character leaving the car on the wrong side. Several of them come from building
one beat out of the best moments of several independent generations.

**Outcome.** Nothing lands. The take-mix row (row 1) now has three independent voices across the two sibling clusters
of this plan, and it still scores +1: an acceptance amendment from practitioners' prose, judged at the cut. It is held
behind the seven-cut fight verdict as one CPU composite arm, merged with Lennard Smith's sub-shot mix
(`2026-12-11-lennard-smith-bone-throne-breakdown`, row 1), whose return condition ("a second independent voice states
shot-level selection inside a multi-shot clip") this cluster has now met.

## Verification of the miner's report

- **Transcript, lander re-read** at every cited block: c20/c21 (lines near [13:19]-[13:53], "find the best moments
  from each generation and then edit them together"), c22 ("four generations in total", "a bit of a puzzle to put
  together", [13:53]-[15:10]), c24 ("these characters just kind of keep respawning", [14:18]), c25 (the head-lop, "I'm
  fine", rotoscope "wasn't worth it", [14:18]-[14:45]), c23 ("very rarely does anybody even notice", [14:45]), c30/c31
  (the "slight hiccup" and the 107 % scale, [16:10]-[16:50]), c32 ("put a cutaway in to hide it", [16:50]), c38/c39
  (flamethrower flips, sword sheathed, [19:00]-[19:15]), c42 (85 generated, 32 used) and c45 (budgets) confirmed word
  for word. 12 of 46 catalogue rows checked (26 %).
- **Arithmetic, recomputed:** 85/32 = 2.656 generations per used shot; 85+50+17+10+25 = 187 dollars; the studio
  estimate's parts 35k+180k+70k+65k = 350k hold; the indie estimate's parts 3,000+18,500+8,500 = 30,000 against a
  stated 35,000. The miner was right on all four.
- **Gravitone seam, re-read at `19c89737`:** `lib/producers/productionCut.ts:100-103` (`takes: readonly string[]`),
  `:138-145` (each take resolved to its whole video and whole `durationS`), `packages/producers/src/production-cut/define.ts:32`
  (`cutTakeSchema = { takeId, video, durationS }`), `lib/producers/productionCutActs.ts:82-84` (`trailerEdit` writes
  `{ id, gainDb, fadeOut }`, no window), `pipeline/trailer/cut.mts:6,33` (the craft script already takes `in`/`out`
  per scene). The miner's seam S1 is exact.

**Changed from the miner:** row 1's corroboration. The miner had one voice; the lander found two more (AI Video
School, Jetty Tsunami [05:35]-[06:01]: "I want this shot from this clip and this shot from this clip", and Lennard
Smith in the sibling cluster). The score moves from 0 to +1, not to the bar: the voices are prose, the shipped films
count as practice (R 1, not 0), and the rule is judged by watching a cut.

## Catalogue

Defect classes A-O from the discovery ledger `our-bugs.md`. "Today" is gravitone (`gv:`) or this registry (`ar:`).

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| c01 | One film-emulation grade over the whole finished cut | [00:52] | L | `gv:pipeline/music-clip/CRAFT.md` one post chain | covered |
| c02 | Video shots made through a multi-image reference mode (several stills plus a prompt) | [12:37] | A | H3 ref2v route | covered |
| c03 | One tool per stage: still, video, prompt assistant, editor, upscaler | [05:02]-[05:36] | - | same split | covered |
| c04 | Assistant keeps a project folder of refs, scene folders, templates, tracker | [05:36]-[07:03] | M | shift and run folders | not ours (organisation) |
| c05 | A blocked-keyword ledger with substitutes for later prompts | [06:13]-[06:38] | - | no content filter locally | not ours |
| c06 | Degrading assistant context: write a handoff prompt, restart | [07:29]-[07:54] | - | shift handoffs | covered (not media) |
| c07 | Agent canvas briefed with text, labelled character shots and the whole script before stills | [08:45]-[09:10] | M | board-first keyframes | covered |
| c08 | Name a character by a stable label, not by a prop she lacks in this film | [08:58] | A | identity block naming | covered (`identity-split-from-state`) |
| c09 | Spray-and-select: stills by volume, winners into a selects pool | [09:20]-[10:28] | A, L | board-first with picks | covered |
| c10 | The still model pulled a strongly associated real face into a character | [09:37] | A | no stray-likeness check | lead (n = 1) |
| c11 | 2x2 grids cropped by hand | [09:50]-[10:02] | - | single-image requests | not ours |
| c12 | Assistant drafts per-scene prompt ideas from the script | [10:02]-[10:10] | M | board prompts | covered |
| c13 | Cast kept to four characters | [10:10] | A, I | casts of 4-5 fail on voice fit | lead (cast size as a budget) |
| c14 | Shots labelled on the canvas; agent resolves which is meant | [10:40]-[10:54] | M | panel ids | covered |
| c15 | Colour progression across segments: blue, amber, red, cold steel | [10:54]-[11:13] | L, M | one palette per production | lead (colour script) |
| c16 | The still model holds a character but not a room; rerolls until "roughly consistent" | [11:13]-[11:40] | F | blockout plus reprojected master paintings | covered (ours stronger) |
| c17 | One designed hero moment per segment | [11:46]-[11:55] | M | hero take first | covered |
| c18 | About 400 still generations at 2x2, 2K tier | [11:55]-[12:12] | - | - | currency |
| c19 | Most video shots land in one or two generations | [13:02] | - | about 25 GPU min a retake | currency |
| c20 | Mundane blocking failed most: car exit on the wrong side, into the front seat, a body morph | [13:19]-[13:45] | H, G | blockout and staging rules | covered (incident) |
| c21 | Fix for c20: take the best moments of each generation and cut them together | [13:45]-[13:53] | G, H | **the production cut door takes whole takes** (`gv:productionCut.ts:100-103`); craft script allows windows | **held** (row 1, builder spec S1) |
| c22 | Fight 1 = four generations cut together "as a puzzle" | [13:53]-[15:10] | H, C | seven-cut fight replica: three outputs, verdict owed | **held** (row 1, composite arm) |
| c23 | Fast action hides body morph | [14:45]-[15:05] | G | operator watches at speed and finds defects | not ours (refuted for our bar) |
| c24 | Extras respawn inside one fight generation | [14:18]-[14:25] | D | strays open | not ours (no fix offered) |
| c25 | A fatal hit leaves the victim fine; rotoscoping judged not worth it | [14:25]-[14:45] | D, H | masked repair untried (blocker 8) | not ours |
| c26 | A one-take attempt opened doors unbidden and added a fighter | [15:10]-[15:35] | D, F | - | covered as a defect, no route |
| c27 | Land a hero frame by generating "10 seconds before" it | [15:35]-[15:55] | H, C | end-anchored hero take; `ar:generated-shot-sourcing` | covered |
| c28 | Extend from that clip for the rest of the one-take | [15:55]-[16:00] | C | chains dropped 11-19 for H3 | not ours (operator decision) |
| c29 | Prompting in another language passes a gore filter | [16:00]-[16:10] | - | no filter | not ours |
| c30 | Every extension join hitches, even on the best cloud model | [16:10]-[16:16] | C | independent shots, hard cuts | covered (practice for the 11-19 decision) |
| c31 | Join fix: scale the extension to 107 % plus dissolves | [16:16]-[16:50] | C | absent | lead (one join, one model, by his own words) |
| c32 | "Best bet": a cutaway to hide the join | [16:50]-[16:55] | C | `ar:scene-grammar-progression` cutaway insert; no cutaway panel kind in boards | covered; application gap (spec S2) |
| c33 | Prompt language sets the spoken language | [17:16]-[17:29] | I | dialogue by reference audio | not ours |
| c34 | Boss office: 3 generations, 4 moderation refusals, one on the vendor's own still | [17:29]-[18:07] | - | no moderation | currency, not ours |
| c35 | Subtitles placed in the edit | [18:21]-[18:32] | O | text in the edit layer | covered |
| c36 | Music generated separately and laid under | [18:32] | J, K | bed in the cut request | covered |
| c37 | Dialogue through a speech enhancer; diegetic effects from generations kept | [18:40]-[18:57] | J, I | native sound kept; no enhance step | lead |
| c38 | A prop's orientation flips between shots | [19:00]-[19:05] | A, E | persistent state as its own reference (`ar:identity-split-from-state`) | covered (incident) |
| c39 | A sword sheathed one shot after the fight | [19:05]-[19:15] | E | same rule; no per-shot state ledger in boards | covered (incident) |
| c40 | Errors shipped knowingly | [19:15]-[19:24] | - | verdict pages | not ours (a stance) |
| c41 | A viewer-flagged "error" was right for the world's convention | [19:24]-[19:40] | M | - | not ours |
| c42 | 85 video generations, 32 used | [19:50]-[20:00] | - | recomputed 2.656 | currency |
| c43 | About 187 dollars, video price assumed | [20:00]-[21:15] | - | recomputed | currency |
| c44 | Two working days, one person | [19:38]-[19:50] | - | - | currency |
| c45 | Assistant-estimated live-action budgets, 350k and "35k" | [21:19]-[22:05] | - | the indie parts sum to 30k | not ours (does not sum as stated) |
| c46 | Upscale the finished shots last | [05:30], [20:55] | L | x2 upscale default | covered |

Totals: 46 rows. Held 2 (c21, c22, one row), covered 21, lead 5, currency 6, not ours 12.

## Convergence across the cluster

- **Take mix (row 1): three voices.** This film (fragments of four fight generations), AI Video School's Jetty Tsunami
  (multi-shot generations as a shoot, "this shot from this clip and this shot from this clip", [05:09]-[06:01]) and
  Lennard Smith (sibling cluster, re-run a multi-shot prompt, select per sub-shot). They disagree on one point that
  matters: Lennard joins takes only at the generation's own cuts, where framings match; this film joins fragments
  inside a fast action and ships the state errors that predicts. AI Video School's Discarded Companion adds the
  cheapest case, a single take cut out early before the face goes wrong ([10:38]).
- **State, not identity.** The prop-state errors (c38, c39) agree with Backlash's vanished grill food (its B19) and the
  object morphs of Discarded Companion (its c16). None of the three offers a fix; all are class E, open.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | For a beat no single take gets right, render several takes and cut the clean stretch of each; independent takes share references but not state, so the cut lands where nothing stateful changes, or at the generation's own cut | partial | 1 (amendment, generated-shot-sourcing "Acceptance and economics") +1 convergence / 1 (prose; shipped films count as practice) / 1 = **+1** | **held**: CPU composite arm behind the seven-cut verdict |
| 2 | An extension join hitches even on a frontier model; a cutaway covers it | - | - | covered (scene-grammar-progression, generated-shot-sourcing); the 107 % is a lead |
| 3 | Generate backwards from a hero frame | - | - | covered |
| 4 | Prop state and orientation are not carried by references | - | - | covered (identity-split-from-state); the shipped errors are practice for it |
| 5 | Colour progression across story segments | thin | 2/2/1 = 0 | lead |
| 6 | A still model leaks a strongly associated real face | thin | 1/2/1 | lead |
| 7 | Speech-enhance generated dialogue, keep diegetic sound | thin | 1/2/1 | lead |
| 8 | Fast action hides deformation | - | - | refuted for our bar by our own watch evidence |
| 9 | 2.66 generations per used shot, about 187 dollars, two days | - | - | currency, recomputed |

auto=0/1/0, fp=0 (the miner accepted nothing).

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blockers 2, 3, 8 (G, H, D): S1, in/out points at the production cut door (row 1).**
- `gv:lib/producers/productionCut.ts:100-103`: `takes` becomes `{ takeId, inS?, outS? }[]`; `:138-145` carries the
  window; `gv:packages/producers/src/production-cut/define.ts:32` adds optional `inS`/`outS` to `cutTakeSchema`, with
  `durationS = outS - inS`; `gv:lib/producers/productionCutActs.ts:82-84` writes `in`/`out` into each scene, which
  `gv:pipeline/trailer/cut.mts:6,33` already honours. A take id may appear twice, which is how a composite of two takes
  of one beat is written. The dub timing sums `durationS` already, so it follows.
- Smallest change: about 15 lines and a test that a windowed take yields a scene with `in`/`out`.
- Full-video measure: on the next production cut through the door, the count of takes rejected whole for one local
  defect, the seconds of accepted picture per GPU minute, and at the watch the deformation or stray moments the
  operator names. Build only after the composite arm's verdict, since the arm decides whether composites are wanted.

**Blocker 4 (C): S2, cutaway panels on the board.** `gv:lib/producers/production.ts:166-171` has beat panels only. A
board-prompt line asking for two or three world-detail panels per scene marked as cutaways the cut may drop between
any two takes. No code. Measure: seams the operator names at the watch with and without banked cutaways. Low value:
the corpus already says it.

## Held proof

`shift-replica-icfs-composite-take-mix` (CPU, banked with `blockedOn` the seven-cut verdict): arm C of the seven-cut
fight, the cleanest stretch per shot across the three existing outputs, hard cuts at the plan's cut times, judged at
the final clip beside the existing arms. Merges this note's row 1 with Lennard Smith's builder spec A1.

## Leads (return conditions)

- c15 colour script: when a production plans more than three story segments with distinct moods.
- c10 association leak: when a stray likeness appears in our stills.
- c31 the 107 % join scale: only if chains return (they were dropped 11-19).
- c13 cast of four, c37 speech enhance: when a cast or a dialogue mix fails for the reason they name.

## Untriaged

- c05, c29, c33: content-filter and prompt-language workarounds; nothing on our stack to apply them to.

## Not read

The film's pictures, the on-screen prompts and the newsletter templates.
