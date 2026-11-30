---
layer: technique
type: technique
subject: fire-tv-device-realities
technique: simulator-profile-rows-without-the-device
status: forged
laws: [unmeasured-is-not-a-pass, a-number-carries-its-unit-and-basis, an-instrument-proves-it-had-input]
shared_with: []
use_when: [a port to a constrained living-room or portable device is planned before anyone owns the device, a frame time measured on the development machine is about to be quoted as the device's, a presentation change for one target must not move the shipped game]
---

# Simulator profile rows, without the device

## The concern

A port is usually decided before the device is bought: a stick for the TV, a handheld, a cheaper
tier of the same family. Work starts on the development machine. Two shortcuts then cost the team
later. The first is a "device mode" spread through the code as scattered conditionals that nobody can
turn off cleanly. The second is a frame time measured on a fast desktop, quoted in a planning
document as the device's frame time. The device later disagrees, and the plan was built on the
wrong number.

The technique keeps every target as data, keeps the shipped game untouched, and labels every figure
with the machine it was measured on. The device's own figures stay unmeasured until there is a
device ([unmeasured-is-not-a-pass](../../../../_laws.md#unmeasured-is-not-a-pass)).

## Each target is a row

One table, one row per target, selected by one launch argument:

- **presentation**: window or panel size, stretch mode, frame cap, vsync mode, camera zoom factor;
- **layout**: interface mode (full or compact), glyph set, text scale where one exists;
- **input**: assists the target's controller needs;
- **simulator settings**: how many hardware threads to pin the process to, which graphics adapter
  to render on.

The default row is the shipped game, and **it applies nothing**. A test holds that the default row
leaves the game exactly as it was. A profile changes rendering, window and input presentation only.
It never writes to the simulation, so a replay recorded under one row plays the same under every
other, and deterministic parity is not something the port can break.

An unknown row id must fail. A game may fall back to the default row with a warning, but the
measuring harness must refuse to run: a typo would otherwise measure the desktop and label it as the
target ([an-instrument-proves-it-had-input](../../../../_laws.md#an-instrument-proves-it-had-input)).

## The simulator errs in a known direction per axis

The development machine under a row is a simulator, not a device. Say for each axis which way it is
wrong:

- **CPU is optimistic.** Desktop cores are faster per clock and clock higher. Pinning the process
  to the target's thread count does not change how many workers the engine sizes its pool for;
  the engine counts the host's logical processors.
- **GPU can be pessimistic.** Rendering on the host's weakest integrated adapter can undershoot the
  target's graphics, and the frame is then copied across adapters to reach the monitor, a cost the
  device does not pay. That makes a GPU figure a worst case.
- **Memory and thermals are not simulated at all.** They are unmeasured, not passed.

Every figure carries its basis: *on the simulator*, the row, the axis direction, and *contended*
when other runs shared the machine. A figure without that label never goes into a plan
([a-number-carries-its-unit-and-basis](../../../../_laws.md#a-number-carries-its-unit-and-basis)).
Variant comparisons run interleaved rounds and report the median with the spread as the noise.

## Probe legibility at runtime, against the platform's floor

A platform that publishes a minimum text size states it in pixels at its panel resolution. The
check is a probe that runs in the game under the row:

1. Walk every visible text element. Scale its font size to window pixels through the canvas
   transform and the viewport stretch.
2. Measure the rendered ink height of a capital and of a lowercase x at that size, from the glyph
   cache, not from the nominal font size.
3. Text drawn by custom code is not in the element tree. Measure each such site from a reviewed
   table of its sizes, read from the code.
4. Compare against the floor under both readings, the strict one (x-height) and the usual one
   (cap height), and convert to millimetres on the panel so a person can judge it.

Raise the one item at the floor on that row only. A global text scale is a separate decision.

## Every change is one data value back

Each target-specific change lands behind a field in the row: compact interface, a zoom factor, a
drawn glyph set. Keep a study row that holds the old value, so the comparison is one launch
argument. Each decision then records three things: the way back, which is one data value; the
desktop row untouched; and what on the real device will re-check it ("a real seven-inch panel").
That last line is the decision's expiry date.

## Decision rules

- **When a figure was measured on the simulator, say so in the same sentence.**
- **When a change would touch the simulation, it is not a profile row.** It is a port of rules, and
  it carries replay and parity risk the row system was built to avoid.
- **When the device arrives, re-run the listed re-checks before trusting any simulator figure.**
- **When the target class has a published floor, probe against it at runtime.** A static read of
  font sizes misses the stretch and the glyph metrics.

## When not to use it

- **When a device is at hand.** Measure on it. A simulator figure beside a device figure only
  invites the wrong one to be quoted.
- **For failures only the device has.** Sleep states, address leases, vendor userland limits and
  flash write cost are invisible to any desktop row. The rest of this subject owns them.
