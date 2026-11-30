---
layer: technique
type: technique
subject: proxy-player-tuning-loop
technique: bounded-knob-authority
status: forged
laws: [no-gate-self-certifies, refuse-rather-than-destroy]
shared_with: []
use_when: [letting an unattended process change balance numbers, deciding which tables an automatic tuner may write, reviewing a tuning branch after a night of runs]
---

# Bounded knob authority

The named concern: an unattended tuner is trusted because of the size of the box it works in,
not because of its judgement. It may step only catalogued numbers, one step per knob per run,
within a per-step ratio and a drift cap against a write-once baseline; tables shared with other
modes or recorded replays are excluded by default; each kept knob is one commit on a tuning
branch; and it never merges.

## The catalogue

Every number the tuner may touch is an entry naming:

- **the table and the address** of the value inside it;
- **the kind** (integer or real) and **hard bounds**;
- **the stable identity of the row** when the address points into a list, checked on proposal and
  on apply, so a reordered list cannot redirect an edit to a neighbour;
- **a permitted direction** where only one is meaningful (a cost that may only fall);
- **the unit** when the stored integer counts a coarser unit than the step needs;
- **whether it is shared** with another mode, a scripted sequence or a recorded replay.

An address that does not resolve, or a row whose identity changed, stops both proposal and
apply. Mechanics, code, skills and effects are not knobs; changing them is a separate proposal
for a person.

## The bounds

1. **Per-step ratio.** A step stays within a band of the current value (0.8 to 1.25 is a sound
   default, symmetric in log terms). One step per knob per run window, counted across plans and
   surviving a revert, so the tuner cannot oscillate a knob inside one night.
2. **Drift cap against a write-once baseline.** The first time a knob is seen, record its value,
   the date and the commit, and never overwrite it; later runs append only new knobs. The value
   must stay within a wider band of that baseline (0.5 to 2 times). Without it, ten nights of
   legal steps compound into a number nobody chose. Commit the baseline before applying.
3. **Integer honesty.** Round integer steps inside the intersection of the bands. A step that
   rounds back to the current value is refused and reported with its reason. When a knob has no
   legal step at all, the remedy is to re-express its unit (count in tenths), which is a person's
   change to the catalogue, not the tuner's.
4. **Shared tables excluded.** By default the tuner skips every knob whose table feeds another
   mode or a golden replay, and one shared member excludes its whole group. The plan lists each
   skipped candidate with that reason. An explicit opt-in flag makes them eligible, and the
   person who passes it owns the replays it moves.
5. **A plan limit.** A handful of edits per run, ranked by the size of the miss they answer, so
   the after batch can still attribute its changes.

## Apply, confirm, revert

Apply runs on a tuning branch in a separate checkout. It refuses a dirty tree outside the
evidence and build directories, checks each starting value against the plan, checks that the
table survives a canonical round trip byte for byte and still matches its schema, and commits
**one knob or one named group per commit**, with trailers naming the plan, the knob and the run.
Repeating an interrupted apply recognises its own commits.

Confirmation matches the before batch to the plan by hash, pairs runs by seed and stratum, and
writes a ledger row per edit: old, new and baseline values, the original miss, the paired gain,
its interval, the floor and the verdict. Every rejected, noisy or undetermined edit gets a revert
commit, so the branch carries zero net table change unless something was kept.

## What stays with a person

The tuner never merges. A person reads the ledger and merges what was kept. A person decides any
move past a baseline bound, any change to the tuning rules, any opt-in to shared tables, and any
new move or mechanic. The tuner may write such things only as **proposals**: each cites the
measured problem (with its figures and the runs that show it) and what a player could do
differently, and nothing is built.

## Decision rules

- When a miss has no eligible knob, record the miss with its reason; do not widen the catalogue
  from inside the run.
- When an edit is kept for the proxy, record it as a hypothesis about human play with the
  playtest that would confirm it.
- When a refused step recurs on the same knob for several nights, the knob's unit or bound is the
  finding; raise it to a person.

## When not to use this

- Interactive tuning with a designer at the keyboard; the person is the authority and the
  bounds are friction. Keep the ledger anyway.
- Numbers that define a rule the systems canon owns (a damage-stacking law, a hard floor): those
  are never knobs, however tempting the miss.
