---
layer: application
type: application
subject: agent-built-browser-game
technique: scripted-player-to-the-ending
stack: node
status: forged
verified_on: 2026-12-28
---

# Playing the shipped page from Node

Two three.js games, driven by playwright-core with the installed Edge on Windows. Read in their source and run on
2026-12-28. The sources are not public; the parts below are what transfers.

## One input record

The rules module reads one small object: turn, throttle, brake, act. The keyboard handler, the gamepad handler and the
scripted player each fill it. So the physics runs unchanged in Node, and a whole level is one loop:

```js
const sim = makeSim(physics, world), bot = makeBot(sim, { pace: 1.3 });
while (!["won", "lost"].includes(sim.state.phase) && n++ < LIMIT) {
  sim.state.input = keysToInput(bot.step());
  sim.step();                       // always 1/120 s
}
```

The driver takes a **style**: `pace`, `blind` (no list of rough stretches), `noLow` (never the taught low gear), `reckless`.
Results over three levels and three loads each, 9 logs at the start:

| Style | Logs on arrival | Levels lost |
| --- | --- | --- |
| normal | 7 to 9 | 0 of 9 |
| pace 1.3 | 7 to 9 | 0 of 9 |
| blind | 6 to 9, up to 5 recoveries | 0 of 9 |
| noLow | 7 or 8 on two levels | all 3 on the level that teaches it |
| reckless | 5 or fewer | 9 of 9 |

The last two rows are the runs that must fail.

## In the browser

- **Flags that matter.** `--allow-file-access-from-files` is a convenience for the test and must **not** be needed by the game.
  `--disable-backgrounding-occluded-windows` and `--disable-renderer-backgrounding` stop throttling;
  `--autoplay-policy=no-user-gesture-required` removes the sound gate, so test the real click separately.
- **Frame rate.** `headless: false` at 1920 x 1080. Uncapped: add `--disable-frame-rate-limit --disable-gpu-vsync`. Frame times
  come from the game's own loop, not from the tool.
- **State.** The page exposes one object with mode, step, input and simulation. The test waits on the step's name, never on a delay.
- **Order.** One screenshot per change of step gives a contact sheet of the whole game that a reader can judge.
- **Real keys.** `page.keyboard.down/up` for the edge cases. Hammering the talk key 40 times had skipped a quest; the fix
  is to use up a press once, and the assertion is that the step moved by exactly one.

## Faults in the tests themselves

- A pretend gamepad check failed three times because the test had already driven into a tree.
- A motion trace blamed the camera for a flicker that came from the scripted player pacing over its target.
- Code edited after the last full run is easy to miss. Compare file times of the bundle and the log.

## Limits

One machine, one browser. The driver knows the timing windows and the rough stretches. No person's results were compared.
