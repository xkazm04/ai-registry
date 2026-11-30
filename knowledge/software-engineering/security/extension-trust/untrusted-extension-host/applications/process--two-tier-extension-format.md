---
layer: application
type: application
subject: untrusted-extension-host
technique: two-tier-extension-format
stack: process
status: forged
verified_on: 2026-11-30
---

# Sharing items before an isolation boundary exists: data travels, code waits, the recipe crosses

third-life, a desktop game-making tool, lets players share what they make: venues,
looks, tunings, worlds, kit parts and whole games. Its sharing design, `docs/SHARING.md`,
sorts every shareable item into a data tier and a code tier and decides what may leave
the author's machine by tier. Anchors were resolved on 2026-11-30 at HEAD `e80533f4`. The
stack is `process`: the subject is a distribution policy written before its store
exists, and the anchors are its contract text.

This host sits in the technique's own "when not to use it" case. There is no isolation
primitive yet: a game loads into the host's own process. The technique says the correct
posture then is not a second tier that implies containment nothing enforces, and the
design takes that posture for code while still running a real two-tier split, because
its lower tier is not sandboxed code but **no code at all**.

## Conforms: the tier is computed from the artifact, at both doors

The tier is a property of the folder's contents, not a field the author fills in
(`docs/SHARING.md:25` "**The tier is computed, never declared.**").
Any script, shader or scene makes an item code, and the installer computes the tier again
and refuses an item whose card disagrees (`docs/SHARING.md:26` "The installer computes it again and refuses an item whose card disagrees.").
That is the technique's refusal at publication and again at installation, with the
mismatch as the named reason rather than a silent downgrade.

Data items install with the short ceremony and are still treated as hostile input,
validated against their schema and limits before anything is built from them
(`docs/SHARING.md:137` "They are still read as hostile input").
Code items are withheld from other players entirely until a boundary exists
(`docs/SHARING.md:139` "are not listed for other players until an isolation boundary exists.").
The reasoning is the technique's: the existing fence is a text check, one verb runs it and
the play path does not, and a pack in the game's process runs with everything the
player's account can do (`docs/SHARING.md:142` "runs with everything the player's account can do.").
The design names the boundary it would need, a separate restricted process that exchanges
only state and input records, and marks it as unbuilt options rather than a promise
(`docs/SHARING.md:143` "(not designed, options only)").

Grant changes on update stop and ask, and a tier move from data to code counts as one
(`docs/SHARING.md:150` "or whose tier changed from data to code, stops and asks.").
An item cannot enter the low-friction channel as data and become code through an update.

## Upward lesson: while the boundary is unbuilt, ship the recipe and let the receiver build

The technique offers two honest answers for a host without isolation: refuse
third-party code, or let only the operator install it. This design adds a third that keeps
sharing alive for the high-value case. A game is shared as its **recipe**: the sentence,
the plan, the data items and the tuning, all of which are data, and the receiver's own
generating agent rebuilds the scripts locally
(`docs/SHARING.md:147` "share the *recipe* (the sentence, the plan, the data items, the tuning) as a").
No foreign code crosses. The code that runs was produced on the receiver's machine, by the
receiver's builder, under the receiver's gates, so it carries the receiver's own trust
level. The design states the costs plainly: the result is not identical and the receiver
pays for the build. Where code is generated from a description, the description is the
artifact to distribute, and it belongs in the data tier.

## Upward lesson: formats that embed code are code

The asset rules refuse executable extensions in asset folders, and the list does not stop
at scripts and binaries: scene and resource formats are refused too, because they can
carry scripts inside them (`contracts/ASSETS.md:56` "(scene and resource files can embed scripts)").
The same reasoning makes "any script, shader or scene" the code-tier trigger in the sharing
design. The general rule for a tier classifier: a container format that the host will
deserialize into objects, and that may name or embed executable content, is classified as
code regardless of how data-like it looks. A classifier that inspects only file types
known to be executable is the gap through which a data-tier item ships code. The design
already admits that gap in its own fence: the assets folder is never inspected, so
unchecked code is reachable from a checked script (`docs/SHARING.md:141` "folder is never inspected, so unchecked code is reachable from a checked script.").
