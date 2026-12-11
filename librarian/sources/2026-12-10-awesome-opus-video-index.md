---
source: "github:zhuyansen/awesome-opus-5.5-video @ 7551c2db"
kind: reference-index
url: https://github.com/zhuyansen/awesome-opus-5.5-video
title: "Awesome Claude 5.5 Video, read for code-rendered music visuals"
author: "zhuyansen (curator; generated daily from the curator's site); the two prompts read are by one creator, kloss_xyz"
words: 1830
refs_found: 3256
refs_distinct: 3256
refs_ranked: 179
refs_read: 4
refs_untriaged: 16
waves: 1
fetches: 6
extracted: 13
accepted: 1
declined: 0
leads: 3
already_covered: 7
untriaged: 16
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 0
run_id: shift-agent-coded-video
siblings: 0
rescan_when: "r24 of the music-clip ad, which opens on the kept spectrogram terrain, is judged; or 8 weeks elapse (2027-02-04)"
---

# Awesome Claude 5.5 Video, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `agent-coded-video` (one repository). The question was narrow:
does this list hold anything for the code-rendered visualizer that opens our music-clip ad?

**Class and licence.** A second-hand reference index. It has no licence ("All works belong to their
creators; inclusion grants no license"), so this note holds links and our own paraphrase, never prompt
text. The repository is a generated mirror: a daily workflow rebuilds README, `cases/` and
`cases.json` from the curator's site. The prompt text is not in this tree. `cases.json` gives a source
URL for each prompt and nothing more. The 12-10 image-prompt run reached verbatim prompts through the
curator's upstream site repository; this run did not check whether the video prompts sit there too.

**What the list is.** 3,256 posts from 1,453 creators, admitted on views (5,000 or more) and on the
creator's own statement of which model made the work. Its own words: "As stated by each creator; not
independently reproduced." So no entry is evidence that a model made anything. 713 entries point to a
prompt (357 full, 356 brief). Recomputed outside the clone, with our own script, from `cases.json`:

- Model counts: 3,042 / 172 / 132 for the three models README names. All three hold. README leaves out
  a fourth model with 25 entries.
- Entries and prompts per category sum to 3,256 and 713. Holds.
- Tools named in `tools_reported`: three.js 416, Blender 365, Claude Code 189, ffmpeg 66, Remotion 34,
  HyperFrames 34. The miner reported 409 and 350 for the first two, from a matcher we could not
  rebuild. The gap changes no outcome.
- The audio band (titles about audio, music, beat, visualizer, sound, song, rhythm, typography): 179
  entries, 31 with a prompt, 17 full. The miner's regex gave 205, 36 and 20. The size of the band
  depends on the regex; either way it is about 6% of the list.

**Boundary.** Agent-written video here is mostly three.js and Blender. Code-rendered work driven by
audio is a thin slice, and the list holds no practice with local video models.

## Triage

The bar is +3 (gain minus risk). G/R/C means gain, risk and cost.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | A visualizer that marks moments in the song needs the structure layer, not energy alone. Every visual event comes from the map, is listed in it, and is checked to within a frame | 1/0/S, +1 | **accepted 2026-12-11** at the replica's verdict: boundary amendment on `track-map-before-treatment` (see Verdict; the miner scored +2) |
| 2 | Give each musical element one visual job, and transform one idea across the song | - | covered: `one-function-per-visual`, `motif-establish-vary-payoff` |
| 3 | Cuts land within a frame of the beat map | - | covered: `music-spotting-against-picture`; cuts in gravitone's shot list are on the grid by construction |
| 4 | Every frame is a pure function of time; render headless in chunks | - | covered: `seek-stable-composition-authoring` |
| 5 | Accept a loop only if the last-to-first frame difference is no larger than a normal frame step | - | covered: `join-seam-continuity` |
| 6 | Make a low-res motion preview first | - | covered: `verify-cheapest-artifact-first` |
| 7 | Capture by stepping a headless page and encoding with ffmpeg | - | covered: `frame-stepped-page-capture` (from the tools field only) |
| 8 | Leave the music untouched apart from gain; about -14 LUFS, true peak under -1 dB | - | covered: `loudness-and-peak-acceptance` |
| 9 | The track's own spectrogram as ground in depth: the bass a lit river, harmonics as ridges, each structural moment one effect | - | replicated (CPU), operator kept arm s 2026-12-11: r24 of the ad opens on it. A production choice, nothing for the corpus beyond row 1 |
| 10 | A tape clock: world time integrates the measured playback speed, so the picture slows and freezes with tape-stops | - | lead: only for music that bends tempo, and no kept track does |
| 11 | A poster grid over footage, with treatments travelling across the cells on the beats | - | lead: needs footage, and the ad's opening has none |
| 12 | A community motion-style library (99 styles with sound palettes; code MIT, docs CC BY-NC 4.0) | - | lead: the operator's 12-10 template verdict stands (no edge), so nothing is argued against it |
| 13 | Inclusion by views plus the creator's claim, model unverified | - | boundary, recorded above |

Counts at mining: 0 accepted, 5 leads, 7 covered, 1 boundary, 16 untriaged, 1 held replica row. After
the 2026-12-11 verdict: 1 accepted (row 1), 3 leads, row 9 closed by the replica. Rows 1 and 9
were scored under Phase 5. Rows 10-12 are leads under the corroboration table.

## Row 1, re-scored from +2 to +1

The miner banked row 1 at +2 as a second voice on an 11-20 lead: "track-map-before-treatment lacks
the phrase and clean-point layer" (backlog `shift-apply-gravitone-music-structure`, now landed in
gravitone as `lib/music-clip/structure.ts`). Counted by author, the voices are:

