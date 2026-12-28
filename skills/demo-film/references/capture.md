# The capture adapter

Read before writing or changing a capture adapter, or before a film uses more than one
recording. The adapter is the consumer's code, because it knows the app. It reads `film.json`
and `audio/manifest.json` for the holds, drives each `capture.beat`, asserts what the beat
claims, logs the rects of `capture.targets`, and writes `take/take.json` (`Take` in
`tools/src/contract.ts`). In the registry's `live-system-demo-film/techniques/`, read
`recording-that-asserts-its-claims.md` for every adapter, `frame-stepped-page-capture.md` for a
browser page and `native-window-grab-with-measured-clock.md` for a desktop application.

## What the kit reads

- `rects` are keyed by the **full target string** exactly as written in `capture.targets`. A
  plate's `selector` prop must equal that string, window prefix included.
- Coordinates are video pixels. `clicks[].atMs` counts from the beat's `startMs`.
- `record` holds the figures a plate may show. A hero on a beat with no `capture` reads the
  nearest earlier take beat that has the key, so write a figure that only motion beats use on
  the last captured beat before them.
- `error` on any take beat fails `check`.
- A beat without `capture` is a pure motion beat.

## Timing

- **Look at one frame before the take.** The recorder can report success while it films another
  window. On a desktop, lay the windows out and put them on top; delete a test grab that caught
  the operator's other work.
- **Time the take by the video, not the wall clock.** Real-time recorders drift. In a page, draw
  a small grey sync mark per beat, read it back from the frames, clamp each window to the last
  frame that still shows its own mark, and paint the mark out. In a native window, flash the
  whole window once at the start and once at the end and map every beat between the two flashes.
  Write what is left as `offsetUncertaintyMs`.
- **Never let a jump land in a window.** When the next film beat is not the app's next beat, jump
  to the beat before it first, off-window, then play the target in place.
- **`capture.from: "ready"`** starts the footage once the end state is on screen and still. Use
  it for a beat whose action is only a page change, a load or a window opening.
- **End on the end state.** When a slow model or service answers inside the beat, take the window
  back from the answer (`from = max(recordingStart, endState + linger - hold)`), or the result is
  never seen.

## Real browsers

- Browsers stop painting windows they think nobody sees. Keep the recorded page in its own
  visible window and turn off background throttling and occlusion.
- A screencast can go stale while the GPU works. Use one frame source per beat: screenshots where
  a model works, the screencast where the motion is typing. Mixing both in one cut flickers.
- Stamp frames on arrival; the screencast's own timestamp is not the wall clock.
- Close each beat's pages when the beat is done; left open, they keep background work running.

## More than one recording in one film

The contract has one `video` per take. Record separately, then join before writing
`take.json`:

1. Note each recording's size when it starts, not later: a beat may resize the page.
2. Bring every segment to one size, frame rate and pixel format, padding instead of stretching.
3. Concatenate them in film order into one file, and move each beat's `startMs` and `endMs` by
   the offset of its segment. Scale and shift its `rects` and `clicks` with the picture.
4. Look at the frame on both sides of every join before running `check`.

The other way is a hero that plays its own clip, whole, beside large type. Re-filming one window
then takes seconds, but `check` cannot tie a `claim` to that clip, so the recorder must assert it.
