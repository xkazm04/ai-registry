# Lessons - demo-film

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets.

## 0.1.0 - 2026-10-18 - ai-registry

- **A library voice pick is not a stable identity unless it is written down.** The clip hash includes the voice id, so a voice chosen from the account library on each run would invalidate every clip the day the library ranking shifts. narrate saves the pick to `audio/voice.json` and reads it back before asking the library again; pinning `voice.voiceId` in film.json is still the finished state.
- **A dry run must not need the key, and the spend guard must fire before the key is looked up.** The budget test proves both: `--budget 10` exits 4 with no `key:` line in the output, so the guard cannot be reached only after a credential was read.
- **The file is the duration, not the manifest.** Current clips are re-measured with ffprobe on every run; the test seeds a manifest with `ms: 7` beside one-second mp3s and expects ~1000.
- **Music length depends on narration.** A cue spans beat edges on the hold timeline, so its hash includes the computed length: re-narrating a line inside the cue's span regenerates the bed. Run music after narrate, not before.

## 0.1.6 - 2026-10-28 - athena-portable

- **Method, a native desktop shell as the consumer.** The in-app sync mark the first consumer drew does not carry over: a shell whose windows are composited has no safe corner to paint, and a screen grab shows the desktop. The consumer's capture drew a full-window flash at the start and the end of the take, found both in the frames, and put every beat on the video clock with the two (offset and scale). Over takes of 15 to 40 s the measured drift was 0.05 to 0.15 percent. Proposal: describe the two-flash clock in SKILL.md as the alternative to the corner mark, and have `check` accept a take that carries `offsetUncertaintyMs` of one frame.
- **Method, the stage.** A screen grab recorded unrelated windows on the operator's desktop on the first try, because the application's main window was behind them. The capture has to lay out and restore the windows itself (exact region, topmost for the take, the window's invisible 8 px shadow border cut off) and the first frame has to be looked at before the take. The gate should not be able to pass on a driver that reports success while the picture shows something else.
- **Doc gap, target keys.** `rects` are keyed by the full target string as written in `capture.targets` (`window|selector`); a Callout's `selector` prop must equal that string, not the part after the bar. Neither the contract comment nor SKILL.md says so.
- **Doc gap, figures on motion-only beats.** A hero on a beat with no `capture` reads `ctx.record(key)` from the nearest earlier take beat that has the key. The consumer therefore carried every figure on the last captured beat. Worth stating in the consumer contract, since it decides where an adapter writes a record that only motion beats use.
- **Missing capability, one voice per film.** `voice` is a single spec, so a film with a narrator and a second speaker cannot be narrated in one run. Proposal: an optional per-beat `voiceId`, included in the clip hash. Not built; the consumer's film is single-voice for now.
- **Walk the flow before the voice.** A line written from memory ("nothing on the shelf fits, so she writes a command") was wrong against the real app, which offered a fitting library chore and a ten-question case form. Found by driving the beats once, after narration for those lines had been synthesised, so two clips were spent on a premise the product did not have. A dry walk with the capture's own driver, before `narrate`, would have found it for free.
- **Not yet measured.** The consumer's heroes pass `check` (seek lint) but have not been rendered, and the full take has not been recorded; nothing in this entry says the render lane is clean.

## 0.1.6 - 2026-10-29 - athena-portable (second round)

- **Audition the narrator on the film's own lines.** The first narration was accepted at the kit's default delivery settings and heard as monotone only after the whole film was cut. Five voices read one thirty-second passage of the real script at looser settings (stability 0.35, style 0.4); the operator chose one by ear. Cost was a few hundred characters per voice. See the technique narrator-chosen-by-audition.
- **Script for speech.** No "Part one" announcements, an introduction and a thank-you sign-off, short transitions spoken over the section plates. The plates stayed; only the spoken line changed.
- **A music bed made after narration.** The cue spans the first beat start to the last beat end; the kit sizes it to the hold timeline plus a 2 s tail (170.1 s for a 168.1 s film) and regenerates it when narration moves. Set gainDb to -20 (about 10 percent) on top of the kit's ducking. Operator verdict: the bed improved the feel. The final master came out at -14.84 LUFS, peak-limited, inside tolerance.
- **Missing capability, music candidates.** Generation accepts two concurrent requests per subscription; five candidates needed two passes. A kit command that auditions N candidates at a given length, mixed under a sample, would remove the hand-written script this round used.
- **Doc gap, per-beat settle versus clip.** A beat whose clip is shorter than its settle holds on the settle; the film length is the sum of holds, not of clips. Worth one sentence in SKILL.md because it decides how long a bed must be.
- **Method, an existing install is a stage.** When the product's own pages already show the capability, a retake through those pages (a hub page, a studio with finished steps, a settings page) needs no first-run state and no second instance of the app.

## 0.1.7 - 2026-11-30 - distill

- **Method, a browser extension with an on-device model as the consumer.** The capture drove real Chrome, not the test Chromium, because the film's claim was "on this device". A film profile of its own took the model by copying `OptGuideOnDeviceModel` and `Local State` from the person's Chrome profile (8 s, 4 GB). Playwright's default arguments had to go (`ignoreDefaultArgs: true`): they include `--disable-component-update` and friends, and the model then reports unavailable. Without them, `--user-data-dir` must be passed by hand; forgetting it opened the person's own running browser. The unpacked extension loaded through the browser session's CDP `Extensions.loadUnpacked`, which needs `--enable-unsafe-extension-debugging` and is refused from a page session.
- **Method, Chrome stops painting what it thinks nobody sees.** A window positioned off screen, a second tab in the same window, or a second window opened later all froze the recorded page. The fixes: `--disable-backgrounding-occluded-windows --disable-renderer-backgrounding --disable-background-timer-throttling`; a side panel page opened in its own window (CDP `Target.createTarget` with `newWindow`), never as a tab; and that window closed as soon as its beats were done.
- **Method, the CDP screencast goes stale while the GPU is busy.** During on-device inference the screencast kept sending old frames: the picture showed "Reading..." long after the result was on the page. A screenshot every 300 ms showed the truth. Mixing the two sources in one cut flickers, because they disagree for a frame, so each beat uses exactly one: screenshots where a model works, the screencast where the motion is typing. Proposal: the kit's consumer contract should name frame-source choice per beat.
- **Method, frame time is arrival time.** The screencast's `metadata.timestamp` is not the wall clock. Windows cut against `Date.now()` picked the wrong frames until each frame was stamped on arrival.
- **Method, a beat's window ends on its end state.** A window started at the action and held for the clip ended before a slow model answered, so the result was never seen. `from = max(recordingStart, endState + linger - hold)` always shows the result. A beat whose point is the result (a translation) lingers for most of its hold, so the before-picture is a flash, not the content.
- **Method, record each page's size when its recording starts.** A later beat narrowed the same page for a side panel before the cut was made. One segment came out 1440 px wide, and the joined take showed a green band where the sizes met.
- **Method, live AI makes the gate earn its keep.** The recorder's assertions caught a translated page still in the source language, a cloud check answering busy (429/5xx) on every claim, an on-device layout that never finished, a date misread from a photo ("31. 3." as "3. 3."), and a narration line claiming a draft guide where the screen showed an example guide. Beats were cut or re-worded rather than shown failing; the film's README states each cut.
- **Method, close finished tabs.** Tabs left open after their beat kept running background model work and held the single on-device session, so later beats' tasks hung for minutes. Each beat closes its pages when it is done.
- **Operator review, the shape of the film.** The first cut opened on a feature, held mostly foreign-language screens, put the strongest local example first and left a minute unused. The operator asked for a spoken greeting over a title, an explanation of the idea and the architecture as motion diagrams, use cases in the viewer's language before the foreign ones, and a closing vision with the ideal architecture. Worth a line in SKILL.md: open with a greeting, show results in the judges' language, and spend the time budget.
- **Applied fix, 0.1.8.** Remotion ships no compositor for Windows on ARM64, so `renderMedia` threw "Unsupported architecture on Windows: arm64". `render.mjs` now passes `binariesDirectory` from `REMOTION_COMPOSITOR_DIR`; point it at an x64 compositor package installed apart, which runs under emulation. Verified with a full render of a 2:45 film: gates pass, -14.08 LUFS.

## 0.1.8 - 2026-12-08 - distill

- **A time read off a clip is not a time in the film.** Heroes typed cue times measured in the voice clip and counted them from the picture. At a chapter turn the voice starts first, so every cue in that beat was late by the lead: 333 ms in `vision`, on a number typed within 3 ms of its word. plumbline had subtracted "about 330 ms" by hand, one frame off where the lead was 367.
- **Typed times were wrong without a lead too.** In the four beats with no lead, 20 typed cues sat between 273 ms early and 380 ms late. Fixing the clock alone would have left that; naming the word removes both.
- **Applied fix, 0.2.0.** `at` and `cues` take a phrase, resolved through the voice's placement, and `check` reads the frame the component draws from. On a copy of the film all 26 cues land within 13 ms of their onsets. The timestamped endpoint is tested against a stub only.

## 0.2.0 - 2026-12-22 - dowser

- **Method, a film can pass every gate and fail as a presentation.** Three films of one product in a day. The first (89 s, one ticket followed to its proof) passed `check`, the render gates and two fresh viewers, and the operator rejected it: no introduction, no value at a high level, few features, close-ups in place of overlays. The viewers had been asked whether the proof was clear. The second (2:55) was a tour that led with the newest feature, "often not a real problem". The third (2:49) followed one true evening from the product's own records and was published. Now the techniques presentation-before-proof and cold-read-of-the-cut.
- **Method, verbs pass a fact gate.** The consumer's build read every figure, time and quote from records and stopped on a mismatch. A cold reader still found "drafts the fix" (the product posts evidence, no text) and "proves when the work is done". One of them came from a button label in the product.
- **Verified live, the timestamped endpoint.** All 12 clips of the third film carry onsets, and its heroes land on words through `cues`. The note in SKILL.md said it had only met a stub.
- **Method, heroes that hold the footage.** Every beat was a hero. Each application window was filmed as its own clip, whole, with a camera that steps the page frame by frame, and the hero placed it beside large type. Re-filming one window took seconds and left the rest alone. The price: `check` sees no `capture`, so the promise ledger has nothing to hold. The assertions then have to live in the consumer's recorder. Proposal: let a hero declare the clip that backs a `claim`.
- **Method, waiting for a word leaves the frame empty.** Drawings that appear on their word gave openings with one label on a dark ground, which a cold reader called broken. Dashed outlines of what is coming fixed it.
- **Method, splitting a beat is how a screen gets reading time.** The voice pauses only at the end of a beat.
- **Friction, the music budget.** The default of 120,000 ms is shorter than the one bed of a three-minute film. The run needs `--budget-ms 180000`.
- **Friction, true peak.** The second film failed the gate twice by less than 0.2 dB. An `alimiter` pass at four times the sample rate, with the picture copied, fixed it outside the kit. The third passed without it. Proposal: offer that pass in `render`.
- **Method, one film gives the pictures for the README.** `--stills` on a copy of `film.json` without the caption moments gave 14 clean frames in under a minute, for the repository's README and the submission's gallery.
- **Method, a new film must not lean on the old one's folder.** The third film imported its camera and a build config from the first. Both were found missing only by running the recorder after the old folders were removed. Copy shared parts into the new film's folder when it starts.

## 0.3.0 - 2026-12-28 - ai-registry

- Text review with offline tests; no narration, music or film was made. 0.4.0 is unproven on a film.
- **`KineticClaim` dropped every word after the sixth without a message.** `check` now fails and
  names the lost words.
- **No render ended in something to compare.** `render` rewrites `out/compare.html` with every cut,
  its measurements and any failed gate. The example `--out` also wrote to the current directory.
- **The order of work was missing.** Two films were rejected as presentations, and one paid for lines
  the product does not do. The body now starts with the presentation, a dry walk and a voice
  audition, and points at the techniques those runs produced.
- **Joining several recordings into the one take video was undocumented**, and three consumers
  worked it out alone. It is in `references/capture.md` with the target-key and `record` rules.
- Still open: a voice per beat, auditions as a command, a hero that declares its backing clip, and a
  limiter pass inside `render`.
