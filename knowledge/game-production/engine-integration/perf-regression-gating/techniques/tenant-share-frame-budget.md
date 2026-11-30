---
layer: technique
type: technique
subject: perf-regression-gating
technique: tenant-share-frame-budget
status: forged
laws: [a-budget-shapes-the-output, a-number-carries-its-unit-and-basis, unmeasured-is-not-a-pass]
shared_with: []
use_when: [several independently authored games or modules tick inside one shared frame, a per-module frame budget was set for a world of one, choosing the percentile a per-module cost gate reads, a cost run was taken on a busy machine]
---

# Tenant share of a frame budget

The concern: a host runs several independently authored modules — games in one world,
plug-ins in one simulation, scripted tenants of one scheduler — inside the same frame, on
the same stage of it. The per-stage budget of the neighbouring technique says what the
simulation stage may cost; it does not say what *one tenant* of that stage may cost. A
per-tenant number set for a world of one — *a module may use half a frame at the tail* —
lets a single tenant take what the scheduler had to share, and nothing fails until the
world is full and every frame is late.

## Procedure

**1. Start from the tier budget the scheduler holds, not from the frame.** The host's
scheduler already divides the frame: so many milliseconds for the tenants near the player,
so many for the ones far away, with throttling when a tier runs over. That tier budget has
one owner, the scheduler's configuration, and every tenant budget is derived from it, never
restated beside it.

**2. Declare one occupancy for each tier, and divide.** Name the roles a tenant can hold —
the one in focus, one of several nearby, one far away — and how many of each the tier is
designed to carry at once. The focal tenant's share is what is left for it once its designed
companions are seated; a one-of-many tenant's share is the tier budget divided by the number
of such tenants. Write the arithmetic beside the number: tier budget, occupancy, share. A
budget whose derivation is not written down cannot be moved when the occupancy changes.

**3. Choose the statistic by role.** A tenant alone in focus owns its long frames: its tail
is the frame's tail, and the player feels it as a hitch, so its share is gated on a high
percentile. A tenant that is one of many consumes the shared budget through its typical
cost, frame after frame, while the long frames of independent tenants rarely coincide; its
share is gated on the median. The median has a second property that makes it the
practical choice for this role: on a loaded machine it barely moves, while the high
percentile moves by an order of magnitude or more, so a median gate can still be judged on a
shared machine.

**4. Keep a tail ceiling on every tenant anyway.** The median cannot see a spike the
tenant causes. Any tenant may be the one in focus tomorrow, so every tenant is also held to
the focal tail budget; the role decides which statistic measures the *share*, not which
tenants escape the tail.

**5. Close the arithmetic at the limits, or say where it closes.** Sum the shares at their
limits under the declared occupancy and compare the sum to the tier budget. If it closes
only at a lower target — a band below the limit reported as *above the target* — say so:
the limit then admits a world that does not fit, and the target is what fits. Summing a
tail of one tenant with medians of others is a planning estimate, not a measured fit; the
fit is measured by a composed run at the designed occupancy, against the tier budget,
because shares derived as if costs add assume tenants share nothing.

**6. Derive the role from placement the host owns.** Whether a tenant is focal, one of
many, or alone in its own world is read from where the host placed it, never declared by
the tenant, and no tenant can raise its own budget. A tenant that runs alone in a world of
its own is a separate class with the whole world's share, and it has its own check, so a
reader of a verdict can see which class judged it.

**7. Publish each budget with today's heaviest tenant beside it.** The heaviest real
tenant's figure, the multiple of headroom it leaves, and the one constant to move if the
team decides to admit heavier content. A budget presented without that line reads as a law
of nature; with it, it reads as the policy it is
([a-budget-shapes-the-output](../../../_laws.md#a-budget-shapes-the-output)).

**8. Record whether the machine was quiet, and never promote a busy run.** Before the first
scenario and after the last, sample the whole machine: its use of all processors, and a
probe thread's share of one processor over a short window. A run on a busy machine is
recorded with *quiet: false* and the sampled evidence beside it; it may be read and
compared, but it is never a baseline. A gate that finds no quiet baseline, or finds the
machine busy, has judged nothing and reports could-not-run, not pass
([unmeasured-is-not-a-pass](../../../_laws.md#unmeasured-is-not-a-pass)). Calibrate the
quietness thresholds on the lane: thresholds no real run ever meets record nothing, and the
move that fixes them is recorded with its date and its owner.

## Decision rules

- When the only per-tenant number is a fraction of the whole frame, re-derive it from the
  tier budget and the occupancy before gating; a world-of-one budget is not a share.
- When tenants share a cause of long frames — one physics solver, one collector, one
  streaming queue — their tails are correlated and the median share understates the
  composed tail. Gate the tail of the composed run as well.
- When the occupancy of a tier changes, every share derived from it changes with it; the
  budgets are regenerated from the arithmetic, not edited one by one.
- When a tenant's class cannot be determined from placement, hold it to the strictest
  share and say why in the verdict.
- When a tenant is heavy enough to pass the old world-of-one budget and fail both shares,
  that is the budget working, not a regression in the gate; record which content the new
  budget refuses.

## When not to use

Do not divide a budget among tenants that run on separate threads or processors. They do
not share a stage; each is a stage, and the per-stage technique applies to each.

Do not use it for a single game whose systems happen to be modular. Modules of one product
are budgeted by the team that owns all of them, against one frame, and a per-module median
adds a field without a decision behind it.

Do not read the median gate as protection against hitches. It protects the shared budget;
the tail ceiling and the composed run protect the frame.
