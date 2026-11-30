---
layer: application
type: application
subject: procedural-level-planning
technique: seed-determinism-contract
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# One seeded generator per generated game, and the host that composes several of them

Source tree: `third-life` at `e80533f4` on `main`, read 2026-11-30. All paths are relative to
its root. The stack witness is `engine/project.godot:11 "config/features=PackedStringArray("`
(the line names 4.7). The tree is a kernel that runs small games written as packs by
automated builders. Each pack runs alone in a worker process, and since the "N2" work several
packs can also run together inside one world host. Nothing in the tree was changed for this
application.

## The four terms, as the contract writes them

The technique's promise has four terms: same seed, same algorithm, same generator version,
same parameters. The tree states three of them in one sentence:
`contracts/README.md:44 "Same pack, same seed, same number of frames gives the same"`. The pack
is the algorithm and the frame count is the parameter that matters. The fourth term arrived
as an amendment: `contracts/RUNNER.md:102 "Hashes are comparable only within one kernel version."`.
The report stores the seed beside its result (`contracts/RUNNER.md:46 "seed"`), so a run is not
a number without its basis.

The verifier proves the promise by running twice. It does not inspect:
`contracts/RUNNER.md:24 "twice with the same seed and compares"`. That is the technique's
acceptance condition, applied to every pack at verification level three.

## One stream, enforced by a fence

The kernel builds one generator per pack and seeds it from the run's seed:

- `engine/kernel/runner/pack_life.gd:77 "ctx.rng = RandomNumberGenerator.new()"`
- `engine/kernel/runner/pack_life.gd:78 "ctx.rng.seed = seed_value"`

The pack is told this is its only source of randomness:
`engine/kernel/api/tl_context.gd:15 "seeded; the only source of randomness a pack may use"`.
The rule is enforced structurally, by a text fence over pack scripts. The fence refuses the
global generator's entry points, for example `engine/kernel/runner/lint.gd:62 "use ctx.rng"`,
and the helpers that reach the global generator behind the author's back:
`engine/kernel/runner/lint.gd:69 "uses the global generator; use ctx.shuffle()"`. This is the
fallback the technique names for a language that cannot enforce the rule, and it is the right
choice for an author that is a machine.

## Upward lesson: callbacks draw from the owning pack's stream

When several packs run in one host, "the pack's stream" became ambiguous. The kernel's
pointer to the pack it is currently calling,
`engine/kernel/api/tl_context.gd:6 "the pack the kernel is calling right now"`, is set around
every call into a pack. A physics callback is not such a call. The journal records the fix and
the defect it closed. The fracture and spawner primitives now take
`engine/JOURNAL.md:261 "seeded generator of their own pack"`. Before the fix they used the
current pack, which inside a physics callback in a world would have been nobody's pack:
`engine/JOURNAL.md:262 "physics callback: an unseeded generator"`. The pack is now resolved
through ownership, by walking from the node up to the holder that carries its context:
`engine/kernel/api/tl_context.gd:114 "static func of(node: Node) -> TLContext:"`.

The proof is the technique's run-twice test, widened. Each pack, run alone through the world
host, ends with the same state hash as the single-pack worker:
`engine/JOURNAL.md:266 "gives the single-pack worker's hash exactly"`. That lesson became the
technique's section on drawing from the owner's stream in a composed host.

## A second pattern: a pass that keeps its shapes gets its own stream

The world generator gives some passes a derived generator of their own instead of drawing
from the shared one. For example,
`engine/kernel/world/terrain/village_parts.gd:206 "the mesas keep the shapes they had"`. This
realizes the technique's rule that draw order is part of the contract. A pass with its own
stream is not shifted when an earlier pass adds a draw. It costs one thing, and that one has
paid it deliberately: the mesa stream's seed is a constant, so the mesas are the same for
every run seed.

## Deviations

**A silent fallback to an unseeded generator remains.** Both primitives that took the fix
still fall back when no owning pack is found:

- `engine/kernel/api/tl_fracture.gd:92 "_ctx.rng if _ctx != null else RandomNumberGenerator.new()"`
- `engine/kernel/api/tl_spawner.gd:57 "_ctx.rng if _ctx != null else RandomNumberGenerator.new()"`

The journal itself calls that generator unseeded (line 262 above). The technique asks for a
loud failure here. A fallback that draws keeps the game running and makes it irreproducible,
and nothing reports it. `TLContext.of` returns the current pack for a node that is not yet in
a pack's tree, so the fallback is reached only when there is neither an owner nor a current
pack. That should be rare. Rare is the case a fallback hides best.

**The fence does not refuse a private generator.** The fence's random-number rules use a
look-behind that skips member calls, so a call on an object is allowed. A pack script that
constructs its own generator and draws from it passes the text check. No fence rule names the
generator class (`engine/kernel/runner/lint.gd:31 "const FENCE: Array = ["` through the N4
additions). Behaviourally the verifier's double run still catches it whenever the draw reaches
hashed state, so the gap moves the failure from level one to level three. It does not let a
nondeterministic pack through. A pack whose private draws affect only unhashed presentation
passes both checks.

## What this realization cannot show

- No run was made for this application. The world-host hashes are the journal's record of
  the N2 work, not a re-run at `e80533f4`.
- The fence hole was established by reading the rules, not by planting a pack that uses a
  private generator.
