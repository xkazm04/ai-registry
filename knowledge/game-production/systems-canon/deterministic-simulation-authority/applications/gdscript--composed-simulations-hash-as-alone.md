---
layer: application
type: application
subject: deterministic-simulation-authority
technique: composed-simulations-hash-as-alone
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# Every small game in one world hashes as it does alone, and offsets were measured not to

Source tree: `third-life` on `main` at `e80533f40a324cbdcc98ffbc4f71be69ed7a6f57` (the root of
every path below). The kernel is engine script; `gdscript@4.7` is witnessed by
`engine/project.godot:11 "config/features=PackedStringArray("` (feature tags 4.7 and Forward
Plus). The project is a kernel that hosts many small physics games, called packs, inside one
explorable world. All anchors were re-opened on 2026-11-30.

## The law and its gate

The rule is a project law with a gate step, not a hope:
`CLAUDE.md:38 "must hash as it does alone (about 2 minutes)"`, and the same line names the
query rule (`CLAUDE.md:38 "A kernel query asks the pack's own physics space"`).

## How it is made true

**One space per pack.** The pack holder creates its own physics space and copies the default
space's parameters into it:
`engine/kernel/world/pack.gd:173 "space = PhysicsServer3D.space_create()"`, followed by gravity
and damping read from the project settings on lines 174 to 177. The first proof is recorded in
the kernel journal: each pack alone through the world host, in its own space,
`engine/JOURNAL.md:266 "in its OWN physics space, gives the single-pack worker's hash exactly"`.

**Every pack at its own origin.** The arrangement every run uses is stated plainly:
`engine/JOURNAL.md:281 "Way (b), bodies at the pack-local origin"`, so packs stand
`engine/JOURNAL.md:282 "origin of their own space, on top of each other, and never meet."`

**Queries go to the pack's space.**
`engine/kernel/api/tl_context.gd:135 "N2. The physics queries of the pack"` resolves to the
pack's own space in a world and to the viewport's only when the pack runs alone.

**The digest is pack-local.**
`engine/kernel/host/statehash.gd:31 "pack-local: the same pack hashes alike anywhere"`.

**Pausing is total.** A pack that does not get a world tick has its scripts and its space
switched off together, with its bodies kept in the space
(`engine/kernel/world/pack.gd:15 "pack's own physics space is stepped. On a world tick the pack does not get"`).
Paused and sliced runs were compared with continuous ones:
`engine/JOURNAL.md:276 "in the same hash and frame count as the continuous run"`, with a probe
counting zero calls on ticks a pack did not get.

## Upward lesson: offsets fail twice, and for two reasons

The dispatch's first reading was that offset copies fail in a shared simulation. The journal
measured two separate failures, and the technique now names both.

1. **A neighbour in one shared space changes the hash.** Separate spaces held
   (`engine/JOURNAL.md:295 "hashes identical against neighbours in other spaces (3 orders, 3 runs)"`),
   and the shared one did not:
   `engine/JOURNAL.md:297 "In ONE shared space a neighbour 300 m away changed ex_bounce's hash."`
2. **An offset inside the pack's own space changes the hash too.** First the cause was pack code
   reading world coordinates (`engine/JOURNAL.md:279 "Cause: pack code reads world coordinates"`).
   Then a bench pack with no world coordinate in its code settled it:
   `engine/JOURNAL.md:299 "origin its hash differs within 60 ticks"`, and
   `engine/JOURNAL.md:300 "Way (a) is not hash-stable at any distance tried."`

That is why the technique requires each module at its own space's origin and forbids world
coordinates in module state. A separate space alone is not enough.

## A tripped pack is excluded, and the rest re-prove

The world is supervised. A pack that uses its processor-time limit ends the child process, and
the world runs again without it:
`docs/PERF.md:44 "because packs share nothing, hash exactly as they do alone"`. The run's exit code
is 1, so the result is a named failure, not a pass with a pack missing.

## Beyond the editor

The packaged build was compared with the editor for seven games over 4000 world ticks:
`docs/EXE.md:315 "state hashes are identical. One build, one machine, one run of each"`. The same
line states its limits, which this application inherits: not a proof for other machines or
processors.

## What this realization cannot show

- Cross-machine identity of a composed world. All comparisons ran on one machine.
- That every load order holds. Three orders were run in the bench. How many orders the full
  gate's world step composes was not checked for this application.
- The journal's figures are from the bench day and were not re-run for this application.
