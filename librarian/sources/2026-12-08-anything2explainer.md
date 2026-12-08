---
source: "github:Vincentwei1021/anything2explainer @ 885af45c"
kind: repository
url: https://github.com/Vincentwei1021/anything2explainer
title: "anything2explainer, a skill kit that turns a topic into a narrated motion-graphics film"
author: "Vincentwei1021 (first-party practitioner; also the author of mg-styles-15 and video-talkcraft, so the three are one voice)"
words: 24232
extracted: 15
accepted: 0
declined: 0
leads: 3
already_covered: 7
untriaged: 2
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 2
run_id: shift-topic-to-narrated-explainer
siblings: 2
fetches: 0
rescan_when: "a narrated code-rendered film is cut with the demo-film kit and a late-cued beat can be shown to the operator both ways (row 1); or a wired project animates a counter towards a sourced figure (row 2); or gravitone binds a picture producer to its explainer recipe (the replica); or a wired film carries timed source lines (row 3); or a wired explainer is called small or empty (row 6); or 8 weeks elapse (2027-02-02)"
---

# anything2explainer, mined under /shift, 2026-12-08

Plan `plan-repos-20261208`, cluster `topic-to-narrated-explainer`. The question: how does the skill plan,
time its narration and gate frames drawn in code?

A Claude Code/Codex skill, a Remotion template and one film's paper trail. The licence is PolyForm
Noncommercial 1.0.0, so design is recorded in our own words and no code or prompt text was copied. Nothing
in the clone was executed. `words` is `wc` over the markdown the miner measured and undercounts Chinese
(430 KB). The finished videos were not watched, and issues and pull requests were not read.

**Result: nothing lands in the corpus.** Of 15 candidates, 2 are held as proposals, 2 are leads, 7 are
catches, 2 are untriaged, 1 is a currency row not landed, and 1 is folded into row 1. The third lead in the
count is the replica, which is not a candidate.

**Admission.** The /intake **+3 bar** (Phase 5 Step 3) was applied. `authority.md` in /shift still states
`GAIN - RISK >= 2`; no row reaches that either. One voice, so no convergence. Phase 7.7: gate=skipped.

## How it works

- **Plans** through four stops that wait for the user: length and language, script, voice, and the first
  30 seconds from one build group before the others start.
- **Times** the picture to speech synthesised sentence by sentence. A paragraph is one shot. Pauses are
  10 frames inside a paragraph and 30 at its end, at 30 fps. Shots end up with literal frame numbers, so
  a changed word re-times the film.
- **Gates** mostly by report. The motion and text checks print a count of problems and exit 0; QC agents
  read the output.

## Held as proposals

| # | Claim | G/R/C | Why it does not land |
| --- | --- | --- | --- |
| 1 | The last element to land needs its own hold before the cut, checked together with the longest still stretch | 1/0/1 = +1 | Under the bar, and render-bound: it waits for the operator to see a pair |
| 2 | Every value a counter passes through is an on-screen figure | 1/0/1 = +1 | Under the bar, and no wired seam was found for Phase 7.5's paired proof |

**Row 1.** The author limited stillness after one film froze between beats. The next film cut away from
everything as it landed, because pushes and drift had used up the reading time. The kit now asks for at
least 30 frames of rest after the last landing and at most 3 seconds without motion
(`reference/composition-and-light.md` section 7, `template/scripts/motion_check.py`). The thresholds are
one practitioner's.

- The miner scored this +2 as a missing term in the formula of `audio-first-beat-pacing`. On re-reading,
  that file already defines `settle` as covering an animation completing and the eye reaching what changed,
  and tells the author to raise it when the picture needs longer than the line. So the formula can stay.
  **What is missing is how to compute the settle when an element is cued late in a long line** (its landing
  plus a declared reading time), and the two-sided check. That is an amendment adding a boundary case.
- The defect is real here. The `intro` beat of the distill demo film has a 10,495 ms clip and a 9,000 ms
  settle, and its phone is cued at 10,113 ms. By the code, the last animation ends 8 frames before the cut.
  The lander re-measured the delivered file: the cut is at frame 627, and frame-to-frame change stays under
  0.1 grey levels from frame 610. That is 17 quiet frames, in line with the miner's 17 to 19. The miner found
  1 such beat among the 9 motion-only beats of two films, so it is an occasional defect.

