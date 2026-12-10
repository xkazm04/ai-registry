---
source: "github:freebeatfit/awesome-hailuo-prompts @ 39711cc3"
kind: vendor repository (a reseller's funnel in a skill-kit shell)
url: https://github.com/freebeatfit/awesome-hailuo-prompts
title: "Awesome Hailuo AI Prompts (MiniMax H3), read for video-specific prompting"
author: "Freebeat (a hosted reseller of the engine)"
words: 549
extracted: 9
accepted: 0
declined: 0
leads: 1
already_covered: 8
untriaged: 3
currency: 0
dispatched: 0
applied: 0
shipped: 0
fetches: 1
run_id: video-prompt-collections
siblings: 3
rescan_when: "the repo adds entries with external creator posts and playable result clips, or a MiniMax-published page confirms the hosted H3 MV or Camera Controls variants; or 8 weeks elapse (2027-02-04)"
---

# awesome-hailuo-prompts, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `video-prompt-collections`. One commit, created the day before
this run, 0 stars. Six text-to-video prompts of 84-97 words each (`words` is their total), all credited to
the reseller itself, and each `post_url` links back to the repo's own text file. Licence: MIT for the
code; LICENSE says the prompts and previews belong to their creators, so GitHub reads NOASSERTION.
Nothing was quoted or run. The miner read all 31 files. The lander re-read the licence, the creator and
post fields, the sync code and the preview bytes. The one fetch, the reseller's page, returned 429.

**Result: nothing lands.** 1 lead, 8 catches, 3 untriaged, no replica.

**Boundary finding.** "Verified" and "reviewed daily" mean a hand-set boolean plus a check that a
preview file exists and is not empty. All 6 previews are single-frame WEBP (`VP8`, no animation chunk).
No prompt has a clip in the tree, so nothing a prompt claims about its beats, camera path or sound can be
checked. A prompt list "verified" by a still frame is a template list, and the 12-10 blind A/B found
templates no better than native prompting.

**Against the sibling.** The Wan 3.0 collection in this cluster fails the same test differently: it has
real clips, mostly beside the curator's prompts. Two vendors, no shared author, one of them pure
marketing. That is two trees showing that a collection's "verified" does not check that the prompt made
the clip. It is not two voices for any technique, and neither carries a prompt-and-result pair we could
learn from, apart from the sibling's one creator case.

## Triage

Accept bar +3. The lead runs under the corroboration table. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | One-continuous-shot opener, then an ordered chain of beats | 0/0/0 | covered: `performance-direction`, `movement-motivation` |
| 2 | A closing sound list for a native-audio model | 0/0/0 | covered: `music-spotting-against-picture` (the mix decision is a sentence in the shot brief) |
| 3 | A compound camera path inside one shot | 1/1/0 | covered: the one-move rule in `movement-motivation` stands; the source shows no output against it |
| 4 | Whole body and feet in frame for dance | 1/0/1 | covered (adjacent): `generated-video-motion-extraction`, `cut-rate-follows-the-section` |
| 5 | A close-up emotion arc as beats under a push-in | 0/0/0 | covered: `performance-direction`. Not a microexpression intake: there is no output to watch |
| 6 | Negation inside the prompt | 0/1/0 | covered: `negative-prompting`; it is the opposite of our own rule, with no evidence |
| 7 | Physics and register words | 0/0/0 | covered: `performance-direction` rule 4 |
| 8 | A hosted H3 family of 10 versions, including audio-driven MV, camera controls, 3D-to-video, 4-15 s in 1 s steps | 2/1/1 | **lead**: reseller self-report only |
| 9 | 3-5 beats per 10 s | 0/0/0 | covered: `performance-direction` (the beat count follows the duration) |

## Lead

- **Hosted H3 variants.** A reseller lists an audio-driven MV mode, camera controls (image-to-video),
  3D-to-video and a last-frame mode beside the Max, Turbo, Lite and Highspeed tiers. None of these weights
  is on our disk, and the corpus's model table has one H3 row. Return: a MiniMax-published page or an
  open-weights release. Then it becomes a currency row in `process--generated-shot-sourcing`, and for MV a
  question for music-video production.

## Untriaged (nobody verified these)

| Claim | Anchor |
| --- | --- |
| Hailuo 2.3 Pro and Standard: 768p at 6 or 10 s, 1080p at 6 s | README.md:37-38 |
| Six aspect ratios in every hosted mode (21:9 to 9:16) | README.md:12, scripts/sync.py:38 |
| A promo-text filter that rejects submitted prompts containing links or "made with" credits | scripts/sync.py:10-15 |
