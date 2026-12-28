---
source: "youtube:FIy1yjhyFLU"
kind: second-hand-survey
url: https://www.youtube.com/watch?v=FIy1yjhyFLU
title: "This Isn't Real. Opus 5.6 Made All of It in 3D"
author: "Stefan 3D AI"
words: 1691
extracted: 10
accepted: 0
declined: 0
leads: 4
already_covered: 2
untriaged: 4
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 5
run_id: shift-1228-code-built-nature-film
siblings: 5
rescan_when: "a renderer, render-farm manual or film pipeline not written by a Claude model documents a per-frame check that runs inside the render job; or the replica shift-replica-1228-ant-film is judged; or 8 weeks elapse (2027-02-22)"
---

# Code-built nature films, mined under /shift, 2026-12-28

Plan `plan-20261228-001813`, cluster `code-built-nature-film`. One video, one channel. It is a survey with a
sponsor inside it, so it yields leads. Its question: what do makers say carried the realism, and does it hold here?

The extraction came from two makers' own repositories, neither of them linked by the video:

- **SQ**, `github:Zambrini/squirrel-view-opus-5-6` at `58a137c` (MIT): a 30 s squirrel's-eye film, Blender Cycles.
  Not the squirrel in the video, which is a playable game ([00:04:42]).
- **CG**, `github:BubbleBrainBB/awesome-fable-5.2` at `94ce31e`, `cat-garden/README.md` (no licence, facts only):
  a 110 s cat's-eye film on a path tracer written for it, with its own list of defects.

## Outcome

Nothing lands. **The realism question stays open:** no maker ran a control, so nobody can say what carried it. SQ
lists its steps unranked; CG names what breaks the illusion (rounded shapes, bald moss, grass the body does not
move, boiling noise, a head too steady). Whether it holds on this machine is what the replica being made tonight
tests. Nothing about it is claimed here.

## Triage (lander's scores; accept needs GAIN - RISK >= 3, intake 2.23.0 Phase 5)

| # | Row | Shape | G/R/C | Net | Decision |
|---|---|---|---|---|---|
| 1 | Check each frame where it is rendered, and discard the process that failed | technique | 2/0/2 | +2 | untriaged, queued as `cbnf-check-frame-where-rendered` (miner 3/1/2) |
| 2 | Stills and contact sheets cannot show a defect that lives between consecutive frames | amendment | 2/2/1 | 0 | untriaged; a rewrite, so a proposal (miner 2/3/1) |
| 3 | Time a frame from the finished scene | amendment | 1/0/1 | +1 | untriaged |
| 4 | Move an embodied camera from events, not a noise layer alone | technique | 2/0/2 | +2 | lead, render-bound |
| 5 | Spend samples by passage | amendment | 1/0/1 | +1 | lead |
| 6 | Change detail level under a blink or a cut | amendment | 1/0/1 | +1 | untriaged |
| 7 | One plan drives picture and sound | technique | - | - | catch: `sound-effect-generation/picture-as-timing-brief`; two more makers |
| 8 | A person must watch and hear it | - | - | - | catch: `verify-cheapest-artifact-first`, rung 5 |
| 9 | Vendor shows code-rendered film and mouse-only 3D work | currency | table | - | lead: no application's clock it resets was found; vendor page not re-read by the lander |
| 10 | Rent a GPU by the hour for agent renders | lead | table | - | lead, weak: the sponsor's claim |

## Row 1: what the promotion read found

Read whole: SQ `src/render.py`, `make.sh`, README; CG README. The mechanism is real. `render.py` `hole()` measures
the share of exactly black pixels in each frame just written; above 2e-5 it deletes every frame that process wrote
and exits. The README reports the fault it answers: in long runs Cycles sometimes drew the limbs as black shapes,
cause not found, GPU memory the maker's best guess.

**Why the convergence point was struck.** The miner counted CG as the second voice. It does not carry a point:

- Both renderers were written by Claude models. Agreement may be one prior seen twice.
- They check different things. SQ looks at the picture for a value that should not occur; CG counts accumulated
  samples per pixel. CG discards one frame, not the process's batch.
- CG's guard never fired in its full render. Only SQ reports the fault.

