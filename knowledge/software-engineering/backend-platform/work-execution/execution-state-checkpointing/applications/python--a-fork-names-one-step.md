---
layer: application
type: application
subject: execution-state-checkpointing
technique: a-fork-names-one-step
stack: python
status: forged
verified_on: 2026-12-08
source: shepherd-agents/shepherd-experiments
counterpart: external
---

# Shepherd's experiments: the fallback that moves the files and not the conversation

Shepherd is a runtime for agents that manage other agents. Its paper (arXiv 2605.10913v3) says "The
agent and its environment are forked atomically." The experiments behind the paper are in a companion
repository (MIT, read at `c12ebd1b774cf12f70ef2b4486e61e7052f3e3ab`, 2026-12-08) and pair the two halves by
hand. Nothing was run.

## The fallback that splits them

In the run-shortening experiment a finished run is forked at an earlier step with a hint.

1. A snapshot that fails is logged and its name set to nothing:
   `exp/trajprune/src/experiment_trajprune/workers/e2b_runner.py:360` "snapshot fork {snapshot_name} failed"
2. The fork then takes its files from the start of the task:
   `exp/trajprune/src/experiment_trajprune/workers/e2b_runner.py:515` "parent_scope = prior if prior else"
3. The conversation is still cut at the requested step:
   `exp/trajprune/src/experiment_trajprune/workers/e2b_runner.py:538` "resume_msgs = list(baseline_messages[: keep_until + 1])"

Step 2 is repeated in the two sibling runners. In this runner and one sibling, a fork call that keeps
failing is also retried from the start of the task. The worker then holds a conversation about edits
that its files do not contain.

The saved rerun has the requested step and not the files' origin. A missing snapshot can still be
found, because the parent run's steps are saved with their snapshot names. A fork call that fell back
leaves only a log line. No results are published, so whether either fallback ever ran is unknown. The retry wrapper says fork failures were seen:
`exp/trajprune/src/experiment_trajprune/workers/_resilience.py:4` "the transient failures we observed in the full run"

## The record that keeps them together

The training experiment in the same repository stores one record per turn, with the file scope, the
message length and the token offset:
`exp/mcts-rl/src/experiment_mcts_rl/slime_terminal/tree_branch.py:58` "class TurnSnapshot"

When the wanted turn has no record it uses another whole record, so files and conversation move
together. The turn counter does not move with them, so the branch gets fewer turns than its position
would give it.

## What it cannot do

This shows how the pairing is stored, not that the stored files are right. Whether a turn's file scope
stays frozen while the run continues depends on a package that is in neither repository.
