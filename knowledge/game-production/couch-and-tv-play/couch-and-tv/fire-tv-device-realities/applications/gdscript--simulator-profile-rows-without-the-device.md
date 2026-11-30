---
layer: application
type: application
subject: fire-tv-device-realities
technique: simulator-profile-rows-without-the-device
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A handheld port planned on the development machine, row by row

Source tree: the `gtai` game (private) at `7d9d63690`, read 2026-11-30; the anchored files are
unchanged at the later `d8628cc7f`. Paths are relative to the tree's root. The stack witness is
`project/project.godot:12 "config/features=PackedStringArray("`, which goes on to name 4.7. The
simulator driver is a Node script beside the game. The target class here is a portable handheld, not
a streaming stick. The technique is the same for both: one target, one row. Nothing was changed in
the tree for this document.

The ledger opens by saying what kind of number it holds:
`docs/handheld/LEDGER.md:4 "There is no device here."` and
`docs/handheld/LEDGER.md:5 "(this PC under a device profile), never a device claim."`.

## Each target is a row, and the default applies nothing

The rows sit in one table, picked by one launch argument. The default is the shipped game:
`docs/handheld/LEDGER.md:116 "which applies nothing (the shipped game is untouched)."`, and in code,
`project/core/platform/device_profile.gd:5 "row applies nothing, so the shipped game is untouched."`.
A unit test holds it (`project/tests/unit/test_device_profile.gd:4 "func test_default_is_the_untouched_desktop() -> void:"`).
A profile never reaches the deterministic simulation:
`project/core/platform/device_profile.gd:7 "Render and window only: a profile never writes to the sim."`.
So no row can change a replay.

A row can stand for a target the team has no kit for, and it says so:
`docs/handheld/LEDGER.md:125 "a Switch-class budget (no SDK)"`.

An unknown row id is handled in two ways. The game falls back to the desktop row with a warning
(`project/core/platform/device_profile.gd:129 "unknown --device=%s; using %s"`). The simulator harness
refuses to run (`tools/handheld/sim.mjs:132 "process.exit(2);"`). That split is right: a player's
typo should still start the game, and a measurement with a typo must not produce a desktop number
under a device label.

## The simulator states its error per axis

Graphics run on the host's weakest adapter, and the ledger names the direction of the error:
`docs/handheld/LEDGER.md:131 "so a worst case."`. The processor goes the other way, and so does the
engine's worker pool, which ignores the affinity pin:
`docs/handheld/LEDGER.md:138 "so CPU numbers are optimistic and GPU numbers (2 CUs vs 8) pessimistic."`.
Every result file is labelled when the machine was shared:
`docs/handheld/LEDGER.md:133 "when the machine is shared."`.

## Legibility, probed at runtime against the platform floor

The probe walks every visible text element and scales its size into window pixels:
`project/dev/handheld/text_probe.gd:7 "pixels (the canvas transform x the viewport's stretch) and measures the glyph ink heights of"`,
against the platform floor held as a constant (`project/dev/handheld/text_probe.gd:13 "const FLOOR_PX: float = 9.0"`).
Custom-drawn text is measured from a reviewed table, as the technique asks. The result under the main
row: `docs/handheld/LEDGER.md:372 "No text on the Deck row falls below 9 px under either reading"`.
One item sat exactly at the floor under the strict reading. It was raised on the compact rows only,
and the desktop kept its size: `docs/handheld/LEDGER.md:378 "the boss count lifted"`.

## Every change is one data value back

Each target-specific change landed as a row field. Zoom:
`docs/decisions.md:1070 "(32 px/m x 1.25 = 40 px/m)"`. The compact interface records its own way back and
its own expiry: `docs/decisions.md:1072 "The way back is one data value"` and
`docs/decisions.md:1072 "Re-check: a real 7-inch panel."`. Each decision also names the options the
owner rejected, so reversing one is a choice between known alternatives.

## Where the tree falls short

- **The floor constant is not read from the platform's statement.** The probe holds the number as a
  literal beside a quotation of the guideline. If the guideline changes, nothing fails. For a
  published number the gap is small. It is still two copies of one law.
- **Memory and thermals have no row field and no simulator axis.** The ledger quotes memory counters
  from the host process. Those are this machine's numbers. Under the technique the device's memory
  and sustained clocks stay unmeasured until there is a device. The ledger's per-axis caveats cover
  the processor and graphics only.
- **Some figures in the research digest are marked as model knowledge**, not sourced. The ledger
  labels them as such. That is honest, and it is also a reminder that a labelled guess is still a
  guess.

## Anchors

Root-relative, at the pinned commit.

- project/project.godot:12 "config/features=PackedStringArray("
- docs/handheld/LEDGER.md:4 "There is no device here."
- docs/handheld/LEDGER.md:5 "(this PC under a device profile), never a device claim."
- docs/handheld/LEDGER.md:116 "which applies nothing (the shipped game is untouched)."
- docs/handheld/LEDGER.md:125 "a Switch-class budget (no SDK)"
- docs/handheld/LEDGER.md:131 "so a worst case."
- docs/handheld/LEDGER.md:133 "when the machine is shared."
- docs/handheld/LEDGER.md:138 "so CPU numbers are optimistic and GPU numbers (2 CUs vs 8) pessimistic."
- docs/handheld/LEDGER.md:372 "No text on the Deck row falls below 9 px under either reading"
- docs/handheld/LEDGER.md:378 "the boss count lifted"
- project/core/platform/device_profile.gd:5 "row applies nothing, so the shipped game is untouched."
- project/core/platform/device_profile.gd:7 "Render and window only: a profile never writes to the sim."
- project/core/platform/device_profile.gd:129 "unknown --device=%s; using %s"
- project/tests/unit/test_device_profile.gd:4 "func test_default_is_the_untouched_desktop() -> void:"
- tools/handheld/sim.mjs:132 "process.exit(2);"
- project/dev/handheld/text_probe.gd:7 "pixels (the canvas transform x the viewport's stretch) and measures the glyph ink heights of"
- project/dev/handheld/text_probe.gd:13 "const FLOOR_PX: float = 9.0"
- docs/decisions.md:1070 "(32 px/m x 1.25 = 40 px/m)"
- docs/decisions.md:1072 "The way back is one data value"
- docs/decisions.md:1072 "Re-check: a real 7-inch panel."
