---
layer: technique
type: technique
subject: shared-field-navigation
technique: obstacle-cost-by-controller
status: forged
laws: [a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [attackers can break the obstacles that block them, player-commanded units and autonomous attackers path over the same map, a siege wave mills along a wall or commanded units start digging through one]
---

# Obstacle cost by controller

The named concern: one breakable obstacle, two correct costs. An autonomous attacker and a
unit the player commanded read the same cell word, but they want different things from a wall,
so their cost functions must price it differently.

## The attacker: cost to break

For an autonomous attacker, a breakable obstacle owned by the other side is part of the route.
Its cost is what it takes to get through it, expressed in the same unit as walking: the time
to break it plus the time to cross the cell.

- **Same unit as the rest of the route.** If walking one cell costs one, a wall that takes
  forty cells' worth of time to break costs forty-one. A strength figure added to step costs
  without conversion has no meaning, only a magnitude.
- **State the reference attacker.** Time to break depends on the attacker's damage rate, but
  the field is shared by everyone with one key. Pick a reference rate per movement kind or per
  wave tier, write it beside the conversion, and accept that a strong attacker will
  over-respect walls and a weak one under-respect them.
- **Clamp with care.** Packing strength into a few bits clamps it. Above the clamp every wall
  looks equally strong, so the attacker cannot tell the strongest wall from a merely strong
  one. Set the clamp above the strength of anything a defender can build, or scale
  logarithmically.

The result is the siege behaviour players expect: the wave walks around a wall when the
detour is cheaper, and breaches the weakest stretch when it is not. A gap left open in a wall
pulls the whole wave through it, which is a defender's tool and is working as designed.

The field only says "through here". The attacker's behaviour must then attack what blocks it
when it arrives at a cell it cannot enter; without that, a route through a wall is a route
into a wall.

## The commanded unit: effectively impassable, straight line first

A unit the player ordered somewhere is carrying out the player's intent, which is "go there",
not "go there by force". For it, an enemy obstacle costs a sentinel far larger than any
real route, and a reader treats any cell at or above a cap as closed.

- **Effectively impassable, not impassable.** The sentinel keeps the cell in the graph, so
  when the only way to the destination is through the wall, the search still finds that
  route instead of reporting the destination unreachable. Impassable proper is kept for the
  unit's own side's walls and for neutral terrain.
- **Straight line first.** Before any search, cast a ray from the unit to the destination
  through the unit's own cost function, widened by its body size. If the line is clear, walk
  it. Most orders are short and open, and the search never runs.
- **Cache the ray.** Re-cast only when the unit enters a new cell or the world has been edited
  since the last cast, keyed by a world edit counter. Near the destination, use a permissive
  test that ignores wall edges, or units stop a cell short of the point they were sent to.

## Own and neutral obstacles

Both controllers treat their own side's solid obstacles as impassable, unless the obstacle is
explicitly passable by its owner, such as a gate. Neutral solid terrain is impassable to
everyone. Only the other side's obstacles are priced by controller.

## Decision rules

- **When an autonomous attacker can break what blocks it, price the obstacle as time to break
  in route units, against a stated reference attacker.**
- **When the player commanded the move, price enemy obstacles above any real route and try a
  straight line first.**
- **When strength is clamped for packing, put the clamp above the strongest buildable
  obstacle**, or the strongest walls are indistinguishable.
- **When the field routes through an obstacle, the attacker's behaviour must attack it on
  arrival**, and that is tested, not assumed.

## When not to use it

- **Obstacles nobody can break.** Then the obstacle is terrain and impassable for everyone.
- **Games where commanded units are expected to clear paths.** If the player's order means
  "get there by any means", the commanded function takes the attacker's pricing, and the
  distinction collapses on purpose.
