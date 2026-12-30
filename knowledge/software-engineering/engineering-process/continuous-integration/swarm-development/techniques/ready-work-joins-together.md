---
layer: technique
type: technique
subject: swarm-development
technique: ready-work-joins-together
status: forged
laws: [one-validation-door, failure-not-empty-success, limits-are-derived]
shared_with: []
use_when: [finished pieces wait in line to be merged and tested, adding agents did not make the swarm faster, each join copies all packages and runs every test again, checking each portion before signing takes as long as the work]
---

# Ready work joins together

When each agent has a copy of its own, their work meets at one place, and that place handles one
thing at a time. Each join makes a fresh copy, puts one piece on the line, and proves the whole again.
The rate of the swarm is the rate of this desk. Add agents and the line in front of it grows; nothing
else does. So before the number of agents is raised, look at the desk: how many minutes does one join
take, and how many pieces become ready in that time? **If more than one, the desk is the bottleneck
and joining one by one is the fault.**

## Everything that is ready, in one go

Whatever has passed its own reading and its own tests by the time the desk is free goes in together:

- **Each piece stays its own commit**, put on the one before it. The line can still be read, blamed and
  taken apart by piece.
- **Only the last state is tested**, once, in one copy, with one start of each test program, over the
  tests of all pieces in the group and of everything that is in already.
- **A piece that meets another in the text** does not hold up the rest. It is left out of this group and
  comes back by itself.
- **Before anything goes in**, what did not pass its own reading is told so. A group is made of work that
  is expected to pass, not of work that is being tried out.

Continuous delivery has known this for long as batching in a merge queue, and its limit is known too:
the chance that a group passes falls with its size, as the product of its members' chances.

## When the group fails

Halve it: half as many go together the next time, down to one, and only the piece that fails alone is
told that it broke something. Never send a group's failure to all of its authors. All but one will look
for a fault that is not theirs, and some will find something to change. When a group passes, the limit
is lifted again.

The rule needs an honest check to work on. A test that fails now and then breaks groups at random, and
halving then finds an innocent piece. Sort the failure first
([only-new-failures-count](./only-new-failures-count.md)), then halve.

## What goes by itself

- **Several attempts at one piece.** One has to be chosen, and that is a decision, not a join.
- **Tests written apart from the work they test**, since they are meant to fail when they come in.
- **The closing turn**, which may touch everything.
- **Work whose tests no agreed command can run**: it needs the project's full checks to stand in for them.

## Make the fixed price of a join small

A join's price is mostly preparation. Three measures, in the order of what they bring:

1. **Install packages once, copy afterwards.** Several installs at the same time each take several times
   as long as one alone. Keep what was installed on the starting commit and give each copy its own. A
   work that changes the package list falls back to an install.
2. **Make copies ahead** while nobody waits, and move them into place. With many agents at work, copying
   itself becomes slow at the moment it is needed.
3. **Read ahead.** The reading of a finished piece needs no copy and no turn at the desk. As many can be
   read at once as there are agents; only the join is serial.

Copies pile up as quickly as they are made. Delete each as soon as it is done with, not when the machine
is idle, because in a swarm it never is, and keep a floor of free disk below which none is made ahead.

## The same mistake again at the end

The finished work is often laid out in portions for signing, and each portion then gets the full checks,
one after another. That is the desk's line once more, after all the work is done. **Run the full checks
once, on everything.** For the portions before the last, run their own tests; when a portion's fitness
alone is only known from the whole, say so on it, and run the check when the person takes that portion
and not the rest ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).

## Boundary

[integration-door](../../../codebase-stewardship/concurrent-vcs/techniques/integration-door.md) owns the
door into a line that others use too: its lock, the dirt of the target, the teardown, and what becomes
of claims. It is serialized, and stays so. A group is one integration through that door. What is
decided here is how much goes through at a time, on a line that belongs to the swarm alone.

And the best join is the one that is not needed. When the pieces belong to one goal and need not be
signed apart, [crew-in-one-copy](./crew-in-one-copy.md) removes the desk.