The lander looked for a voice outside that family. A Deadline forum thread
(forums.thinkboxsoftware.com/t/checking-for-bad-frames/658, 2007) has farm users with the same problem, frames that
"do not render completely or correctly". Their check runs **after** the sequence and compares each file's size with
its neighbours, which is the opposite design. It supports the hazard, not this rule. Blender's tracker lists a
Cycles report titled "Cycles renders black frames after random number of rendered frames" (#38517); the page
returned 403, so it is a title only. A third page could not be read.

So GAIN is 2 (a technique outside the scan's top 15) and RISK 0. The row waits for a real second voice.

**Corrections the draft needs before it lands:**

- *Neighbour comparison is contested, not wrong.* The miner's draft forbids it because CG's outlier score flagged
  543 of 3,300 frames, and the eight highest were normal picture. The farm user calls a file-size comparison
  "99.9% accurate" on uncompressed files. Likely discriminator: fast motion close to the lens. Untested.
- *SQ's remedy cannot tell "unfinished" from "faulty".* `render.py` exits 3 for both, and `make.sh` restarts up to
  60 times. A frame that is legitimately black in part, or a fault that repeats, burns whole batches until the
  loop runs out. Give the fault its own code and stop when the same frame fails twice.
- *The threshold belongs to the scene.* SQ skips frames with the eyelids shut; any film with true black needs its
  own list or another impossible value.

**Prior art, opened:** `silent-defects-get-a-code-or-an-error` owns defects "the input already determined". This is
the other half: input correct, renderer state gone bad. No conflict, so it would be a sibling technique in
`video-assembly`.

**Proof that would decide it (CPU, no model):** on frames already on disk, blank one object in frame k of a batch.
Compare the check inside the loop with the finished-film check: frames rendered after the fault, and faults missed.
Floor: no sound frame rejected, including the darkest passage. Seam: our Blender trailer's three-lane, resumable
render script, which tests no frame; its checker reads only the finished film.

## Row 2: why it stays a proposal

`verify-cheapest-artifact-first` says "do not render a video to look at motion". Row 2 makes that sentence false for
one class: noise that changes each frame, sparkle on detail thinner than a pixel. That is a rewrite (+2 risk). The
evidence is also thinner than the miner's report reads: CG says the noise "will boil" and then that playback was
never watched, so it is inferred. Proposed wording, for the operator:

> A contact sheet shows easing, layout and cuts. It cannot show a defect that exists only between consecutive
> frames. For those, render a short full-quality run of consecutive frames from the riskiest passage and play it.

**Decided 2026-12-28 by the operator:** add the exception. Landed as a section of `verify-cheapest-artifact-first`; the
evidence is unchanged and still thin, and the page says so.

## Leads

- **Row 4, embodied camera.** Gait phase advances with distance in both films. Gaze differs: SQ keys timed jumps
  (`film.py` `sacc`), CG drives springs from a script of what the animal looks at. Neither compared them, and CG
  judged itself "closer to a stabiliser". No proof banked: the film being made has no first-person passage, so a
  scene with a purpose is missing. Returns when a production has a first-person shot.
- **Row 5, samples by passage.** SQ uses 26 to 56 and says gain above about 26 is invisible behind strong motion
  blur, from the maker's own paired-seed test, data not published. Cycles only. Returns when a local Cycles render
  is long enough to matter.
- **Row 9.** Returns when an application here depends on an agent driving a 3D editor by mouse.
- **Row 10.** Returns when a local render outgrows this machine.

## Untriaged

- **Row 3.** CG's estimate was off by 2 to 3 times because it was measured before the heavy geometry existed; the
  first full render was aborted after 36 minutes. One maker.
- **Row 6.** SQ `scene.py` `Film.set` swaps in finer branches only while the eye is among them, and the maker's
  comment places the change "in a blink, a cut or out of view". One maker.

## Not verified

- The ant film, the night search and the rain race: posts on X returned 402 to the miner. What is known is the
  narrator's reading. That the ant film used Blender is his guess ([00:06:02]).
- Neither film was watched and no source code was run.
- SQ's 10 h 40 min of model time comes from press, not its repository.

## Replica verdict, 2026-12-28

Dropped by the operator: "The quality is visibly buggy, the content itself not practical to exercise as nobody would ever watch it". Nothing was landed from it.
