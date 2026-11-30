---
layer: technique
type: technique
subject: machine-builder-kit
technique: closed-vocabulary-module-wall
status: forged
laws: [law-and-check-share-one-source, an-instrument-proves-it-had-input]
shared_with: []
use_when: [splitting the part kit rigs and style from the simulation, the vocabulary starts importing simulation internals, the simulation must run and be tested without the vocabulary present]
---

# Closed vocabulary module wall

Parts, rigs and style form one module that references nothing outside itself and moves as one
unit. The simulation and builder packages meet it only by name, through duck-typed contracts:
the names and signatures are the contract, and no shared base type binds the two sides. The
simulation ships stand-ins that answer the same calls, so it runs and is verified without the
vocabulary present. A check at the commit boundary enforces the wall by reading the module's
own code.

## Why a wall

A vocabulary that reaches into the simulation cannot be swapped, versioned or tested apart from
it. The first convenient import (a part that asks the simulation for the current tick, a rig
that reads the world's camera) welds the two, and from then on every change to either is a
change to both. For machine builders the cost is higher still: the vocabulary is what builders
are briefed from, and a vocabulary entangled with internals hands builders names they must not
use.

## Procedure

1. **Name the module's members and the shared contract.** One contract document lists the
   calls each side may make: part list, spec, validate, build, hash; rig build and the rig
   surface; style load, install, material, palette, headless switch.
2. **Ship stand-ins on the simulation side.** Plain objects that answer the same calls with
   flat boxes and default colours. The simulation's test suite runs against them; a missing
   vocabulary is a degraded look, never a crash.
3. **Keep the module's state static and self-loading.** No startup registration in the host
   project, no global singleton entry: the style loads itself on first use, so moving the
   module needs no host edits.
4. **Check the wall at commit time from the module's own code.** Collect the names the module
   itself declares, including nested ones; flag every engine-prefixed name the module uses that
   it did not declare; flag every resource path that points outside the module; flag every
   relative load that climbs out of it. Strip comments and strings first, so a reference in a
   note is not a finding.
5. **Run the mirror check on builder packages.** Builder packages may use only public names,
   never declare their own global type names, and never create materials, lights or
   environments.
6. **Grandfather existing findings by key, never by count.** A baseline of named findings lets
   the wall land on a living tree; a new finding is never absorbed by an old allowance.

## Decision rules

- **The wall's statement and its check cite one source.** The check's message names the
  sentence of the contract it enforces, and a second checker that mirrors a pattern from the
  first says which is the authority — better, both read one pattern list. Two hand-copied
  pattern lists drift, which is what
  [`law and check share one source`](../../../_laws.md#law-and-check-share-one-source)
  forbids.
- **The check proves it read something.** It reports how many module files it scanned and
  how many names the module declares; a run over an empty module is a failure, not a clean
  wall, per [`an instrument proves it had input`](../../../_laws.md#an-instrument-proves-it-had-input).
- **When the vocabulary must report something to the simulation, it exposes a binding the
  simulation calls.** A scoreboard part that should show the real score offers a bind call
  taking any object with the score and its change signal; the part still names nothing outside
  itself.
- **Every addition to the frozen contract bumps its version.** The wall is what makes the
  contract the whole interface; an unversioned addition is a silent break for the stand-ins.

## When not to use this

- **A single-team engine where the simulation and its look are one product.** The wall costs
  stand-ins and contract discipline that pay back only when the vocabulary is swapped, shared
  or briefed to builders.
- **Before the vocabulary's surface has settled.** A wall drawn around a module still changing
  daily freezes the wrong contract; prototype first, wall at the first split.
- **Engine-side assets that genuinely need simulation state** (a debug visualiser of contacts).
  Keep those in the simulation, not in the vocabulary with an exception.
