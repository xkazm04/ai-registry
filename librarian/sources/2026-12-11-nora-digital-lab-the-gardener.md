---
source: "youtube:lakK0JtkJUM"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=lakK0JtkJUM
title: "How to Make a Consistent AI Film (Full Workflow)"
author: "Nora Digital Lab"
words: 1796
extracted: 57
accepted: 0
declined: 0
leads: 5
already_covered: 34
untriaged: 3
currency: 2
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 1
run_id: fix-pass-and-take-economics
siblings: 2
rescan_when: "the operator's verdict on the held replica shift-replica-fpte-start-frame-before; or her Playbook is published without the mail gate; or 8 weeks elapse (2027-02-05)"
---

# Nora Digital Lab, The Gardener, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `fix-pass-and-take-economics` (three videos, three voices: this one,
Lennard Smith's BONE THRONE breakdown and Theoretically Media's agent-run remake). A first-party maker walks through
a finished short film in five steps: story, world bible, shot direction, fix pass, sound and cut. The demo half
(tool names, affiliate links, a playbook behind an email form) yields currency at most. The operating half is a fix
log, and that is the yield. Expected yield for this class: one or two rules with conditions.

Transcript only (auto captions, 1,796 words, about 25 s per caption block, so `[mm:ss]` names a block). Her on-screen
prompts and the playbook were not read. One fetch by the miner and one by the lander: Hu Jin's write-up of a 90 s
short film (dev.to), a different author, so a second voice.

**Outcome.** The strongest finding of the cluster scores +3 and is **held, not landed**: it is render-bound
(video-assembly, it changes what a start frame shows), and `/intake` Phase 6b lands nothing render-bound before the
operator's pick. It goes to the GPU bank as the held replica `shift-replica-fpte-start-frame-before`, on original
content, not on the frozen RTAI trailer the miner proposed.

**Boundary finding.** An image-to-video start frame that already shows the outcome of a one-time change leaves the
model nothing to perform. She found it in her fix log ("the fix was an image, not a prompt", [07:44]-[08:11]); Hu Jin
found it independently (a clear window at frame 0 gave no change; a frosted first frame with the clear window as the
last frame did). Our own rushes show the same direction (below). Continuing processes are the exception: a fire, a
rain or a machine already running survives a mid-action start, which is also what Lennard Smith did when he painted
sparks into a grinder still.

## Verification of the miner's report

- **Transcript:** read whole by the lander. Every N row's anchor was found at its block; N24/N25 ([07:44]-[08:11]),
  N7 ([09:28]-[09:55]), N17 ([05:30]-[05:55]), N18 ([05:55]-[06:02]), N19 ([06:20]), N26 ([08:11]), N29 ([09:02]),
  N33/N34 ([09:55]-[10:20]) checked word for word.
- **Hu Jin (lander fetch 1 of 5):** H1 (frosted first frame, clear window as the last-frame target; "a shot about a
  change needs its first frame to show the before state"), H3 (toothbrush removed, hands on the counter), H4 (raised
  hand kept out of frame), H6 (15 s trimmed to 13.5 s for a hand glitch in the last 1.5 s), H7 (trim, crop, new first
  frame, then full regeneration), H8 (4 fps contact sheet per clip, every frame of a suspect two-second window; face,
  finger count, prop solidity, clipping, text) and H21 (several takes, keep the best, keep the rejects) confirmed.
  He does **not** mix sub-shots across takes of one generation, so he is not a second voice for Lennard Smith's
  take mix. 7 of 21 H rows checked.
- **Our rushes (RTAI trailer, 12-02, notes and bible re-read):** the split holds as reported. Start frames already
  holding the after state of a discrete change: S03 (fists already touching; note "reads as a pass-by"), S04 (tong
  raised in a wave; "nearly static", confounded by a busy wide frame, its own note says so), S06 (head already tilted
  up; "does not tilt his head up"), S19 (already bursting into the larger form; "the swell is slight"), S11 (shotguns
  already raised; performed). 1 of 5 performed. Before-state starts: S02 (performed), S12 (head tilt slight), S13
  (optic narrows), S21 (head turn performed). 3 of 4. Mid-flow processes S07, S09, S10, S14-S18 all held or
  performed. The notes are the director seat's reading, not the operator's verdict, and the trailer is frozen, so
  they are evidence for direction, not a rate.
