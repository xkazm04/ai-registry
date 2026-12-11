---
source: "youtube:31GR1pXlB1g"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=31GR1pXlB1g
title: "My AI Filmmaking Workflow: Kling, Veo & Nano Banana"
author: "AI Video School"
words: 5762
extracted: 45
accepted: 0
declined: 0
leads: 8
already_covered: 24
untriaged: 2
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 0
run_id: identity-continuity-finished-shorts
siblings: 3
rescan_when: "the operator films the acted takes for the held replica shift-replica-icfs-acted-control-dialogue and it runs, so the union control's face channel on H3 is known; or a second independent voice reports an acted performance driven through a control video; or the operator rules on speech-to-speech of their own read; or 8 weeks elapse (2027-02-05)"
---

# AI Video School, Discarded Companion, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `identity-continuity-finished-shorts` (four videos, three voices; this channel
also made Jetty Tsunami in the same cluster, so the two notes are **one voice** and agree with each other for
nothing). The maker walks the edit timeline of his finished short, scene by scene, with rejected takes beside the kept
ones. Cloud models throughout (two video models, an image model, a voice service), so settings are leads. Expected
yield for this class: reference discipline and take economics, plus the cluster's one route for lifeless motion.

Transcript only (auto captions, 5,762 words, 850 lines). Sheets, takes and on-screen prompts were not seen.

