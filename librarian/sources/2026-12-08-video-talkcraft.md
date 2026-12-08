---
source: "github:Vincentwei1021/video-talkcraft @ da3b4d28"
kind: repository
url: https://github.com/Vincentwei1021/video-talkcraft
title: "video-talkcraft, a talking-video skill kit, read for word-bound motion and what stops a slideshow"
author: "Vincentwei1021 (first-party practitioner; also the author of anything2explainer and mg-styles-15, so the three are one voice)"
words: 2380
extracted: 20
accepted: 0
declined: 0
leads: 3
already_covered: 8
untriaged: 1
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 8
run_id: shift-voiceover-synced-motion-recipes
siblings: 2
fetches: 0
rescan_when: "a film is narrated and cut with phrase cues (row 3), or a with/without film comparison is published upstream; or 8 weeks elapse (2027-02-02)"
---

# video-talkcraft, mined under /shift, 2026-12-08

Plan `plan-repos-20261208`, cluster `voiceover-synced-motion-recipes`. The questions: how is motion
bound to spoken words, and what stops a narrated film from reading as slides?

A skill kit: instructions, Python checkers, Remotion templates, an editor workbench and 108 recipe
cards. The licence is PolyForm Noncommercial, so design is recorded in our own words and no code, card or
prompt text was copied. Nothing in the clone was run. `words` is `wc -w` on SKILL.md and undercounts
Chinese (35,332 characters). The miner read all 108 cards by their rule fields and 3 whole. Issues and
pull requests were not read, and no finished film was found.

**Result: nothing lands in the corpus.** Of 20 candidates, 8 are held as proposals, 1 is untriaged, 3 are
leads and 8 are catches. One replica is banked.

**Admission.** The /intake **+3 bar** (Phase 5 Step 3) was applied. `authority.md` in /shift still states
`GAIN - RISK >= 2`; /intake wins on what lands. Row 3 reaches +2, and v2.21 names its case: a boundary
amendment with convergence is banked unless it also refutes something. It refutes nothing: every sentence
in its target file stays true. Phase 7.7: gate=skipped.

## Answers

- **Words.** The finished voice is recognised and aligned to the known script, and a visual asks when a
  phrase is spoken. The lint that guards this reads a separate cue table, so its pass does not prove the
  rendered cue is on the word.
- **Slides.** More motion was not the cure. The author removed most idle motion. A later film then passed
  its per-shot gates and the user still called it too fixed: 8 of 11 shots used one layout. The repair
  was a rule across shots.

## Design record

| # | decision | forces | buys / rejects | where | corpus |
| --- | --- | --- | --- | --- | --- |
| 1 | a visual looks up its phrase in a script-aligned timeline | typed seconds put one sequence 2 s early, and stills cannot show it | retiming follows the voice / rejects typed seconds | `scripts/timestamps_cpu.py:30-34`, `scripts/beat_lint.py:10-14` | MODELED (`derived-turn-markers`) |
| 2 | cues also live in a table, and the lint reads the table | one place to review | a cheap lint / does not prove the render | `scripts/beat_lint.py:68-91` | PARTIAL |
| 3 | one slow camera move per scene; older elements give way | constant movement competed with the speaker | calm frames / rejects motion as proof of life | `references/cinematography.md`, section 2 | PARTIAL (`movement-motivation`) |
| 4 | composition rotates across shots, planned in one table | 8 of 11 shots alike, each passed | a cut-level check / rejects per-shot approval as enough | `references/cinematography.md:162-169`, `scripts/preflight.py:35-40` | PARTIAL (`frame-direction`, neighbours only) |
| 5 | each sentence's job is labelled before the storyboard | three reviews passed a missing name strip | finds omissions / risks a template per category | `references/semantic-annotation.md:3-14` | PARTIAL (`visual-function-vocabulary`) |
| 6 | the shot's lead is converted in one helper | three time bases coexist | scenes share one conversion / a fixed 48 ms mix delay is still typed per scene | `template/motion-systems/time.ts`, `workbench/src/cards/gen/kscene-s01.tsx:46-48` | PARTIAL (row 3) |

