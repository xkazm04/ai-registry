---
layer: application
type: application
subject: gameplay-runtime-patterns
technique: one-result-per-playable-attempt
stack: gdscript
status: forged
verified_on: 2026-12-19
verified_against: gdscript@4.7.2
---

# Ending a Godot mission inside a signal callback

In the RTAI side-mission board, a scripted pilot and a human both advance
a mission through [FieldSession](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/project/dev/field/session.gd).
Each attempt owns a fresh session. The host chooses a scene from a
[fixed roster](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/project/dev/field/roster.gd) and owns the node's lifetime.

## How cancellation could turn into a win

A scoring signal is delivered inside `game.call(&"advance", pilot)`. Its
listener can call `cancel()` while the adapter still intends to return a
win. Another listener could call `advance()` again. A one-shot connection
to the result signal would hide the second emission from that listener
while still allowing the stored result to change.

The guard in `advance` keeps the clock from advancing recursively.
`_active` checks both instance validity and pending deletion before and
after invoking the adapter. A queued node can still be valid this frame.
The check runs again after `report`, which is another call into mission
code. Finally `_finish` refuses to overwrite a terminal result and stores a
copy before emitting. The report contract uses plain data. Duplicating
a dictionary does not make live scene objects safe to retain.

The [host](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/project/dev/field/host.gd) holds the original session across
the call. If the listener already changed sessions, the old result cannot
pause its successor. The [screen controller](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/project/dev/field/screens.gd)
defers the act of looking up the current focus target. Deferring a call
on the previous button can target a detached control.

## Exercise both sides

Run `node tools/tests/run_unit.mjs --select=test_field_session,test_field_board`
in the game checkout. The [attempt tests](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/project/tests/unit/test_field_session.gd)
inject cancellation during scoring and reporting, try a recursive tick,
queue deletion and return to the board synchronously. Inspect both
the number of notifications and the stored result. The host test also
waits a frame for the live board button to gain focus.

Run `node tools/dev/field.mjs walk` for pause, focus loss and retry,
then `node tools/dev/field.mjs tour` for consecutive completions in the
same process. These development scenes do not persist campaign rewards.