- **Gravitone (repo-relative, HEAD 19c89737):** `pipeline/trailer/keys.mts` loadKeys (refuses unknown refs, missing
  "No music" and "Sound:", never a before/after check), `pipeline/trailer/rushes.mts` `TIMES = [0.1, 2.6, 5.0]`,
  `pipeline/music-clip/clips.mts` (refuses a frame with no still or no motion), `.claude/skills/music-clip/SKILL.md`
  review sheet (0, 1, 2.5, 4 s) and "Where LTX broke, on every seed" list (resting hands melt by 1.5 s; turning heads)
  confirmed.
- **Corrections to the miner:** the GPU proof on redrawn RTAI frames is replaced, because the operator froze that
  trailer on 12-08 with no further work until they bring a direction. The technique's cost is M, not S (a new file
  and a pointer). The 4/6 lint precision is the miner's own script; the lander did not re-run it.

## Catalogue

N = this video, H = Hu Jin (fetched). Defect classes and blockers from the cluster's defect ledger (blocker 1 A/B,
2 G/L, 3 H/E, 4 C/F, 5 I, 6 M, 7 K/J, 8 D). Practice: The Gardener and Hu Jin's film are finished, so each rule
carries "shipped" as practice evidence, never as a second voice.

| id | Rule, our words | Evidence | Class | Our stack today | Verdict |
| --- | --- | --- | --- | --- | --- |
| N1 | Each shot looks fine alone; a film fails where shot 12 must match shot 1; regenerating until it matches burns the budget | [00:00]-[00:26] | A, cost | a retake is about 25 GPU min | covered (cost-per-usable-output) |
| N2 | Five stages; most time goes to story and world bible | [00:51] | M, L | trailer-clip stages 1-4 | covered (approval-reads-forward) |
| N3 | One feeling for the film; every later decision answers to it | [01:17] | M | beat sheets | not ours: taste, nothing to gate |
| N4 | Shot list: what the camera sees, what happens, how long | [01:42] | M | bible framing/motion/len; keys.mts scene/motion | covered |
| N5 | A model drafts the shot list; the person fixes the key moments | [02:09] | M | skills write keyframes.json | covered (llm-seat-assignment) |
| N6 | Split a shot for a new angle, or when one generation must carry several visual beats | [02:34] | H | one clip = one action | covered |
| N7 | Her reversal of N6: a split reaction felt broken, rebuilt as one 10 s take with a time window per beat. Split for a cut, keep together when the moment flows | [09:28]-[09:55] | H, C | H3 5.2 s clips; no timed windows in keys/clips | lead (timed windows untested on our models) |
| N8 | Director's file: a playbook for every film plus a film file; a fix in the file reaches every prompt | [03:00]-[03:25] | M | SKILL + LESSONS; per-production bible | covered |
| N9 | The model has no memory; something else carries it | [03:25] | A | restated `who` phrases | covered (style-block-restated-every-call) |
| N10 | World bible holds character, locations and props, each with what must never change | [03:51] | A, E | no prop sheets | test; see H3 for the opposite remedy |
| N11 | Images are cheap, video is not: iterate the still; a bad image becomes a bad video | [03:51]-[04:17] | L, A | "start every shot from a still" (music-clip LESSONS) | covered |
| N12 | One image aggregator with many models | [04:17] | - | Codex image_gen | not ours: vendor |
| N13 | Character sheet front, side, back, face, plain grey ground | [04:17]-[04:44] | A, D | invariant sheet on one plain ground | covered |
| N14 | Lock identity words verbatim; vary only what the scene needs | [04:44] | A | fixed `who` phrase | covered (identity-split-from-state) |
| N15 | After the sheet exists, attach it; never re-describe the character in the clip prompt | [05:10] | A | `who` expands into the still prompt only | covered (reference-role-map); H2 restates every prompt, both fit our split |
| N16 | One master location image; every angle derived from it | [05:10] | C, F | plates; crop-of-kept-take rule | covered |
| N17 | Name asymmetric features in the character's own frame; one line ended her antenna flips | [05:30]-[05:55] | A | own-frame by implication only; no mirrored-feature defect in our ledger | lead |
| N18 | A shot with no reference (sheet, right location angle, props) is not ready | [05:55]-[06:02] | A, C | keys.mts refuses unknown refs, not missing ones | test (low priority) |
| N19 | Build in shots even when a model can make 30 s in one go: a failed shot is one fix | [06:20] | C | independent 1-2 bar shots | covered; **disagrees** with Lennard Smith's one multi-shot generation, see Convergence |
| N20 | Start frame is what we see; the prompt is what happens next | [06:27]-[06:52] | G | motion lines; "the shot ends on" | covered (reference-role-map) |
| N21 | Say "the camera stays still" when it must | [06:52] | F | locked-off sentence | covered |
| N22 | Light models for atmosphere, heavy models for story shots | [06:52]-[07:19] | L | LTX default, H3 for refs and dialogue | covered (per-shot routing) |
| N23 | The project writes each shot's prompt and names the references to attach | [07:19] | M | skills write prompts | covered |
| N24 | Fix pass: an almost-right shot goes back to the file or the start frame, not to a regeneration | [07:44] | G, H | partial-regeneration-seams has no start-frame rung | held, folded into row 1 |
| N25 | Her start frame already showed the finished moment, so nothing happened; the fix was a new image | [07:44]-[08:11] | H, G (3, 2) | 1 of 5 after-state starts performed on our rushes; no check in keys.mts or the skill | **held row 1** |
| N26 | The tread robot walked; the file now says "rolls on its treads, no legs, no walking" | [08:11] | E, G | "empty hands, no instrument" fixed the air guitar (music-clip LESSONS) | banked row 3 |
| N27 | Every fix becomes a rule in the film file; general ones move up to the playbook; 12 entries | [08:31]-[08:50] | all | LESSONS per skill; replica notes | covered |
| N28 | Edit in shot-list order | [09:02] | K | assemble.mts | not ours: trivial |
| N29 | Keep clip SFX; keep music and voice out of every clip; one music track last | [09:02] | J | keys.mts requires "No music" and "Sound:" | covered; practice corroboration |
| N30 | A light change done in the editor costs nothing | [09:02]-[09:28] | L | rung zero | covered |
| N31 | A flat wall shot became a story shot by a pull-back revealing thousands of marks | [09:28] | M, F | our pull-backs invent rooms (3 of 3) | not ours as is: reprojected master paintings are our route |
| N32 | "One good shot can be luck, two is a system" | [09:55] | - | - | not ours: no decision |
| N33 | Halfway through, her reference images no longer matched her file | [09:55] | A | no check | lead |
| N34 | Even from a master image, a camera move to a new position changed the greenhouse | [09:55]-[10:20] | F | same failure on our models | currency: not our model's limit alone |
| N35 | 5 s per shot; one 10 s take for the flowing beat | [01:42], [09:44] | K | H3 5.2 s, LTX 4-6 s | covered |
| N36 | Tool list in the description | description | - | - | currency only |
| H1 | A shot about a change starts on the before state; target the after state with a last frame | Hu Jin §4-5 | H, G | as N25 | **held row 1, second voice** |
| H2 | One fixed character description in every prompt; two sheets on every generation | §3-4 | A | as N14/N15 | covered |
| H3 | A prop that merges with the fingers: drop the prop | §5 shot 2 | E | amplifier removed once (music-clip LESSONS) | banked row 4 |
| H4 | Hand-heavy actions rewritten so hands rest or leave the frame | §5-6 | E, G | resting hands melt by 1.5 s on our LTX | banked row 4 (resting half refuted by our lessons) |
| H5 | Face drift and a leg through a doorframe: rewrite to a slow push-in with minimal limb motion | §5 shot 5 | A, G | the motion-for-safety trade our ledger calls "static" | covered as practice |
| H6 | A glitch in the last 1.5 s: trim, do not regenerate | §5 shot 3 | D, E | assembly in/out | covered (excise) |
| H7 | Fix order: trim, crop, new first frame, full regeneration | §10 | all | no rule names the start-frame rung | held, folded into row 1 |
| H8 | QC: 4 fps contact sheet per clip, every frame of a suspect window; face, fingers, props, clipping, text | §5 | D (8) | rushes 3 samples per 5.2 s; review sheet 0, 1, 2.5, 4 s; RTAI S11 double at about 1 s and S01 optic at 3-4 s fall between samples | banked row 2; builder spec S2 |
| H9 | One script rebuilds the film; explicit trims; one size and fps | §9 | K | assemble.mts | covered |
| H10 | 0.5 s video and audio crossfades between shots | §9 | C, K | hard cuts on the beat grid by decision | not ours |
| H11 | Narration about 2.5 words/s; no line crosses a cut | §2, §7 | I, K | rate bands | covered |
| H12 | A line the picture cannot lip-sync is dropped, not faked | limitations | I | two-speaker route | covered |
| H13 | Phonetic spelling for the TTS, on-screen spelling kept | §7 | I | transcript normalization | covered (title match only) |
| H14 | Ducking and loudness numbers (-16 LUFS integrated, -1.5 dBTP, LRA 11, measured -15.8) | §8 | J | -14 LUFS teaser mix | covered; a default set, not a finding (unverified by the lander) |
| H15 | Replace baked speech with the shot's own ambience found by silence detection | §8 | J | prompts suppress it | lead |
| H16 | Transcribe the finished mix against the script (7 of 7) | §8 | J, I | speech-to-text check exists | covered (unverified by the lander) |
| H17 | Try a 1.25x speed-up before regenerating to shorten | §9 | K | x0.87 slow-down used once | covered as practice |
| H18 | Thin end title over a bright sky misread; bold, border, shadow | §5 | O | text in the edit layer | covered |
| H19 | Last frame of one clip is the first of the next where shots join | §3 | C | chained continuity dropped 11-19 | not ours: operator decision, not reopened |
| H20 | Background signs and distant people unstable; secondary robots plainly AI | limitations | D, L | ledger D, L | covered |
| H21 | A few takes per shot, keep the best and the rejects | §4 | cost | takes-to-accept per shot class | covered |