**Outcome.** Nothing lands. The miner's one accept, "drive a body beat with an acted performance as a control video,
registered to the keyframe", dies at the lander's read (**fp=1**): its convergence point rested on our own synthetic
controls (a 3D blockout's depth, a depth-shaded capsule body), which reached "a control owns timing" but not "act it
and register it", and the same voice reports the acted route failing on a crawl in Jetty Tsunami ("I even tried to do
a performance video and it looked weird"). It is render-bound and needs the operator to film the takes, so it is held
as a replica blocked on that filming. The identity rules in this film were already ours.

## Verification of the miner's report

- **Transcript, lander re-read:** c30 ([24:59]-[25:25], "I had to perform the dialogue myself. When you do these motion
  controls, you're going to get a better result if the subject is facing the same way as the character", the images
  laid out as a guide to "which direction I should be facing and my relative placement in the frame"), c13 ([10:38],
  "I cut out of this early because when we go to her face, she has a different look"), c14 (ingredients after a
  failed face, [10:50]), c41 ([33:06], "when she goes past the tree, it forgets what she looks like a little"), c21
  (scale reference, [21:07]), c09 (gaze), c31 (the android delivery, [25:25]-[25:50]). 7 of 45 rows checked (16 %).
- **Gravitone and this registry, re-read:** `gv:pipeline/production-clips.py` header (`control` is "an OpenPose or
  depth-body video at strength 1.0 over the whole schedule") and `:80-86` (`MiniMaxH3FunControlNetApply`, sampler
  `res_multistep`, scheduler `simple`, 4 steps, hardcoded); `gv:.claude/skills/music-clip/LESSONS.md` film 5 bullets
  (the skeleton fitted 50 px high on the hips made her "too tall"; the depth-shaded capsule body kept whole arms and a
  real 360-degree spin where the skeleton folded them; one seed each); Halvorn RESULT (shot 4 at 480x864: depth seeds
  heel stop at local 18 and 19, Spearman 0.975 and 0.966; no-depth "missed its frame"; final 0.958). All as the miner
  quoted. Two facts the miner did not weigh: the same LESSONS file records the operator stopping film 5's controlled
  chain as "not worthy" for its retakes, and the Halvorn film stopped at stage 4 with its verdict still owed.
- **ComfyUI nodes for footage to control:** taken from the miner's folder listing, not re-listed: the core ships body,
  pose and depth nodes; only the depth and background-removal weights are on disk. **Unverified by the lander.**

## Catalogue

Defect classes A-O from `our-bugs.md`. `gv:` = gravitone at `19c89737`.

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| c01 | Character sheet built from frames of liked takes: back, front, face, profile, three-quarter | [00:56]-[01:47] | A | sheets; figure cut from a take's own frame | covered |
| c02 | Tell the image model the board is "multiple angles of the same character" | [01:40]-[01:47] | A, D | reference words per ref | covered (`reference-role-map`) |
| c03 | A second character derived from the first sheet, sharing its design | [01:47]-[02:12] | M | - | not ours (story device) |
| c04 | Empty plate by removing the character, then plate as start and original as end: an entrance on an identical set | [06:41]-[06:57], [23:14]-[23:39] | C, F | head-and-tail guides | covered (`generated-shot-sourcing` rung 3) |
| c05 | Repair a too-human face at the still with the sheet, then a separate eye edit | [03:29]-[04:20] | A, B | board-first stills | covered |
| c06 | Audio words "only environmental and foley sounds" for a model that adds music | [04:47]-[05:13] | J | bed built in the edit | not ours |
| c07 | Three clips chained start to end read as one 23 s take | [05:13]-[05:38] | C | chained H3 dropped 11-19 | not ours (operator decision) |
| c08 | Trim about 10 frames at each chained join | [06:05]-[06:31] | C, K | assembler windows | covered (practice) |
| c09 | The sheet's gaze leaks into every shot; negate it and state a gaze | [07:23]-[07:48] | A | `reference-shows-only-invariants` | covered (practice); converges with Backlash's row 1 mechanism |
| c10 | Cut on motion; enter where the move continues the previous direction | [08:17]-[09:13] | C, K | cuts on the bar grid | covered (`scene-grammar-progression`) |
| c11 | Small sound design on the moves (servo whirs) | [09:13]-[09:45] | J | manual | not ours |
| c12 | Keep a happy accident | [10:11]-[10:38] | - | - | not ours |
| c13 | Cut out of a shot early, before the face goes wrong | [10:38] | A | `assembly.json` windows | covered; practice for the take-mix row (Dragon Blue note, row 1) |
| c14 | Start frame plus sheet held the face better than the start frame alone | [10:50]-[11:04] | A | our default | covered |
| c15 | "Solo", "only one" after a doubled figure | [11:30], [12:22] | D | ghost fix by sampler setting | lead |
| c16 | Objects morph mid-take; discard | [12:48]-[13:14] | E | open | not ours (no fix) |
| c17 | One model's motion more natural than another's | [13:14] | G | - | not ours (vendor comparison) |
| c18 | End-frame-only pull-back landing on a composed reveal | [13:39]-[15:24] | H | end-anchored shot | covered |
| c19 | Gaze motivates a reveal | [15:51]-[16:16] | M, H | beat sheets | covered |
| c20 | A recurring prop gets its own reference | [14:05]-[14:57] | E | refs capped at 3 | covered |
| c21 | Scale reference (character holding the prop); size still varied sometimes | [20:42]-[22:49] | E | absent; 3-ref cap | lead, stills test (row 2) |
| c22 | A new angle edited from one still keeps its background and will not cut; rebuild it | [16:43]-[17:34] | C, F | crops of a kept take share the background on purpose | lead (row 3) |
| c23 | Grain and rain overlays on an inserted clean shot | [17:34]-[18:01] | N, L | one LUT per film | lead |
| c24 | Re-render a take with another sheet and composite the two (a ghost of her former self) | [18:27]-[19:53] | M | absent | lead (story device) |
| c25 | Wardrobe change by adding the garment as a reference | [19:56]-[21:34] | A | outfit sentence | covered |
| c26 | Every prop, wardrobe and location reference in one call | [21:34]-[23:14] | A, E | 3-ref cap | covered; see Backlash row 1 for the cost of a reference the frame does not need |
| c27 | Background physics wrong; accept and pick takes | [21:59] | L | - | not ours |
| c28 | Pre-stage a later beat in the plate | [23:14] | M | - | covered (`approval-reads-forward`) |
| c29 | A one-off wardrobe detail in the first image propagates; fix it in the reference | [24:06]-[24:33] | A | - | covered (`approval-reads-forward`) |
| c30 | **Act the line yourself as the motion input, facing as the character faces and standing where it stands in frame** | [24:59]-[25:25] | G, H | control input exists; controls synthetic only; no footage-to-control step | **held** (row 1) |
| c31 | The delivery register is a directing choice before casting | [25:25]-[26:17] | I | character vocal brief | covered |
| c32 | Speech-to-speech of the maker's own read into a designed voice | [26:17]-[27:07] | I, G | recorded non-goal in gravitone's audio plan | lead (operator's decision) |
| c33 | Keep generated audio's original names | [27:07] | - | API names files | not ours |
| c34 | Converted voice under the acted take, then drive the image with both | [27:07]-[27:59] | I | our dialogue route | covered |
| c35 | Image plus audio talking-head mode for the second speaker | [27:59] | I | audio-driven route | covered |
| c36 | Both characters talk though one should listen; fall back to a close-up | [28:00]-[28:51] | I | listener's lips closed (two-voice route) | covered |
| c37 | Native-audio voice cloned into the video model | [28:51]-[30:08] | I | native speech judged not good enough | not ours |
| c38 | Start-end-return at 10 s so a detour has room | [30:30]-[31:25] | C | - | covered (span is separate from travel) |
| c39 | Use the medium's own trick (a morph) for a memory | [30:30]-[30:58] | M | - | not ours (taste) |
| c40 | A mid-stride start frame helped a walk | [32:16]-[32:41] | G | Halvorn replica | covered in practice |
| c41 | Occlusion resets identity: a foreground tree passes and the face is partly forgotten | [33:06] | A | refs ride every step on H3 | lead (row 4, falsifier scenario) |
| c42 | Turning a held object works better from a slight profile | [33:32] | E | - | lead |
| c43 | Start, end, start again with a slow push-in | [33:32]-[33:58] | C | - | covered |
| c44 | About 1.5 months and about 120 dollars of cloud credit | [34:50]-[35:15] | - | GPU minutes | currency |
| c45 | Many takes per shot, then select | passim | L | our practice | covered |

Totals: 45 rows. Held 1, covered 24, leads 8 (c15, c21, c22, c23, c24, c32, c41, c42), currency 1, not ours 10,
untriaged 2 (below; c03 and c39 counted as not ours).

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | When a beat's life is in the body, act it and feed it as a control video, registered to the keyframe in facing, position and scale | partial | 2 (new section in `performance-direction`) / 3 (prose for the acted half +2; the same voice reports the acted route failing on a crawl +1) / 2 = **-1** | **held, render-bound**: replica `shift-replica-icfs-acted-control-dialogue`, blocked on the operator filming the takes |
| 2 | A scale reference (character holding the prop) keeps a handled prop's size | thin | 1/2/1 | lead; stills-only test |
| 3 | A viewpoint edited from one still keeps its background and does not cut | thin | 1/2/1 | lead |
| 4 | Occlusion mid-take resets identity on a start-frame route | thin | 1/2/1 | lead (falsifier scenario for identity tests) |
| 5 | Speech-to-speech of one's own read | partial | 2/2/2 | lead (the operator's decision; a recorded non-goal) |
| 6 | Trim the tail at a pinned join; gaze leak; cut on motion; span for a return | - | - | covered |
| 7 | About 120 dollars and 1.5 months | - | - | currency |

auto=0/6/1, **fp=1**: the miner's +3 (G 2 +1 convergence, R 0) dies at the lander's read. The +1 counted our own
synthetic-control runs as convergence; they reached a different claim (a control owns body timing) and are not a
second external voice. R 0 assumed the tree confirmed the claim; the tree confirms the control channel, not acting.

**What our own evidence does say, kept for the replica.** A control video at full strength puts a planned beat on its
frame (Halvorn shot 4, one seed pair), a depth-shaded body keeps limbs whole where a flat skeleton folds them (film 5,
one seed each), and an unregistered control rebuilds the character (the 50 px hip fit). Those are the registration
half of the miner's draft, and they come from our runs, not from the source. The draft text stays in the miner
report; it is not repeated here because the replica's verdict will rewrite it.

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blockers 2 and 3 (G, H): A1, acted control (row 1).** After the replica's verdict, and only if kept.
- A converter beside `gv:pipeline/production-clips.py` (the job JSON is unchanged, `"control": "<out.mp4>"`):
  `pipeline/video/acted_control.py <phone.mp4> <guide.png> <out.mp4>` that cuts the performer out (background-removal
  weights on disk), makes the control (monocular depth on disk first; body capsules or a pose skeleton need a
  download), and registers it: the figure's box and facing in the guide frame against the acted frame 0, then one
  scale and translate over the whole control. It refuses when the facing differs.
- `gv:pipeline/production-clips.py:83-85` hardcodes `res_multistep`/`simple` and LoRA strength 1: the acted run must
  use the Halvorn settings (turbo LoRA 0.6, `er_sde`, `beta`) or the comparison mixes two changes.
- Full-video measure: in a dialogue scene of a kept production, per shot at speed in the cut: did the beat perform,
  any deformation, identity distance against the sheet (to see the performer's body leak into the character).

**Blocker 3 (E): A2, scale reference at the still stage (row 2).** Board-first stills have no reference cap: when a
beat names a handled prop, the keyframe brief attaches "the character holding the prop, controls only its size".
Measure: prop height over character height across one sequence's stills, with and without. Codex time only.

**Blocker 1 (A):** no new adopt. c41 is the falsifier for the next identity test: a foreground occluder crossing
the face mid-take.

**Blocker 5 (I):** c32 pairs with A1 (one acted take gives the body and the line's timing). gravitone's audio plan
lists speech-to-speech as a non-goal on consent grounds; for the operator's own voice that is the operator's call.
Proposal only.

## Held proof

`shift-replica-icfs-acted-control-dialogue` (GPU, replica): an original two-character porch exchange like the film's
[24:53]-[30:08], three arms on the performance shots (prompt-only beats, acted control from depth, acted control from
body capsules). Blocked until the operator films the 4-6 s acted takes facing as each keyframe needs; arm C also needs
a body-model weights download, which waits for night and the operator's say. Use: decides gravitone spec A1 and
whether `performance-direction` gains a section on performance as an input.

## Leads (return conditions)

- c21 scale reference: when a handled prop changes size in a production's stills.
- c22 rebuilt background for a derived viewpoint: when a derived angle refuses to cut.
- c41 occlusion: the next identity test that has a foreground pass.
- c15, c23, c24, c42: when a production needs exactly that move.
- c32 speech-to-speech: when the operator rules on it.

## Untriaged

- c03 and c39: story devices with no production that wants them.

## Not read

Sheets, takes, unspoken prompts, the finished film and the linked comparison video.
