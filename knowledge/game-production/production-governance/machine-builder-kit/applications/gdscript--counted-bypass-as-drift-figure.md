---
layer: application
type: application
subject: machine-builder-kit
technique: counted-bypass-as-drift-figure
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A pack linter that counts every hand-made primitive and never fails on it

Read against a fixed-step game engine whose game packages are written by LLM builders
(`third-life`), at `e80533f4` on the checkout's branch `fix/test-temp-cleanup`; the
repository's `main` (`2689d4cb`) is a separate line of history and was not the tree these
anchors were resolved against. The engine version is witnessed by
`engine/project.godot:11 "config/features=PackedStringArray("` (the next token is 4.7). The
counter lives in the engine's pack linter, `engine/kernel/runner/lint.gd`, which the
verifier runs on every pack a builder hands in.

## Why the project counts

The design names the figure before any code: freedom inside the fence is high, so
`docs/FEASIBILITY.md:65 "measured by **bypass count** (kernel primitives a pack re-implemented in script)"`.
The contract keeps it out of the verdict by heading:
`contracts/PACK.md:85 "Composability figures (reported by lint for every pack, never a pass/fail)"`.

## Confirmed: each rule names the primitive that exists for it

- The rule shape is a triple:
  `engine/kernel/runner/lint.gd:151 "[regex, primitive that exists for it, pattern label]"`.
  Body creation, cameras, audio players, particles, impulses, forces and hand-rolled movement
  each point at the kernel call a builder should have used.
- Look and geometry made by hand are their own rows (primitive `style` and `kit`):
  `engine/kernel/runner/lint.gd:170 "StandardMaterial3D|ShaderMaterial|ORMMaterial3D"` and
  the mesh rows that follow.
- Every hit is reported with its location:
  `engine/kernel/runner/lint.gd:445 "bypasses.append({"` — primitive, file, line, pattern.

## Confirmed: one thing is counted once, and the basis travels with the count

- Geometry a builder builds in its own generator directory is counted as an added part, and
  its raw mesh calls are deliberately *not* also bypasses:
  `engine/kernel/runner/lint.gd:437 "geometry built in a generator is the"`.
- The composability block carries the basis beside the bypass list — lines of script per
  area, parts used, distinct kinds used, build calls:
  `engine/kernel/runner/lint.gd:472 "kit_parts_used"`.
- Other figures follow the same rule: `engine/kernel/runner/lint.gd:399 "figures, never findings"`
  for world-coordinate reads.

## Upward lesson: the counter carries a positive control

A deliberately bad example pack exercises every row, and the self-test asserts the exact
hits, including the not-double-counted case:
`engine/tools/selftest.d/020-v0v1.sh:21 "check bad.bypass_look 0 lint"` and
`engine/tools/selftest.d/020-v0v1.sh:25 "gen/part.gd: ArrayMesh and MeshInstance3D only in kit_parts_added"`.
A counter that returned zero on everything would fail its own self-test. The commit-time wall
excludes those negatives by name
(`devx/lib/arch/walls.mjs:8 "the bad_* ones are deliberate negatives"`), so the control does
not trip the wall it is not meant for.

## Upward lesson: a count tolerates false positives a gate could not

Name-based rules misfire. The engine's own seed builds recorded it:
`engine/JOURNAL.md:111 "a bot variable named"` (a variable called `scores`, counted as a
hand-rolled score) and, two seeds later, a variable called `laps`. Because the figure never
fails a build, those hits cost a line in a report, not a blocked job — the technique's case
for counting in one entry.

## Upward lesson: the figure that moved the wrong way

`docs/PLAYER-CONTENT-IDEAS.md:9 "the critic's feedback round landed on the wrong package and made kit use worse"`.
That is the technique's most useful reading — a use figure falling after a feedback round —
observed on a real job.

## Confirmed: promotion of one row, with its date and reason

`contracts/PACK.md:157 "was a counted bypass and is now refused"` (the engine's timer node,
refused because it runs on the engine clock, not the tick count). The fence row that refuses
it is `engine/kernel/runner/lint.gd:143 "it runs on the engine's clock; count frames, or use the clock of TLRules (P7)"`.

## Deviation: the promoted row is still counted

The bypass row for the same timer is still in the list,
`engine/kernel/runner/lint.gd:159 "TLRules (clock in frames)"`, so a pack that creates one
gets a fence error *and* a bypass entry. The technique says to remove a promoted row from the
count; here the figure double-reports the one pattern the contract says is no longer counted.

## Deviation: the style pattern lives in two checkers

The commit-time wall refuses the same material, light and environment creation in packs and
seeds kept in the tree (`devx/arch.rules.json:5 "severity"` is `error` for `module-walls`) —
correctly, since those are the exemplars builders learn from. But it holds its own copy of the
pattern: `devx/lib/arch/walls.mjs:17 "Mirrors BYPASS_STYLE in engine/kernel/runner/lint.gd (the runner stays the authority; this catches it at commit time)."`
The comment names the authority, which is better than silence; the standard is one pattern
list read by both, so the two cannot drift.