57 rows: held 4 (N25 and H1, with N24 and H7 folded in), banked 4 (N26, H3, H4, H8), test 2 (N10, N18), lead 4
(N7, N17, N33, H15), covered 34, not ours 7, currency 2 (N34, N36).
Rows marked unverified above were not re-read by the lander; none was dropped.

## Convergence across the cluster

- **Fix the still before re-rolling** (three voices): Nora (N24/N25), Hu Jin (H7) and Lennard Smith (when the prompt
  cannot fix it, change the input still; repair a set piece in the still, not by rerolling). This is the fix-order
  half of row 1.
- **Music and voice out of the clips, one bed last** (Nora N29; Lennard Smith used native dialogue for time and names
  the resulting per-model voice mismatch as a defect): covered by the corpus; his defect corroborates her rule.
- **Disagreement, one generation vs. separate shots:** she builds in shots so a failure is one fix (N19), then
  rebuilds a flowing reaction as one take (N7); Lennard Smith holds a fight in one multi-shot generation for
  continuity and makes it fixable by mixing sub-shots across takes. The discriminator both imply: one generation
  where the moment must flow, and only when each sub-shot can still be replaced.
- **Disagreement, props:** she gives seen props a sheet (N10); Hu Jin removes handled ones (H3). One sample each.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | For a shot whose beat is a one-time change, the start frame holds the before state; a continuing process survives a mid-action start; fix order trim, crop, new start frame, regenerate | real gap (no corpus file states it; rung 2 of generated-shot-sourcing and the partial-regeneration-seams ladder are silent) | 2+1 / 0 / 2 = **+3** | **held, render-bound** (Phase 6b): replica `shift-replica-fpte-start-frame-before`. Lands as a technique in video-assembly plus one pointer sentence in generated-shot-sourcing rung 2 if the operator picks the before-state cut |
| 2 | Contact sheets for generated clips at about 4 fps, every frame of a suspect window | partial | 1+1 / 0 / 1 = +2 | untriaged; builder spec S2 |
| 3 | State the body plan or empty hands plainly in the identity rules | partial | 1+1 / 0 / 1 = +2 | untriaged |
| 4 | Drop a handled prop or take the hands out of frame; resting hands are not safe on our LTX | partial | 1+1+1 / 1 (home contested) / 1 = +2 | untriaged |
| 5 | Split for a cut; keep a flowing reaction in one take with per-beat windows | thin | 1 / 2 / 1 | lead |
| 6 | Name asymmetric features in the character's own frame | thin | 1 / 2 / 1 | lead |
| 7 | A shot with no reference is not ready | thin | 1 / 2 / 1 | lead |
| 8 | Camera moves to unseen positions break location identity even on current cloud models | currency | - | currency (corroboration table) |

