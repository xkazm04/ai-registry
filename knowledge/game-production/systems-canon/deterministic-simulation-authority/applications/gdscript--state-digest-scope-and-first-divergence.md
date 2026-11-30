---
layer: application
type: application
subject: deterministic-simulation-authority
technique: state-digest-scope-and-first-divergence
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A pack's digest covers bodies, state, generator and input, and a mismatch names frame 437

Source tree: `third-life` on `main` at `e80533f40a324cbdcc98ffbc4f71be69ed7a6f57` (the root of
every path below). The digest is engine script; `gdscript@4.7` is witnessed by
`engine/project.godot:11 "config/features=PackedStringArray("`. The project is a kernel that
hosts many small physics games (packs). Its determinism law is
`CLAUDE.md:31 "same pack + seed + frames = same"`. All anchors were re-opened on 2026-11-30.

## Scope: what the digest covers

The digest's own header lists its parts in order:

- bodies, quantised, in tree order:
  `engine/kernel/host/statehash.gd:3 "(position, rotation, velocities; quantised to 0.001) in tree order"`;
- the pack's game state in canonical form, on the same line, then the generator and the input:
  `engine/kernel/host/statehash.gd:4 "After those bytes come the seeded generator (its seed and its state) and the"`;
- the reason, which is the technique's scope rule in one sentence:
  `engine/kernel/host/statehash.gd:4 "P7: the hash covers what can differ."`, and
  `engine/kernel/host/statehash.gd:6 "still differ in the next random number or in a held key no longer hash alike"`.

The code writes the generator's seed and its position, not the seed alone:
`engine/kernel/host/statehash.gd:62 "buf.put_64(rng.state)"`.

## Byte order by names, not memory

Bodies go in scene-tree order (the recursive walk from line 21), action names as sorted text
(`engine/kernel/host/statehash.gd:8 "action names as sorted text"`), and state keys sorted before
the canonical text is built (`engine/kernel/host/statehash.gd:122 "sorted keys, floats to four places"`).
A rotation and its negation are folded to one sign before hashing:
`engine/kernel/host/statehash.gd:33 "if qt.w < 0.0:"`. That canonicalisation is an upward lesson
the technique took: two equal rotations can otherwise hash differently.

## The one-time change, recorded

Widening the scope to the generator and the input moved every digest, and the file says so:
`engine/kernel/host/statehash.gd:7 "changed every hash once (2026-11-11); the old and new values are in the P7 report"`.
That is the re-pin discipline of the flagged-off technique applied to the digest itself.

## Location: from a window to a frame and a part

The journal records the before and after. Before, a builder was told
`engine/JOURNAL.md:975 "and two hash prefixes: a 300-frame"` window with no subject. After, only
once two runs hashed differently, the locator
`engine/JOURNAL.md:977 "runs the pack three more times with the failing check's verb, seed and frames"`,
A tracing, B stopping at the first differing frame, C confirming, and the report reads
`engine/JOURNAL.md:979 "first difference at frame 437: body World/Crate (and 2 more)"`.

The per-part digests reuse the full digest's body writer, so a part that differs is a part the
full digest covers: `engine/kernel/host/statehash.gd:76 "hash() is not built from these and does not change."`
A planted bad pack and four self-test cases prove the locator can fail and then find the fault:
`engine/JOURNAL.md:988 "0 of 4 before, 4 of 4 after."`

## Input-driven runs, not only idle ones

The runner's invariant check replays the pack's bot as well as the idle run:
`contracts/RUNNER.md:99 "also replays the pack's first bot twice"`. That catches the planted
case in which a bot's button press draws an unseeded number, which an idle run never reaches.
Digests are bounded to one kernel version:
`contracts/RUNNER.md:102 "Hashes are comparable only within one kernel version."`

## Limits the technique writes down

- **Quantisation is a tolerance.** Bodies are rounded to a thousandth before hashing
  (`engine/kernel/host/statehash.gd:12 "return int(round(v * 1000.0))"`) and state floats to four
  places. A divergence is reported when it crosses that step, so the named frame is the first
  visible one, not necessarily the first cause. A value sitting on a rounding boundary can also
  flip on a difference far below the step. Nothing in the tree flags this. The technique asks
  readers to treat the frames before a reported divergence as suspect.
- **Sampling stays coarse.** The worker still samples every 300 frames for detection. The
  locator's cost is paid only after a mismatch, which is the intended trade.

## What this realization cannot show

- The locator was proven on planted packs. No record of it finding a real divergence in a
  shipped pack was read for this application.
- Cross-machine digest equality: not claimed by the tree and not tested here.
