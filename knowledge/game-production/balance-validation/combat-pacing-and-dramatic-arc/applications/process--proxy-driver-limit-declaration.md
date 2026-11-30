---
layer: application
type: application
subject: combat-pacing-and-dramatic-arc
technique: proxy-driver-limit-declaration
stack: process
status: forged
verified_on: 2026-11-30
---

# A wave-survival tuning loop that declares its test player a proxy

The project is a top-down action game whose combat is tuned overnight by a loop: a scripted
test player plays seeded runs of a wave gauntlet at three skill profiles, a tuner proposes
table edits, and the owner picks in the morning. Anchors were resolved against project commit
`7d9d63690`. The technique was written for a racing driver; here the proxy is an on-foot
player, and the declaration is in place as a standing section of the loop's procedure
document. Everything below is simulated; no human sample exists at this commit.

## The declaration, field by field

- **Driver policy and skill tier.** The profiles are a published table of reaction ticks, aim
  error, share of large tells read, roll chance and retreat thresholds:
  `docs/gauntlet-loop.md:78 "| Profile | Reaction ticks | Aim error"`.
- **Input path.** The bot emits ordinary per-tick input into the simulation
  (`docs/gauntlet-loop.md:76 "emits packed"`), and the document states what that path gives it that
  a screen does not:
  `docs/gauntlet-loop.md:92 "Unlike a human player, the bot knows every living hostile's position"`.
- **What it cannot see like a person** is a named section,
  `docs/gauntlet-loop.md:316 "Where the test player is unlike a person"`, listing among others
  `docs/gauntlet-loop.md:318 "The bot reads the sim directly. It knows enemy positions, tells and projectile paths."`,
  `docs/gauntlet-loop.md:319 "It has no fatigue or tunnel vision."` and
  `docs/gauntlet-loop.md:322 "It checks its own blast clearance before firing."`
- **Human sample: none,** stated as a rule rather than a field:
  `docs/gauntlet-loop.md:329 "A change kept for this bot is a hypothesis about human play. Check it in a playtest."`

The boss lane applies the same discipline to its own figures: three bots per boss, with hit
rates judged against the one built to miss like a person
(`docs/decisions.md:664 "Hit rates are judged against the human."`) and the retiring check
named (`docs/decisions.md:664 "Re-check: when a playtest gives a real human read rate."`) —
procedure step 4.

## The skill-sensitivity rule, met honestly

The technique says a gate insensitive to driver skill is not measuring driving. The loop's
own target is a separation test between profiles
(`docs/gauntlet-loop.md:5 "is at least three waves deeper and it dies later on at least 75% of shared seeds"`),
and on the merged game it did not separate them:
`docs/gauntlet-loop.md:325 "Expert's better aim and timing bought no measurable survival lead"`, with
`docs/gauntlet-loop.md:325 "Expert outlasted average on 1/15, 1/9 and 2/10 shared seeds respectively."`
The document does not report the expert as passing. It names the cause — runs alive at the
cap score a lower bound (`docs/gauntlet-loop.md:11 "An expert alive at wave 40 therefore scores **at least 40**."`)
— and the remedy:
`docs/gauntlet-loop.md:11 "Judging that profile at this limit requires a harder game that produces deaths within it."`
That is the unmeasured-is-not-a-pass law held at the top profile: the verdict there is
*not judgeable at this limit*, not *fine*. The same falsifier is the reason no tuning result
in this loop may be called felt: a change that moved the average bot and could not move the
expert has been shown to the proxy's middle tier only.

## A slot for the human sample already exists

The batch tool accepts run files from a human profile beside the bot profiles
(`tools/gauntlet/batch.mjs:27 "const hint = /^(novice|average|expert|human)-(\d+)\.json$/.exec(file);"`),
and the report keeps such input selectable
(`tools/gauntlet/report.test.mjs:184 "human input remains selectable"`). When a playtest
arrives, it lands beside the proxy figures in the same report rather than in a separate
document, which is procedure step 5's shape.

## Deviations

- **The declaration is prose maintained by hand, not emitted beside each figure.** The section
  lives in the procedure document and is retyped into nightly reports
  (`docs/day/2026-11-22/n23-loop/REPORT.md:271 "Where the bot plays unlike a person (the honest limit)"`);
  the report generator under `tools/gauntlet/` prints no per-figure declaration and no
  `human sample: none` line (`git grep` at this commit found none). Procedure step 2 stays the
  standard: a field the generator emits cannot be dropped on a rushed night.
- **Verdict lines do not carry the qualifier.** Figures in the proposals read as plain
  measurements; *met for the declared proxy, simulated* appears nowhere as the wording of a
  verdict. The section above is the qualifier, one scroll away from the numbers it governs.