No entry is NONE, so no subject is proposed.

## Held as proposals

| # | Claim | G/R/C | Home | Why it does not land |
| --- | --- | --- | --- | --- |
| 1 | Per-shot checks cannot see a repeated composition: list every shot's container and subject position before building, then count runs and the largest share | 2/0/2 = +2 | `frame-direction`, new technique | Under the bar and render-bound: waits for the replica |
| 2 | A cue gate must read the value the renderer uses; a repeated phrase needs an occurrence index, not the nearest match | 1/0/1 = +1 | `derived-turn-markers` | Under the bar |
| 3 | A phrase time is in the clip's clock, so the clip's placement belongs in the derivation | 2/0/1 = +2 | `alignment-names-its-text` | Under the bar; re-measured below |
| 4 | A cue just before its shot ends is lost under the transition; require a readable tail before the transition starts | 1/0/1 = +1 | `derived-turn-markers` | Under the bar. Near row 1 of the anything2explainer note, same voice |
| 5 | A recorded voice reading a known script is a third case: the script owns the words, recognition supplies only times | 1/2/1 = -1 | `alignment-names-its-text` | It makes a standing decision rule incomplete, which is a rewrite |
| 6 | A pixel-stillness pass finds dead frames and says nothing about slides: a slow zoom passes it | 1/0/1 = +1 | folded into row 1 | Render-bound with row 1 |
| 7 | Two stills spaced by a temporal gate's own window predict that gate; adjacent frames give false alarms (23 of 45) | 1/2/1 = -1 | `verify-cheapest-artifact-first` | One film, the author's own figures, not reproduced |
| 9 | Only main sentences bring a new element; a dimmed element still uses its slot | 1/2/1 = -1 | `frame-direction` | Render-bound |

**Corrections to the miner.** Row 3's two figures were 369 and 330 ms; they left out frame rounding. Rows 5
and 7 were re-scored down because they rest on the source's own text. The demo-film kit already has a
footage camera (`ZoomToRect`, capped at 1.6x, and `DeviceFrame`), which the distill film never uses. What
the kit lacks is a camera over its motion beats. The workbench scenes do look up phrases with an
occurrence index; the lint is the part that takes the nearest match.

## Row 3, re-measured on our own film

Instrument: the kit's own `buildTimeline` on the distill film, `sandwich` balance, against pause ends in
each narration clip (`silencedetect=noise=-35dB:d=0.15`). A cue is paired with a pause end within 200 ms
in clip time. Cues with no such pause are not measured, because no word timing exists for these clips.

`vision` opens a chapter, so its voice starts 10 frames (333 ms) before its picture. The kit asks for 15
and clamps. The cues are typed in clip time and counted from the picture.

| Beat | Voice lead | Cue, ms in clip | Error now | With the placement in the derivation |
| --- | --- | --- | --- | --- |
| `vision` | 333 ms | 1697 | 372 ms late | 39 ms late |
| `vision` | 333 ms | 5152 | 345 ms late | 12 ms late |
| `vision` | 333 ms | 10789 | 264 ms late | 69 ms early |
| `usecases`, `arch`, `ideal` (control) | 0 | 8 cues | 188 ms early to 96 ms late | unchanged |

- The shift is exactly the lead, and the control does not move. If each cue also came from the measured
  onset and not a typed number, all 11 would sit within 16 ms, which is frame rounding.
- The control's own spread is a second fault, typing, which the placement does not repair.
- **The delivered file agrees.** Correlating eight clips with the finished film's audio finds every voice
  43 ms later than the timeline says, led or not. So the `vision` lead is 290 ms in the file, and the first
  two cues are about 329 and 302 ms late there. The cause of the 43 ms was not established. The source
  types a similar constant, 48 ms, and calls it mix compensation.
- The plumbline film subtracts "about 330 ms" by hand. The kit gives 333 ms on four of its five chapter
  turns and 367 ms on `larch-intro`, so a typed lead is already one frame off there.

