---
source: "youtube:WKO-YgMQhLI"
kind: first-party-practitioner (sponsored)
url: https://www.youtube.com/watch?v=WKO-YgMQhLI
title: "This Cinematic AI Film Workflow Changes Everything"
author: "Theoretically Media"
words: 0
extracted: 19
accepted: 0
declined: 0
leads: 5
already_covered: 6
untriaged: 0
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 0
fetches: 3
run_id: fix-pass-and-take-economics
siblings: 2
rescan_when: "captions appear on the video, or the studio film skill is published openly; or 8 weeks elapse (2027-02-05)"
---

# Theoretically Media, agent-run film remake, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `fix-pass-and-take-economics` (three videos, three voices; siblings: Lennard
Smith's BONE THRONE breakdown and Nora Digital Lab's The Gardener). The maker remakes one of his first AI films in
about a day and a half with an agent driving a cloud video platform, then finishes in a grading suite. Sponsored by
that platform. Expected yield: low, because a workflow tour without its failures gives no fix-pass rules.

**The video has no captions.** No transcript was read, nothing was transcribed or downloaded. The miner worked from
the description's bullet list and the chapter titles (the queue copy cuts off after 14:04), plus two pages: the
platform's SDR-to-HDR tutorial (formats only: 16-bit EXR, 10/12-bit ProRes and HEVC; no limits, no grading workflow)
and the newsletter signup (the "studio film skill" is mailed, not described). The watch page returned only chrome.
Every timestamp is a chapter marker.

**Outcome.** Nothing lands; nothing clears +3 with one voice that nobody heard. Two things are useful. The grade and
grain finishing pass is already in the corpus and now has two practice voices in this cluster (this one and Lennard
Smith, who admits a grade mismatch and adds grain at the end), and it is absent in gravitone's assembler: a builder
spec below. The "agent missed platform options" chapter is the planner's named lead, but the description does not say
which options.

**Boundary finding.** The description names no defect, retake count or rejected shot. Its first-party failures are
the agent's: it never reached for output options on the platform, and editing a GUI timeline by computer use got
frustrating, so the maker made the first cut himself.

## Verification of the miner's report

- **Description re-read** by the lander in the queue row (8 of 19 rows, 42 %): T4 (character references, then a 360
  turnaround generated as video; his "pet theory"), T5 (a plain HTML dashboard pointed at the project folder: every
  shot, prompt, storyboard, reference, location), T8 (output options on the platform the agent never reached for;
  "keep one eye on the platform yourself"), T9 (agent working the editor timeline by computer use, frustrating, first
  cut made by hand), T12-T14 (grade, a film grain plugin, small trims and dissolves), T18 (SDR-to-HDR for grade
  headroom). Confirmed.
- **Gravitone (repo-relative, HEAD 19c89737):** `pipeline/music-clip/assemble.mts` chains end at
  `setsar=1,...` and the graph is a plain `concat`, master encoded `h264_nvenc` `yuv420p` (about :66-76);
  `pipeline/music-clip/deliver.mts` already encodes `yuv420p10le` HEVC (about :22);
  `.claude/skills/character-mirror/queue.mjs` mints the turnaround as one image sheet (about :23). Confirmed.
- **Corpus:** `default-look-attractor` step 6 says "Apply one grade and one grain pass across every shot in post".
  Confirmed, so the grade row is covered, not new.
- No lander fetch for this video.

## Catalogue

Defect classes and blockers from the cluster's defect ledger (blocker 1 A/B, 2 G/L, 3 H/E, 4 C/F, 5 I, 6 M, 7 K/J,
8 D). desc = the description's bullets.

