---
layer: technique
type: technique
subject: resource-network-simulation
technique: efficiency-is-the-scarcest-input
status: forged
laws: [one-authority-per-quantity, a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [a machine needs several inputs including energy and must slow down rather than stop when one runs short, a full output should throttle a production chain back to its generators, machine status shown to the player disagrees with what the machine is doing]
---

# Efficiency is the scarcest input

The named concern: one number that says how fast a machine runs this tick, derived from all of
its inputs and its output space, and read by everything that cares: its progress, its draw on
the network, its sound, its status light. The defect it replaces is a machine with a separate
rule per input ("no energy: stop; low fluid: half speed; output full: keep drawing energy"),
whose behaviours disagree and whose full output keeps a generator running for nothing.

## The rule

1. **Every required input reports a fraction.** Each input the recipe needs reports how much of
   this tick's need it can cover, from zero to one: the items are present or not, the fluid level
   covers a fraction, the network's satisfaction ratio is the energy fraction. Energy is not
   special. It is one more input.
2. **Efficiency is the minimum.** The machine's efficiency is the smallest of those fractions.
   Optional inputs, such as a booster, compute their own minimum, capped by the required one,
   and only scale a bonus.
3. **Progress advances by efficiency times the tick.** A recipe of duration D gains efficiency
   divided by D per tick. A machine at half energy takes twice as long; it does not alternate
   between full speed and stopped.
4. **Consume after the check, in proportion.** Inputs are consumed only on a tick when
   efficiency is above zero, continuous inputs in proportion to efficiency, discrete inputs when
   progress completes a cycle.
5. **A full output stops consumption, including the energy request.** Before computing
   efficiency, the machine asks whether its outputs have room for one more cycle. If not, it
   does not consume this tick, its actual efficiency is zero, and its energy request is zero. The
   network's demand falls by its draw, so backpressure from a jammed belt reaches the
   generators without any special case.
6. **A starved machine does not ask for energy.** If any required input other than energy is
   empty, the machine withdraws its energy request too. Otherwise a factory waiting for ore drags
   down the ratio every working machine on the network receives.

## Potential and actual

Keep two values. Potential efficiency is the minimum over inputs, ignoring whether the machine
should run. Actual efficiency is potential if the machine should run (enabled, output has room)
and zero otherwise. Status shown to the player is derived from both: no output room is "output
blocked", zero potential is "missing input", and a partial value is a duty cycle, not a fault.
Showing only one of them hides the difference between a jam and a shortage, which is the first
question a player asks of a stalled chain.

## Units and basis

Every rate in the chain is per tick at full efficiency, and every realized rate is efficiency
times that. A recipe card, a tooltip and a balance sheet that show "items per second" state the
basis they assume: the nominal rate at full supply, not the observed one. When the game lets
frame time change the tick length, the conversion from per tick to per second carries that
assumption too.

## Decision rules

- **When a machine stops and starts rapidly at a borderline supply**, it is thresholding instead
  of scaling. Use the fraction.
- **When a jam at the end of a chain does not reduce energy demand**, the full-output check runs
  after the energy request was computed, or the energy request ignores it.
- **When an idle factory lowers everyone else's supply**, the starved-machine rule is missing.
- **When designers want a machine that keeps drawing while blocked** (a furnace that must stay
  hot), make that draw an explicit upkeep input with its own rate, so it shows in the balance.
- **When a status light and the actual rate disagree**, they are reading different values. Both
  read the one efficiency.

## When not to use it

- **Inputs that substitute for each other.** A machine that burns any of three fuels takes the
  maximum over the substitutes, then the minimum against the other inputs.
- **Threshold mechanics by design.** A machine that only fires above a charge level is a buffered
  consumer with a store, not a scaled one.
