---
layer: application
type: application
subject: repo-manifest-standard
technique: semver-additive-evolution
stack: process
status: forged
verified_on: 2026-11-30
---

# A kernel API versioned by a member index generated from source

third-life, a desktop game-making tool, runs each game as a pack against a kernel. A
pack's manifest names the kernel API version it was built against, and the kernel
decides whether it may run. The contract is written in `contracts/PACK.md`; the version
the kernel offers is a constant in its manifest checker, a Godot script. Anchors were
resolved on 2026-11-30 at HEAD `e80533f4`. The stack is `process` because the subject is
the contract and its review rule; the code cited is the enforcement.

## Conforms: additive within a major, checked by the reader

The compatibility rule is the technique's, stated on both sides. A pack runs when its
major equals the kernel's and its minor is not greater
(`engine/kernel/runner/manifest.gd:128` "A pack runs when its major equals the kernel's and its minor is not greater").
An incompatible manifest is not a crash at first use but a schema error that names which
side is ahead (`contracts/PACK.md:28` "Anything else is a schema error that says which side is ahead.").
The pre-freeze name of the same surface is mapped rather than rejected
(`engine/kernel/runner/manifest.gd:9` "const LEGACY_API: Dictionary =")
so packs written before the freeze keep running, which is the identity-survives-reuse
half of the technique applied to the version string itself.

## Upward lesson: the classification is computed, not argued

The technique teaches a reviewer how to classify a change. This project removed the
reviewer from the classification. The contract is a member index generated from the
sources, and an architecture rule compares the tree against it
(`contracts/PACK.md:149` "is generated from the sources and is the contract of the version in").
Removing or changing a listed member needs a new major, adding one needs a new minor, and
the finding names the member (`devx/arch.rules.json:23` "a class, method, signal, property or constant in it may not be removed or changed without a new major version").
Three classification rules ride in the same paragraph of the contract, and each is a
decision the technique leaves to judgment:

- **Trailing defaulted parameters are an addition.** A method that gains parameters with
  defaults at its end keeps every existing call valid, so it is a minor, not a change
  (`devx/lib/arch/apicontract.mjs:6` "a method that only gains parameters with defaults at its end counts as an addition.").
  Without this rule the generated diff would read any signature edit as breaking, and
  the cheapest compatible extension would cost a major.
- **Names beginning with an underscore are outside the contract.** The checker filters
  them before comparing (`devx/lib/arch/apicontract.mjs:28` "(x.name ?? x).startsWith(").
  A private-by-convention marker becomes a mechanical boundary, so internals can move
  without a version event and a pack that reaches them has no compatibility claim.
- **An addition without a bump fails too.** The checker refuses an unchanged minor over
  an added member and prints the version to set
  (`devx/lib/arch/apicontract.mjs:122` "An addition needs a new minor version").
  The minor is therefore a count of additive events, not a number someone remembered.

The general form: when the reader can derive the surface, generate the member index and
let a checker classify each diff, so "is this additive" stops being a review argument.

## Drift: the prose contract still says 1.0

The manifest table in the contract describes the version field as the 1.0 surface
(`contracts/PACK.md:28` "today | yes | the kernel API the pack was built against.").
The kernel offers a later minor (`engine/kernel/runner/manifest.gd:7` "const KERNEL_API: String =")
and the generated index carries the same later version
(`docs/generated/API-V1.json:3` "version").
Nothing is broken at runtime, because the generated index and the checker agree and the
prose is not read by any machine. But the human-facing contract now names a version a
pack author would copy into a new manifest while writing against members added since,
and a pack that under-declares its minor passes the version check on an older kernel
that lacks those members, which is the one refusal the version exists to make. The technique's
rule that the version describes the contract implies the contract's prose must not carry
a literal version at all: point at the constant, or generate the sentence.