- **The operator**, in the 11-20 r23 verdict. The complaint was that the ending cut the refrain in half,
  and that the tools could not tell calm from active or where to join two cuts.
- **gravitone's `structure.ts`.** Its header (lines 5-8) blames the r23 cut on the missing phrase.
  This registry's own shift wrote it in answer to that verdict, so it shares the operator's root and is
  not an independent voice.
- **kloss_xyz**, in two prompts we re-opened this run (full prompts, 1,968 and 5,027 characters on the
  curator's pages; read through a summarizer and asked for exact wording). The code-made music video
  says to analyse the song before any visuals, to export a timing map of "beats, bars, sections, hits",
  and that "every visual event reads from the map and is listed in it". Its critic list asks that "every
  cut, hit and visual event" fall within one frame of the map. The Blender scene loops and maps each
  structural moment (a tape-stop, a drop, a power-down) to one effect.

**kloss is not a second voice on the 11-20 lead.** Neither prompt names a phrase, a clean point or an
exit. kloss supports a different claim: a visualizer that marks moments needs more than energy. The
operator's verdict did not raise that claim, because it kept the energy-driven visualizer b and found
fault with the ending. The two claims are not one idea, so there is no convergence.

**Against the target.** The technique's "When not to use it" exempts "a loop-based visualizer that
reacts to the audio frame by frame". kloss's Blender loop reacts to structure, so it sits next to that
exemption. It shows one creator's choice, though, not a failure of energy-only work. That is not a
refutation. The rest of the miner's draft is already in the technique: its rule that every timing goes
through the map, and its "add it to the map rather than computing it locally". Score: gain 1 (a
boundary case) and risk 0 (both prompts and the target re-read), so +1.

**Return condition.** The replica below is the test. If its spectrogram arm wins in the calm window
because its events came from structure points, or r24's visualizer is built on points and the
operator's verdict credits the events, the boundary sentence comes back as applied evidence. Draft
for that day, appended after the first sentence of "When not to use it", with every existing sentence
left standing:

> That exemption covers a visualizer that only follows the sound. One that marks moments in the song (a
> drop, a stop, the point where another picture takes over) addresses those moments through the map like
> any shot, and lists each one in the map before it is drawn.

## Held: one CPU replica (judged 2026-12-11, below)

`shift-replica-acv-spectrogram-terrain` (backlog, held, `render.device` "cpu", about 30 CPU minutes,
no paid call). It remakes row 9 in Canvas 2D inside the r23 ad page, beside r23's kept visualizer b.
The only difference between the arms is the visualizer. It is judged where b is weakest: 1.873-7.63
s, where b shows only its MID ribbon. The r23 row recorded that "a design that needs all four lanes to
look good will look thin for its first six seconds". A spectrogram of a calm intro may be just as flat,
so that is where the arm wins or fails.

- **Use:** which visualizer opens r24 of the music-clip ad.
- **Inputs checked present this run:** the r23 replica folder (`window/arm-a.wav`, `lanes-a.json`,
  `full-r23.js`, `verdict.json`), and the operator's `timeline.json` and track wav, whose sha256
  matches r23's setup.
- **Not an input:** the timeline has no structure points yet. The row computes them with gravitone's
  pure `buildStructure` from fields the timeline already holds (track, beats, bands, intensity, sections,
  lyrics, voice), so it needs no model call.
- **A trap for the replica seat:** the ad's intro is a join (track 0-5.715 s, then track 166.766 s
  onward), so the calm window straddles it, and any track time must go through `lanes-a.json`'s mapping.

## Verdict (operator, 2026-12-11)