**Row 2.** The author's rule is to make the run unreadable or not to count (`reference/lessons.md:56-57`).
The kit's own showcase frame breaks it: frame 2613 reads -17% above a subtitle that says 49%. The lander
opened that frame. `figure-must-cite-a-fact` binds each figure to a fact and says nothing about values shown
in passing; `motion-cue-budget` offers digits caught mid-roll as a cue with no limit. Our `StatCounter`
plate counts up from 0 the same way, but the miner found no film that uses it. A proof on a fixture would
not count as applied. If it lands later, keep data races valid: a value moving along recorded data is an
interpolation, not a false figure. That boundary is our reasoning, not the source's.

## Leads

| Lead | Returns when |
| --- | --- |
| Row 3: put a source line on the first or second beat of its shot, readable for 2.5 s. On the last beat it got 0.97 to 1.7 s, and eight were redone (`lessons.md:45`). | a wired film carries timed source lines |
| Row 6: rules that forbid transfer to a new film and ambition does not. Median subject height fell from 219 to 172 px (`lessons.md:87`). `restraint-amplifier-balance` holds the principle; the size floor is new. | a wired explainer is called small or empty |
| **The replica**, below | gravitone binds a picture producer to its explainer recipe, or another project schedules a narrated code-drawn film |

**Why the replica is a lead and not a banked row.** The proposal was a 75-second narrated film on the Pont
du Gard: a bridge 49 m high, built to protect a fall of about 25 cm per kilometre that the eye cannot see.
Its named use was gravitone's explainer recipe. That recipe cannot make a film today:

- Its voice and cut parts have producers. Its article and strips parts have none, so nothing draws its
  picture.
- The producer that drew one animated strip per section was reverted on 2026-10-24 by operator decision:
  off that session's goal, and "the strip quality was not acceptable". The miner's report missed this.
- The project store on this machine holds no projects at all.
- The active data-explainer channels use the reel route, which has no narrator.

A film would therefore change no decision there, and a row with no use is dropped under /shift's rule. The
idea stays usable: the four quoted facts are in gravitone's aqueduct case, and the key elements of the
"25 cm" and "three tiers" shots should land on the last words of their lines, where the hold is at risk.

## Catches

Homes marked * were opened by the lander; the others are the miner's mapping.

| # | Claim | Home |
| --- | --- | --- |
| 7 | A script in the reference book's order is dull (its 8.2 against 4.3 blind score gives no protocol) | `but-therefore-beat-linking` |
| 8 | A changed word must not mean re-timing by hand | `timing-plan-first` |
| 9 | Missing word timing must stop the run, not fall back silently | `alignment-names-its-text` * |
| 10 | A check that exits 0 on failure gates nothing | `gate-liveness`, `figure-must-cite-a-fact` * |
| 11 | Dispatch prompts went stale: they still say 1 s of stillness where the rules say 3 s | `single-source-topology`, `prose-rule-drift` |
| 12 | If the argument is a mechanism, animate the real mechanism | `motion-carries-the-mechanism` * |
| 14 | Shared helpers must exist before the fan-out | `delegate-by-net-benefit` *, first veto (the miner had this untriaged) |

## Untriaged

Nobody judged these; they are recorded so that a later run need not derive them again.

| # | Candidate | G/R/C | Anchor |
| --- | --- | --- | --- |
| 4 | Motion readings from a reduced-scale draft are lenient: 48 of 48 passed, then 11 shots failed on the finished film. Scale and compression both changed. | 1/2/1 = -1 | `reference/lessons.md:171`; near `verify-cheapest-artifact-first` |
| 13 | Build one group and get its look approved before the other groups start. The miner called it covered by `delegate-by-net-benefit`, which covers an incomplete contract, not a look. | 1/2/1 = -1 | `SKILL.md`, fourth confirmation point |

## Currency and folded

- Row 5, not landed: the kit says edge-tts 7.2.0 changed its default to sentence boundaries, so code that
  reads word boundaries silently gets none. Not checked upstream, and no corpus document depends on it.
- Row 15, folded into row 1 as its film-end case: an end fade left the conclusion readable for 6 frames.

## Seam for a builder

`skills/demo-film`, the kit that cut the distill film. Nothing was changed there in this run.

- **Change:** let a moment declare when its last element lands (`landsAtMs`), and have `tools/check.mjs`
  warn when that plus a declared reading time passes the end of the beat. Cue times live in component
  defaults today, so the declaration comes first.
- **Before:** 8 frames by the code on distill's `intro`. **After, to measure:** rest after the last landing
  per beat, and growth in film length (the source accepts 5 to 8%).
- The cheapest evidence for row 1 is that same beat rendered both ways for the operator.

Gravitone's explainer cut gives each card exactly its take's length, with no pause between lines. It is a
seam only once the recipe has a picture again.
