---
name: demo-film
description: Make a voice-first demo film or product video of a working app, compiled by Remotion from one film script - real app footage on one lane, motion graphics (a typed plate library plus 1-3 bespoke hero compositions) on another, ElevenLabs narration measured before anything is recorded, and cue-spotted ElevenLabs music beneath. Use when asked for a demo film, product video, launch or explainer video, motion graphics over app recordings, ElevenLabs narration for a screen recording, a Remotion cut of a live system, or an ad cut of an existing film. The cut is a command, not an editing session - narrate, music, capture (consumer adapter that asserts its claims and logs element rects), check, render at a balance (overlay, sandwich, led). Spend-guarded, key never printed. Invoke with /demo-film <film-dir> [narrate|music|check|render] [--balance b].
category: workflow
memory: project
version: 0.4.0
argument-hint: "<film-dir> [narrate|music|check|render] [--balance overlay|sandwich|led]"
---

# demo-film - voice first, recorder asserts, the cut is a command

A demo film of a live system is the one film whose picture is evidence. This kit makes it a
build artifact: one script (`film.json`) drives the narration, the music, the capture and the
Remotion cut, and every step is a command a person can run again when the product moves.

The craft lives in the registry (`registry.local` in `.ai/manifest.yaml`, default
`../ai-registry`). Below, **T/** is
`knowledge/media-generation/production-ops/live-system-demo-film/techniques/` there. Without a
registry checkout, work from this file and say so.

## Doctrine

1. **Voice first.** The narration is generated and *measured* before anything is recorded.
   Each beat holds for `max(clipMs, settleMs) + breathMs`; the capture paces itself to those
   holds and the cut is timed from them. The film's length is the sum of the holds, not of the
   clips. A beat with no current clip is held on an estimate and listed in `estimated`, so
   nobody mistakes it for a measurement.
2. **The recorder asserts.** The capture adapter drives the real app beat by beat and checks
   what the film claims. An assertion that fails is recorded and the take carries on; the run
   fails at the end, with the beat named. Figures a plate shows come from the run's `record`,
   never typed by hand. Cut or re-word a beat that cannot be shown; never show it failing.
3. **The cut is a command.** Changing one line re-synthesises one clip, re-times the film and
   re-renders; nothing else is touched.
4. **Lanes are measured.** Picture, motion, voice, music and fx are lanes; loudness is
   delivered to a number (-14 LUFS, -1 dBTP); music ducks under voice.
5. **Balance tiers.** Every moment carries a tier 1-3. One script, three renders: `overlay`
   (tier 1 only, ~15% motion over footage), `sandwich` (tiers 1-2, ~30%, footage framed in a
   device), `led` (all tiers, ~60%, motion leads and footage confirms). Render all three for a
   new film and let the operator pick by watching, not by argument.
6. **Library plus bespoke hero.** Plates, treatments and transitions come from the kit. A film
   may add 1-3 bespoke heroes in the consumer's `film/local/`; a fourth is a sign the library
   is missing a plate.
7. **Promise ledger.** A moment with a `claim` must sit in, or immediately before, a beat with
   `capture` footage that backs it. Motion may dramatise; it may not assert alone. `check`
   cannot see footage that a hero plays by itself: there the consumer's recorder has to assert
   the claim, and you say so in the report.
8. **An ad cut is re-authorship, never a trim.** A 20-45 s ad is a new script written via
   `knowledge/media-generation/narrative-craft/ad-concept-development` (the operator locks one
   concept), then narrated and rendered like any film.

## Order of work

Each step is cheap to change until the next one starts.

1. **Settle the presentation** with the operator, on paper: who it is for, the order of the
   capabilities, the one true episode, the change it promises, the length. Read
   T/`presentation-before-proof.md` before writing a line. A film can pass every gate below and
   still be rejected here.
2. **Walk the flow dry.** Drive the beats once in the real app with the adapter's own actions,
   no recording and no voice, and correct every line that does not match. A line written from
   memory spends money on a premise the product does not have. T/`prototype-the-cut-from-stills-and-a-dry-walk.md`.
3. **Audition the voice** on about thirty seconds of the film's own lines, several voices, and
   let the operator choose by ear. Pin it as `voice.voiceId`. T/`narrator-chosen-by-audition.md`.
4. **`narrate`**, then **capture**. Read `${CLAUDE_SKILL_DIR}/references/capture.md` before you
   write or change a capture adapter, or put more than one recording into a film.
5. **`music`**, after the narration is final: a moved edge makes the bed stale and is paid for
   again.
6. **`check`**, then **`render`** each balance.
7. **Cold read** of the full cut by someone who has not seen the script, with the questions in
   T/`cold-read-of-the-cut.md`. They must cover what the product is and what it changes, not
   only whether the proof is clear. Correct every overclaim.
8. **The operator watches and listens**, from `compare.html`.

## Consumer contract

Typed in `tools/src/contract.ts` (Zod; imported by Node 23.6 or later and bundled by
Remotion). Read it before writing a `film.json`. Absent values are omitted keys, never `null`
or `0`; durations are integer milliseconds.

```text
film/
  film.json            FilmScript: title, voice, breathMs, maxMs, music.cues (<= 3), style, beats
  local/index.tsx      the consumer's bespoke heroes, exported as `components = { VisionHero }`
  audio/               written by narrate and music (manifest.json, <beatId>.mp3, music-<cue>.mp3)
  take/take.json       written by the consumer's capture adapter (Take)
  out/                 rendered cuts, their reports, compare.html (keep it out of git)
```

- **Land things on words with a phrase, not a typed time.** At a chapter turn the voice starts
  up to 500 ms before its picture, so a time read off the clip lands late by that lead.

  ```json
  { "id": "vision", "tier": 1, "kind": "hero", "component": "VisionHero",
    "at": { "phrase": "Every screen" },
    "cues": { "arrive": { "phrase": "Pages arrive" }, "fits": { "phrase": "screen", "occurrence": 2 } } }
  ```

  - `at` starts the moment on the phrase's first word. `cues` are named landings inside it: a
    hero reads `ctx.cue('arrive')`, in frames from the moment's start.
  - Copy the phrase from the beat's `line`: same capitals, apostrophes and punctuation, whole
    words. A phrase spoken more than once needs `occurrence`, counted from 1.
  - It needs the clip's `onsets`, which narrate stores. A clip without them stays current;
    `narrate --only <beat> --force` makes a new reading with them and spends characters.
  - A number in `at` or `props` keeps its meaning, ms from the picture's start. When converting
    one, replace it with a phrase and drop any lead that was subtracted by hand.
  - A hero that waits for its word should show dashed outlines of what is coming. A nearly
    empty frame reads as broken.
- **Give a screen time to be read by splitting the beat.** The voice pauses only at the end of
  a beat, so two short beats hold where one long beat cannot.
- **Isolate small windows.** `ZoomToRect` with `isolate: true` cuts the footage to the element
  and centres it. Use it when the rest of the frame is empty or distracting.
- `KineticClaim` draws six words; `check` fails a longer text.

## Commands

Install the kit's dependencies once (they never enter the consumer's package.json), then run
from anywhere. `ffmpeg` and `ffprobe` must be on PATH.

```bash
npm ci --prefix "${CLAUDE_SKILL_DIR}"
node "${CLAUDE_SKILL_DIR}/tools/narrate.mjs" <film-dir> --dry      # plan: estimates, characters it would spend
node "${CLAUDE_SKILL_DIR}/tools/narrate.mjs" <film-dir>            # synthesise stale clips, measure all
<consumer capture command>                                         # writes <film-dir>/take/take.json
node "${CLAUDE_SKILL_DIR}/tools/music.mjs" <film-dir> --dry        # plan cue lengths from the holds
node "${CLAUDE_SKILL_DIR}/tools/music.mjs" <film-dir>              # generate stale cues
node "${CLAUDE_SKILL_DIR}/tools/check.mjs" <film-dir> --balance sandwich
node "${CLAUDE_SKILL_DIR}/tools/render.mjs" <film-dir> --balance sandwich     # repeat for overlay and led
```

### narrate

`narrate.mjs <film-dir> [--dry] [--only id,id] [--force] [--budget 8000] [--yes]`

- Voice id: `voice.voiceId` in film.json, else `ELEVENLABS_VOICE_ID`, else the pick saved in
  `audio/voice.json`, else a pick from the account library, which is then saved there.
- Model: `voice.model`, default `eleven_multilingual_v2` (still served on 2026-12-28). Newer
  models exist; the kit has not been run with them, so audition before switching.
- A clip is current while its hash (line, voice id, model, settings) matches the manifest and
  the file exists. Stale clips are re-synthesised, never reused; current ones are re-measured
  on every run, because the file is the truth.
- **`--force` overwrites a clip that was paid for.** Copy the mp3 and `manifest.json` first when
  you may want the old reading back.
- Speech arrives with a start time per character (`onsets`). An alignment that does not spell
  the line exactly is refused with a warning; the audio is kept, without onsets.
- `--dry` sends nothing: it prints the characters it would spend and the film length against
  `maxMs`.
- Exit codes: 1 usage or invalid film.json, 2 no key, 3 voice library, 4 over budget, 5 a clip
  failed (the manifest still records the clips that succeeded).

### music

`music.mjs <film-dir> [--dry] [--force] [--yes] [--budget-ms 120000]`

- One instrumental clip per `music.cues[]` (max 3). A cue is the span between its `from` and
  `to` edges on the hold timeline plus a 2000 ms tail.
- `gainDb` is the bed level before the 9 dB duck, default -18.
- Exit 4 when the music to generate exceeds `--budget-ms` without `--yes`. One bed under a
  three-minute film is longer than the default: pass `--budget-ms 185000`.
- Model `music_v2_5`; override with `ELEVENLABS_MUSIC_MODEL`. `music_v1` is removed on
  2027-01-31.

### check

`check.mjs <film-dir> --balance <b> [--json]`. Exit 0 clean, 1 with the list, 2 usage. It proves
from source: every component is frame-pure (a function of `useCurrentFrame()` and props; no
state, effects, CSS animation, clocks or randomness), no two plates collide, no moment outlives
its beat, no plate cuts its text, every `claim` has footage, the take has no failed assertion,
and every phrase cue has one honest time, starts inside its moment, and lands at least 500 ms
before the cut. Nothing is clamped.

### render

`render.mjs <film-dir> --balance <b> [--out f.mp4] [--stills s,s] [--dry]`

- Runs `check` first, then renders 1920x1080, 30 fps, h264/AAC to
  `<film-dir>/out/<title>-<balance>.mp4`, masters the loudness, and gates the result.
- Every render rewrites **`out/compare.html`**: all cuts in that folder side by side with their
  measurements. That page is what you hand to the operator.
- Exit 1 check failed, 2 render error, **3 a gate failed: the film and its `.json` report stay
  on disk** and the page marks it. Read `${CLAUDE_SKILL_DIR}/references/render-notes.md` on
  exit 3 for true peak or loudness, and before a first render on Windows on ARM64.
- `--stills` renders frames instead: for the cold read, for a look before a full render, and
  for a README.

## Spend guard and keys

- Run `--dry` before every paid run, and report the spend to the operator after it. `--yes` is
  the operator's word, not yours.
- The key is never printed; the tools log only where it came from. Order: `ELEVENLABS_API_KEY`
  in the environment, then `.env` files from the film directory's parent up to the git root,
  then the file named by `ELEVENLABS_ENV_FILE` (relative to the working directory, or to the
  `.env` that names it). One pointer keeps one key for many repos. Keep `.env` gitignored.

## Gates

A film is done when, for the chosen balance:

1. `narrate` reports zero `estimated` beats and the film length is within `maxMs`.
2. The capture finished with no failed assertion and `take/take.json` has rects for every
   `capture.targets` selector.
3. `check` is green.
4. `render` passed its gates: -14 LUFS (+/- 1), at most -1 dBTP, no black frames.
5. A cold reader answered the questions of `cold-read-of-the-cut` on the full cut, and every
   overclaim it found is corrected. `check` reads figures and footage, never verbs.
6. A person watched it and **listened** to it. The balance pick is the operator's, made by
   viewing all three. Until then the film is a candidate; say so.

## Project overlay

Per-repo state lives in the consuming repo, never in this skill:

- The film directory (default `film/` at the repo root; pass another path as `<film-dir>`).
- The capture adapter and its command (no default: the consumer writes it against `Take`).
  Name it in `film/README.md`, with every beat that was cut and why.
- Bespoke heroes in `<film-dir>/local/index.tsx` (default: none; the library only).
- `.env` with `ELEVENLABS_API_KEY` or an `ELEVENLABS_ENV_FILE` pointer, optional
  `ELEVENLABS_VOICE_ID` and `ELEVENLABS_MUSIC_MODEL`.
- `audio/` and `take/` may be committed or ignored: a stale clip is detected from film.json
  alone. A new film copies what it shares with an older one into its own folder, so removing
  the old film cannot break it.

## Tests

`npm test` from the skill directory runs offline with no key.

---

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill demo-film --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"demo-film","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

- `outcome`: `shipped` (the goal landed) / `partial` / `no-op` (ran correctly, nothing to do) /
  `parked` (designed or staged, deliberately not landed) / `failed` / `aborted`.
- `difficulty`: 1 mechanical; 2 the method as written; 3 real judgment calls or one detour;
  4 dead ends, rework or an operator course-correction; 5 partial or failed on the merits.
- `effort` and `tokens-est` (the drop in the harness's remaining-token counter since the skill
  was invoked) only when your harness shows them. Never guess one.
- `result` is at most 240 characters. `comment`, at most 2000, tells a reviewer what worked,
  what the method made harder, and which instructions were wrong, missing or ignored. No
  filesystem paths or email addresses in either.
- Never read run logs during a run. They are evidence about this skill for its reviewer, and
  reading them contaminates the next measurement.

**Project learning.** Only an observation that would change a future run: one dated line under
`## Skill improvement log` in the overlay that `## Project overlay` names, as a comment if that
file is YAML, TOML or JSON. Write only into an overlay that already exists, and only when local
edits are in scope; otherwise put it in the response. Write to a memory store only when that
is authorized.

**Method learning.** Identify the installation before editing anything. Read
`.ai/registry-installation.local.json`. Verify any link's actual target. For a pinned release, a
marketplace cache, a copy or an unknown installation, report a proposal and do not edit or
relink it. For a development link, edit the registry only when that checkout is within the task's
scope, run its gates, and commit only when authorized; otherwise report a proposal.
- A lesson goes into `LESSONS.md` as `## <version used> - <YYYY-MM-DD> - <project>` with short
  bullets. Label a proposal as a proposal. Passing structural checks is not field evidence.
- Every applied change bumps the version: patch for wording, minor for a changed step, major
  for a redesign. A lesson alone needs no bump. Stamped clauses are edited in the registry's
  `docs/skill-clauses/` and re-stamped, never in one skill.
- Keep project details out of the shared method.

**Domain learning** follows `## Knowledge sync` when present. Never invent a lesson or a lead to
fill a quota.
<!-- /clause: skill-reflection -->
