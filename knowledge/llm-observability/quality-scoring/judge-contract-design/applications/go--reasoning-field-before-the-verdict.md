---
layer: application
type: application
subject: judge-contract-design
technique: reasoning-field-before-the-verdict
stack: go
status: forged
verified_on: 2026-12-08
source: alibaba/open-code-review
counterpart: external
---

# Open Code Review: field names chosen so that a sorting serializer puts the analysis first

Open Code Review (Apache-2.0, read at `c135e05f5658e5e2c4366d3ff18c10a0fe9399fe`, 2026-12-08) lets a
second model call remove review comments that the diff disproves. The call answers through a tool
whose parameters are a Go map. Nothing from the tree was run.

## What the tree does

- The parameters are `analysis`, one entry per candidate comment, and `comment_ids`, the ones to
  remove. Both are required.
- The order comes from the names. Go's JSON encoder sorts map keys, and the comment says so:
  `internal/agent/agent.go:1651` "Field order matters and is load-bearing. Go serializes these"
- It records what the other order did, seen in replayed sessions:
  `internal/agent/agent.go:1654` "order reversed it picks ids first and cannot retract them: replaying"
- It warns against renaming the fields into another order. No test under
  `internal/` mentions this tool's `analysis` field, so the comment is the only guard.

The commit that made the change (pull request 295) explains that `comment_ids` had been sent first by
accident of the alphabet.

## What the figures do not show

The commit reports that, over 455 replayed calls, real findings deleted fell from 8 to 0 and removal
precision rose from 36% to 88%. The first precision figure is unclear: 8 real findings among 22
removals would leave 64% of the removals correct, and 8 of 22 is itself 36%. Field order and the
grounds for removal changed together, so neither effect was measured alone. The author adds that the
new grounds came from the same data, which makes it "a training-set result". No raw data is published.

## What it cannot do

Names that sort correctly fix the order in the request. Whether the model writes its reply in that
order depends on the provider. Google's structured-output guide (read 2026-12-08) says that without
its `propertyOrdering` field most clients get properties alphabetically, required ones first; this
pair of names happens to satisfy that rule too. OpenAI's guide (read in part, same day) says the
schema's order is preserved.