auto=0/7/1 (row 1 escalated to the operator's pick). The miner's accept does not die at the read, so fp=0.

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blocker 3 (H, E) and 2 (G): S1, start frame holds the before (row 1).** Built only after the verdict.
- `gv:pipeline/trailer/keys.mts` loadKeys loop (about :33-46): a warning, not a refusal, when a non-endOnly frame's
  `scene` and `motion` share a discrete-change verb stem (tilt, turn, look, bump, grab, reach, raise, lift, wave,
  nod, smile, open, close, swell, kneel, sit, stand): "start frame may already show the change". The miner's
  lint flagged 6 RTAI shots, 4 true; good enough to warn.
- `gv:.claude/skills/trailer-clip/SKILL.md` Stage 3 step 1: "A frame whose beat is a change is drawn before the
  change; the end frame, if any, holds the after."
- `gv:pipeline/music-clip/clips.mts` (beside the missing-still refusal, about :43): the same warning over the frame
  prompt and motion; one sentence beside the skill's "A motion line names continuous action".
- Full-video measure: the held replica's two cuts; after the change, the named beat happens inside the cut window on
  more shots of the before-state cut.

**Blocker 8 (D): S2, sampling density (row 2).** CPU only, can be built now.
- `gv:pipeline/trailer/rushes.mts` `TIMES = [0.1, 2.6, 5.0]` (about :21): add a 4 fps strip per clip beside the three
  large frames. Same density in the review-sheet rule of `gv:.claude/skills/music-clip/SKILL.md` (0, 1, 2.5, 4 s).
- Measure: on existing rushes with noted transients (a doubled figure at about 1 s, a second optic at 3-4 s, both
  between today's samples), count notes visible on the old sheet vs the new strip. The miner could not confirm the
  double by eye at thumbnail size: the gain is unverified, the sampling gap is not.

**Blocker 3 (E): row 4, hands and props.** A planning rule in the shot-list stage, no code; banked, not applied.

**Blocker 1 (A): row 7 readiness.** `gv:pipeline/trailer/keys.mts` could warn on a frame with a `who` and no
cast/crew ref, or no plate. No measure available; low priority.

## Held proof

`shift-replica-fpte-start-frame-before` in the backlog: an original 30-40 s film of seven shots, six built on a
discrete change and one continuing-process control, cut twice from shared boards: start frames drawn from the beat
sentence as today, and start frames drawn at the before state with the same motion lines. Judged blind at the final
clip by the operator. Head turns are included on purpose, because our LTX lessons list them as broken on every
seed: that is where the rule is likeliest to fail. Use: whether row 1 lands, and whether S1 is built.

## Leads (return conditions)

- Row 5 (timed beat windows in one take): a model of ours shown to honour per-beat time windows.
- Row 6 (own-frame sides): a mirrored-feature defect on our takes.
- Row 7 (readiness): a failed shot traced to a missing reference.
- N33 (references drift from the bible text): a production where it happens.
- H15 (ambience over baked speech): a take whose baked speech we must keep the picture of.

## Untriaged

Rows 2-4 above, with anchors. Row 2 needs a measured catch on our rushes; row 3 is an amendment without a refutation;
row 4 is held by a contested home (performance-direction vs generated-shot-sourcing).

## Not read

The playbook and project setup (email gate), the video pixels and on-screen prompts, the finished film.
