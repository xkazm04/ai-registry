---
layer: application
type: application
subject: rigid-body-simulation-stability
technique: loose-load-on-a-sprung-vehicle
stack: node
status: forged
verified_on: 2026-12-28
---

# Nine loose logs on a six-wheel truck in Rapier

A finished browser game on the Rapier JavaScript package. The same module runs in Node, where the settings were compared.
Engine source read on the master branch; behaviour measured on 0.21.0.

## Values that shipped

| Part | Value |
| --- | --- |
| Step | 1/120 s, 6 solver iterations |
| Logs | nine rounded cylinders, density 470, friction 0.58, restitution 0.03, continuous collision on |
| Bed | friction 0.85, front wall, three pairs of posts 0.62 m high |
| Wheel | five rays across an arc (0, ±0.5, ±0.95 rad), the strongest support wins |
| Spring | 96,000 and 118,000 N/m by axle, damping 9,500 and 12,500 N·s/m |
| Stop | 620,000 N/m near the end of travel, at most 115,000 N per wheel |
| Grip | road 0.86, mud 0.52, grass 0.70, forest floor 0.64, rock 0.80; water lowers it |

They fit this truck, its mass and this ground.

## Engine facts behind them

- **The built-in ray vehicle ignores ground friction.** In `ray_cast_vehicle_controller.rs` the limit is suspension force times
  the wheel's own `friction_slip`. Ground friction 0 and 1 gave the same 19.22 m/s after 3 s; a slip of 0.3 gave 14.05.
- **It scales springs by the chassis mass only.** Stiffness 30 with a 4 t chassis sagged 0.08 m empty and 0.16 m under a separate
  4 t load. The default limit of 6,000 N per wheel put the loaded truck on its belly. This game wrote its own wheels.
- **Forces persist.** `addForce` stays until reset. The game applies `applyImpulse(force * dt)` each step instead, so nothing
  carries over.
- **Side force height.** Applied 0.26 m above the ground, it lets the truck lean and spill before it rolls over.

## The comparison

One value changed per arm, the crane off, three levels times three random loads. Logs on arrival, summed over nine runs
of nine logs:

| Arm | Logs of 81 | Runs lost |
| --- | --- | --- |
| shipped | 73 | 0 |
| posts 1.2 m | 81 | 0 |
| posts 0.31 m | 48 | 3 |
| log friction 0.3 | 77 | 0 |
| log friction 0.9 | 74 | 0 |
| log friction 0.15 | 38 | 7 |
| one grip on every ground | 73 | 0 |
| driver 1.3 times faster | 74 | 0 |

A lost run ends when four logs or fewer remain, so sums for losing arms count the logs left at that moment.

## Limits

A scripted driver that knows the rough stretches. No person's runs, and no second engine.