The operator's pick on the review page was Y, which `shift-review verdict` revealed as **arm s, the
spectrogram terrain**, over arm b, the r23 visualizer kept on 2026-11-20 (`verdict.json`, pair `ad`).
Per the row's `use`: r24 of the music-clip ad opens on s, and row 1 returns as applied evidence.

What the replica made and measured (item folder, read by this lander before cleanup):

- **Setup.** 490 r23 files copied, 0 sha256 mismatches; the track wav sha256 matches r23's setup.json.
- **Structure.** gravitone's `buildStructure` ran from copies of origin/main 19c89737, sources
  unedited. In ad time it gave points at 1.873, 7.63 (bar 88 turning active) and 11.465 s, and bars at
  1.873 (calm), 3.796 and 5.715 (building) and 7.63 (active).
- **Events, listed before drawing** (`events.json`): entry 1.873 (point), ghost 3.796 (bar), grid
  5.715 (bar, at the join), fold 7.63 (bar turning active; b folds at 9.546), handover 9.552. The
  handover kept r23's time: no exit point lay within one beat (0.479 s).
- **Checks.** Each event is 0 one frame before its time and above 0 one frame after (`checks-s.json`
  pass). The guard held: no random factor, no stem or instrument label, every spectral value from
  `spectrum-a.json`. `render.mjs --check` seek-stable on both arms.
- **Render.** 1553 frames, 51.78 s each (r23 ending x, so not the row's 1323), s at 0.050 s/frame
  and b at 0.048; b byte-identical to the kept r23 render.
- **Discrimination** (mean absolute 8-bit RGB difference): 0.395 over the whole ad, 1.489 over
  0-13.39 s, 2.462 in the calm window 1.873-7.63, 0.013 after 13.39 s (encoder noise).
- **Director's read, opinion only:** the top third is flat in the calm window, the river is invisible
  before the band (no energy under 84 Hz), and the strip under NO VIDEO reads as a scribble. The card
  footer still says BAND ENERGY OF THE MIX on both arms.

**What landed.** The return condition's first branch, read narrowly. The operator picked the whole
visualizer in a sighted pair, on one track; the verdict does not say the listed events were why. So
the amendment states the boundary from the source, adds the replica as one sighted case, and says
what it does not show. It sits after the first sentence of "When not to use it" in
`track-map-before-treatment`, with every existing sentence left standing.

**Not decided here.** Whether r24's events should keep the hand-placed handover; the footer label;
whether the river needs a floor below 84 Hz. Those are r24's to settle. The item folder's media
(about 263 MB on disk before cleanup) is cleaned by run id after this landing; its JSON records stay.

## Seams

- **Row 1, the event list and one-frame check, is not a seam today.** The ad page lives in this
  registry's run folder, not in gravitone's tree, so there is nothing to apply until the ad moves into
  `pipeline/music-clip/`. No builder spec.
- **Rows 10-12:** none.

## Leads

- Row 1: returned 2026-12-11 and landed (Verdict, below).
- Row 9: closed 2026-12-11 by the replica's verdict (arm s kept for r24).
- Row 10: returns when a kept track bends tempo (a tape-stop or a slowdown).
- Row 11: returns when an outro or an edit plays over our own film frames and wants a beat-driven
  treatment.
- Row 12: returns only if the operator asks for a style kit again. Read its "Sound palette" and
  "Engine" sections first, and reuse only the MIT code.

## Not read

- 709 of the 713 prompts. No X post was opened; the four prompt pages read were the curator's copies.
- The 3,077 entries outside the audio band, which were read as metadata only.
- The zh-CN mirrors, which hold the same data.
- The sibling list `yihui-dev/awesome-opus5-5-videos` ("301 recreated viral video effects"), named as a
  resource on one entry. It is a candidate for a later plan.
- Whether the curator's upstream repository carries these prompts verbatim.

Fetches: the miner made 4 (kloss x2, aimikoda's poster grid, the risograph style page). This lander
made 2, re-opening both kloss pages to check wording.

## Untriaged

Full prompts in the audio band that nobody opened, by `cases.json` id (each prompt page is on the
curator's site under that id): twoclipping 2102554209166000267 (a beat-synced showreel from real
clips), twoclipping 2103273003555402193 (a UI motion showreel; most likely of these to hold a
checkable pipeline detail), kloss_xyz 2103557735086428547 and 2116612471880610054, techhalla
2103411244468498547, aimikoda 2113764485429125125 and 2114356633849516157, donaldjewkes
2102801274173587569, johnknopf 2103698854399099057, Michaelzsguo 2102592355165782312,
doubleunplussed 2103697580421181894, riku720720 2102515055116063144, minchoi 2110001964402831512,
morpheusdv 2102910531560731063, pradeepXkapoor 2124585991663153497, kelanoo 2108199183983497433.
