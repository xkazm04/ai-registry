---
layer: technique
type: technique
subject: mesh-finishing-for-engine-readiness
technique: worn-piece-replaces-the-part-under-it
status: forged
laws: [one-authority-per-quantity, structural-proof-is-never-sufficient]
shared_with: []
use_when: [hair or a sleeve pokes through a hat or a jacket, characters pick up and wear equipment during play, fitting one garment to several bodies, preparing a character mesh so clothes can be swapped]
---

# A worn piece replaces the part under it

The concern: clothes laid over a body show the body through them as soon as it moves, because cloth and skin never bend
exactly alike. Pushing the cloth outward only makes it thick. Remove what the piece covers, for as long as it is worn.

## Procedure

1. **List the slots** the game uses: head, chest, hands, legs, feet, back.
2. **Mark the body once, at finishing time.** For every triangle, store which worn pieces cover it. Sort triangles into groups by
   that mark, so wearing a piece only changes which groups are drawn. The skeleton and vertices stay as they are.
3. **Mark whole parts as well.** Hair, a strap or a buckle is often its own mesh; a hat hides all of the loose hair at once.
4. **Cut on fixed lines** that every garment shares: wrist, below the shoulder, above the knee, below the ankle. Each garment
   ends a little past its line, so the edge of the removed skin is never seen.
5. **Let one function dress the character.** It takes the set of worn pieces and works out everything that is hidden. Code that
   hides a part by hand leaves it hidden when the piece comes off.
6. **Check in motion.** For each piece, on each body: run, jump, sit, ride, from behind and from the side. Look for
   body showing through, and for **holes** where you can see inside.

## Pairs need their own mark

A join depends on two slots. Trousers without boots show a shin that boots would hide. Bare legs with bare feet need an ankle.
Mark such triangles with the pair, and test the combinations, not only each piece. This part rests on one other project's source;
the build here had few pieces and met only one such case.

## Removing a part can open a hole

The removed skin was also what closed the body. If the garment is an open shell, a plate or a loose collar, the camera can look inside
it. Separate plates that move apart need the opposite: a closed body **behind** them (`posed-see-through-render`,
generated-mesh-acceptance).

- **The piece is closed at its edges and hugs the body:** remove what it covers.
- **The piece is open or loose:** remove only what lies deep under it, and keep a band at the edge.
- **The pieces separate in motion:** keep a closed body behind and colour it dark.

This rule follows from the two cases. It was not tested as a comparison.

## Fit first

Hiding does not repair a bad fit. A cap that is too small shows a cut-off head beneath it instead of hair through it. Fit each piece to
each body, and only then mark.

Generated bodies bring a fault of their own: triangles near one leg may follow the bone of the other. Boot fur stretched between
the legs in one build until bones were assigned by side. Look for it before blaming the clothes.

## Evidence

Two independent sources reach the rule. An open game project's art guide hides parts of the body under clothes for this reason and
cuts on fixed lines. A public agent-built online world removes the bare part per slot. A finished browser game then applied it to
two bodies. There the same character with the hiding turned off shows hair through the cap and a strap through the
fleece, at the same camera. That last pair is one pose, and movement was judged by the builder.

## When not to use it

Clothes that never come off belong in the body mesh. Fur or a thin top layer that should show skin beneath it needs the skin.