This is an arithmetic replay on the timeline and a reading of the old file, not a changed film. It would
support a Phase 7.5 `experiment` row if the amendment is admitted; none is filed because nothing landed.

**What the amendment would say.** An alignment counts from the clip's first sample, and a cue fires on the
film's clock. Film time is the clip's placement plus the time inside the clip; a scene-local cue then
subtracts the scene's start. Read the placement from the timeline that places the audio. The signature is
a constant late error in clips with a lead and none in clips without. Sliding the voice would "fix" it by
destroying the lead. Test with one clip of each kind.

## Untriaged

| # | Candidate | G/R/C | Anchor |
| --- | --- | --- | --- |
| 8 | A review that checks only what is on screen cannot find what is missing; hand it the treatments expected from the script | 1/2/1 = -1 | `references/semantic-annotation.md:3-14`; home undecided between `visual-function-vocabulary` and `review-iteration-loops` |

## Leads

| Lead | Returns when |
| --- | --- |
| Row 10: choose an aligner by its tail, not its median (one 110 s Chinese-English clip) | a recorded English voice needs word times |
| Row 11: matching sentence meaning to a recipe card improves the treatment | a with/without comparison exists |
| Row 12: the kit makes better films | a blind pair of films exists |

## Catches

Homes marked * were opened by the lander; the others are the miner's mapping.