| id | Rule, our words | Evidence | Class | Our stack today | Verdict |
| --- | --- | --- | --- | --- | --- |
| T1 | An agent drives the generation platform through MCP; the human directs | desc 1; 02:57 | tooling | gravitone drives ComfyUI from scripts and skills | not ours (cloud tools) |
| T2 | A "studio skill" folder tells any model how films are built and executed | desc 2; 03:51 | M, K | SKILL.md + LESSONS.md with fixed layouts | covered in practice; contents gated |
| T3 | Rebuild the script and characters before any shot | 04:57 | M | beat sheets, board-first | covered |
| T4 | A 360 turnaround generated as video beats an image-editor turnaround | desc 3; 05:30 | A (1) | one image sheet (character-mirror) | lead; both siblings make multi-view refs with an image model, so the cluster disagrees |
| T5 | A plain HTML production dashboard of every shot, prompt, reference and location | desc 4; 06:20-06:49 | M, K | per-board HTML pages, replica verdict pages | covered |
| T6 | The agent keeps a session diary to remind the director | desc 5; 07:56 | - | LESSONS, shift reports, session archive | covered |
| T7 | Direct by voice: chatty direction in, structured prompts out | desc 6; 08:32 | L, M | templates showed no edge (12-10) | not ours: input modality; decision not reopened |
| T8 | The agent never reached for platform output options; keep one eye on the platform | desc 7; 09:25 | L | agents choose node parameters from skill text | lead (which options is not said) |
| T9 | Agent editing a GUI timeline by computer use was frustrating; the human made the first cut | desc 8; 10:26 | K (7) | the cut compiles from data (assemble.mts) | covered for the GUI half (cut-compiled-from-source); lead for "the first cut is a human's" |
| T10 | Generation wait shapes the day; about 1.5 days for the short | 10:26 | cost | retake about 25 GPU min | not ours: cloud latency, no take count |
| T11 | Platform tour | 12:12 | - | - | not ours: sponsor segment |
| T12 | One colour grade across the film in finishing | desc 9; 14:04 | L, N (2) | assemble.mts: scale, crop, fps only | covered (default-look-attractor); **builder spec G1** |
| T13 | A film grain pass over the graded film | desc 9 | L (2) | no grain on generated-clip films | covered; builder spec G1; second voice: Lennard Smith L36 |
| T14 | A few small trims and dissolves | desc 9 | K, C | hard-cut concat only | lead: no rule given; hard cuts on beats are our doctrine |
| T15 | Title cards at head and tail | desc 9 | O, K | text in the edit layer | covered |
| T16 | A full mix across dialogue, music and ambience | desc 9 | J | measured mix checks | covered; no levels given |
| T17 | The agent ran grade, mix and titles by scripted control | desc 9 | K | ffmpeg scripts | not ours: reinforces finishing from code |
| T18 | SDR-to-HDR gives headroom to push a grade | desc 10 | L | 8-bit takes, 8-bit master, 10-bit delivery | lead: "grade before quantising to 8 bits" is plausible, unshown |
| T19 | Where this is heading; the one takeaway | desc 11 | - | - | not ours: unknown without a transcript |

19 rows: covered 6 (T2, T3, T5, T6, T12/T13 as one, T15/T16 counted with them), lead 5 (T4, T8, T9 human cut, T14,
T18), currency 1 (the cloud tool chain, T1/T10 as dated facts), not ours 7. All rows rest on the description; the
body is unread.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | One grade and one grain pass across every shot, in post | covered | - | covered by `default-look-attractor`; builder spec G1 |
| 2 | A multi-view character reference made as an orbit video | thin | 2 / 2 (prose alone, unheard) / 1 = 0 | lead; no GPU proof: one self-labelled theory, and both siblings use image models for angles |
| 3 | An agent misses platform options it was not told about; a human audits the tool surface | thin | 1 / 2 / 1 | lead |
| 4 | The first cut stays with a person | thin | 1 / 2 / 1 | lead (GUI half covered) |
| 5 | Higher bit depth before grading | thin | 1 / 2 / 1 | lead |
| 6 | Dashboard, diary, studio folder | - | - | covered |

auto=0/5/0, fp=0. The miner's risk of 0-1 on rows 2-5 is raised to 2: the claims rest on a description, not on
anything heard or opened.

## Apply list (by defect class, top-8 blockers first; gravitone builder spec, not built here)

**Blocker 2 (L, texture half) and N: G1 one grade and grain across a generated-clip film.** CPU only; corpus rule,
two practice voices in this cluster.
- `gv:pipeline/music-clip/assemble.mts` (about :66-76): an optional `--finish <file>` that appends one project-wide
  filter to `[v]` after `concat` (an `eq`/`colorbalance` line or `lut3d=<project>.cube`, then
  `noise=alls=<n>:allf=t`), and the master encoded 10-bit (`yuv420p10le`, `hevc_nvenc` main10) so grade and grain
  survive to `deliver.mts`, which is already 10-bit.
- Measure on a mixed-engine cut (LTX and H3 shots in one film): per-shot mean luma and chroma spread across cuts
  before and after, deliver's VMAF line (grain costs bits), and the operator's blind "reads as one film" at full
  speed. Default off, so no existing film changes.

## Leads (return conditions)

- Row 2: a second voice, or the operator asking for the identity blocker to be probed cheaply.
- Rows 3-5, T14: captions or the studio skill published.

## Untriaged

The video body, chapters after 14:04, the remake against the original (00:49): need a transcript or a watch.

## Not read

The video, the remake and the original, the studio skill, the platform's MCP page.
