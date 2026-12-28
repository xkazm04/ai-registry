# Sparks that are not one idea with one build

Everything in SKILL.md holds except what the matching section changes.

## A brainstorm, or a list of ideas

- Scout by running the repo's own instruments (its gates, benches, screens, logs), so every idea on the
  list carries a measured gap.
- An idea that touches money, auth or a signed or wire format gets a feasibility read **before** it is
  offered, not after it is chosen.
- One multi-select triage replaces the waves and the go-gate. Show what you dropped, with the reason.
- Cut packages by file ownership, not by idea. Give each idea its own row in `Spark.md`; report the run as
  `partial` if a chosen one did not land.
- A builder's baseline in a tree that others are editing is not a baseline. Take it once, from the base
  commit.

## A campaign of repeated rounds

- A written policy replaces the questions: what is accepted without asking, what is parked, what is never
  touched. The operator approves the policy once.
- State every cap and the total it implies ("three per cycle ends the run at four hours"), and ask whether
  that is wanted. Write the stopping rule before round one, including one for a noisy judge.
- Read the log of every round that did not land before starting the next.
- Size a long run from a pilot's measured time, and check disk and memory first.

## A plan, a prototype or an experiment

- The document, the pick or the verdict is the deliverable. The run ends `parked` or `partial`, and says
  whose answer it waits for.
- Prototypes: write the shared fixture (real data where it exists) and one shared verifier before the
  fan-out. Builders share a typed contract for the variant switch and touch nothing else in common.
- N variants are N different concepts, not N styles of one. Put the product's identity, tokens and layout
  limits in the brief as hard requirements. Two rejected rounds mean the brief is wrong.
- The Director views every variant at the primary viewport before showing it.

## Several repos

- Read each repo's rules file and its freeze or deadline record during targeting. A repo in a freeze gets
  a branch, and the gate question says so.
- Survey first: one `git grep` pass per repo for the thing in question sets the scouts' agenda.
- Copy the contract into the brief folder at fan-out. A live file that changes mid-run reaches one side.
- Each repo keeps its own gates, commit rules and landing. The door that accepts a new shape lands before
  the producer that sends it.

## A new or empty repo, or an extraction

- Scout the repos the idea is extracted from or must integrate with, under the same brief, and say so in
  `## Targeting`.
- A platform is a scout target too: its time limits, transaction rules and permissions shape the design.
  Check that the host machine can run the toolchain before a brief installs it.