| Claim | Home |
| --- | --- |
| Overlays anchor to the spoken phrase | `derived-turn-markers` * |
| Voice before picture | `audio-first-beat-pacing` * |
| A missing phrase must not become time zero (the source's `timing.ts` does this) | `derived-turn-markers` *, "absence is a result" |
| One job per visual | `one-function-per-visual` |
| On-screen text is not the transcript | `frame-direction` * |
| Cheap stills before a master | `verify-cheapest-artifact-first` * |
| A push focuses, a pull gives context | `movement-motivation` |
| Voice and cue text come from one script | `script-as-single-source` |

## Replica, banked

`shift-replica-vtc-distill-word-bound-recut`: the 2:45 distill demo film recut on a copy, same script and
voice, with word-bound cues, a designed camera and a composition table. CPU only, on Lynx, not blocked. It
decides whether the demo-film kit gains phrase-anchored cues, a camera over motion beats and a composition
count as defaults. The operator judges it as a finished film. Rows 1, 6 and 9 wait for that verdict.

## Builder spec: phrase cues in `skills/demo-film`

Nothing was changed there in this run. Version used: 0.1.8. The change covers rows 2, 3 and 4 and needs no
verdict, because it only lets a film say "on this word" and leaves existing films as they are.

1. **`tools/src/contract.ts`.** Add `PhraseCue = { phrase, occurrence? }` (occurrence counts from 1).
   `Moment.at` accepts it beside start, end and a number. Add optional `Moment.cues`, a map from name to
   `PhraseCue`. Add optional `Clip.onsets`: one integer per character of the beat's `line`, in ms from the
   clip's start. The clip hash does not change.
2. **`tools/narrate.mjs`, `tools/lib/audio.mjs`.** Synthesise through the provider's timestamped endpoint,
   write the returned audio, and store onsets from the alignment of the **authored** text, not the
   normalised one. Refuse an alignment whose characters are not the line. Keep the existing deadline and
   retry. A current clip without onsets stays current, so no film is re-narrated by the upgrade.
3. **`tools/remotion/timeline.ts`.** Build the voice (section 3) before the moments (section 2); it reads
   only beats and clips. Resolve a phrase as `voice.from + msToFrames(onset)`, then subtract the beat's
   start frame for `at`, or the moment's start frame for `cues`. Expose the result as `TMoment.cueFrames`.
   `momentWindow` is also called by `check.mjs`, so pass it the resolved time instead of resolving twice.
4. **`tools/check.mjs`.** Fail on: a phrase not in the line; a phrase found more than once with no
   occurrence; a phrase cue on a clip with no onsets or an estimated length; a word spoken before its
   picture starts (never clamp it to zero); a cue closer than a declared `CUE_TAIL_MS` to the start of the
   outgoing transition, or to the cut when there is none. Start the tail at 500 ms and call it a house
   value. The check reads `cueFrames`, the same value the component reads.
5. **`tests/`, `SKILL.md`.** Timeline tests with a full lead, a clamped lead and no lead; one planted fault
   per failure above; a mocked narrate response. Document the field and bump the minor version.

**How plumbline stays correct.** Numeric `at` values and numbers inside `props` keep today's meaning, ms
from the picture's start, and never receive the placement. Plumbline's numbers already had the lead
subtracted, so adding it again would put them early. Regression: `buildTimeline` output for the plumbline
and distill films is identical before and after, apart from the new empty field. To convert a cue, replace
its number with a phrase; never carry the subtraction over.

**Measure.** Before: the table above. After, on a copy of the distill film with onsets and phrase cues:
every cue within one frame (33 ms) of its onset on the timeline, in `vision` and in the no-lead control;
the planted faults all fail `check`; hand-typed cue numbers in converted heroes fall to 0 (distill has 26).
Re-read the 43 ms in the finished file separately. It is an audio-chain offset shared by every clip and
must not be folded into cues.

The anything2explainer note asks the same file for a rest after the last landing. Build the two together:
that check needs the cue times this one exposes. Gravitone has no seam today: its explainer holds one card
per line and has no cue inside a card.

## Built, 2026-12-08: phrase cues in demo-film 0.2.0

The operator approved the timing fix and dropped the recut film, so rows 1, 6 and 9 get no verdict from it.
Steps 1 to 5 of the spec are in the kit. Where the build differs from the spec, or adds to it:

- A refused alignment does not fail the clip. The paid audio is kept without onsets and narrate warns;
  only a phrase cue on that clip fails `check`.
- Onsets count UTF-16 code units, so a character such as an emoji does not shift the words after it.
- A phrase is verbatim and whole words. Leading punctuation is skipped, because its time is the pause.
- Also refused: a cue outside its own moment, and a phrase on a transition.
- A component reads `ctx.cue(name)`, which throws on an unknown name. `cueErrors` and `atPhrase` are
  omitted when empty.

**Cue error against the word**, on a copy of the distill film. The audio is byte-identical to the recut's,
so its stored forced-alignment onsets were used. The word each typed number stands for is the builder's reading.

| Cues | Before, ms | After, ms |
| --- | --- | --- |
| `vision`, voice leads by 333 ms, 6 cues | 27 to 553 late, median 307 | within 13 |
| `intro`, `usecases`, `arch`, `ideal`, no lead, 20 cues | 273 early to 380 late, median size 164 | within 13 |

- The control's error is typing; `vision` carries typing plus the lead. Its first cue was typed within 3 ms
  of the word and still landed 333 ms late.
- The after column shares its onsets with the cues, so it proves the arithmetic, not the aligner. Against
  pause ends in the audio, 14 cues have one within 100 ms: 13 land within 39 ms and `App Check` 70 ms late.
- Typed cue numbers in the copy's heroes: 26 before, 0 after. Two stills rendered from it show the `decides`
  label absent one frame before its word and present eight frames after.
- `buildTimeline` for distill and plumbline at all three balances is identical apart from the empty
  `cueFrames`, and `check` prints the same output. Neither project was changed.
- 19 planted faults in the kit all fail its tests, the original one among them.

**Still owed.**

- The timestamped endpoint was read in the provider's reference and stubbed, never called. The first real
  narration should confirm that the alignment spells the line.
- No film uses a phrase cue yet, and no finished file was measured. The 43 ms audio-chain offset remains.
- An existing clip gets onsets only through a new reading. Aligning the clip it already has, as the recut
  did, would keep the performance; the kit has no command for it.
- `check` compares the onset count with the line, not the clip hash. A line edited to the same length and
  not re-narrated passes, as a stale clip did before.
- The rest after the last landing (anything2explainer, row 1) is not built. `startFrame` plus the largest of
  `cueFrames` is the landing it needs; its threshold waits for the operator to see a pair.
