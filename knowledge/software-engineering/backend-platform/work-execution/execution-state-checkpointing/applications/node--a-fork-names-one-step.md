---
layer: application
type: application
subject: execution-state-checkpointing
technique: a-fork-names-one-step
stack: node
status: forged
verified_on: 2026-12-08
source: Continuum-AI-Corp/OrcaReplay
counterpart: external
---

# OrcaReplay: files restored at the checkpoint, agent started from its first prompt

OrcaReplay (Apache-2.0, read at `a9178ca26af95cfd3231b8eb2da4ae11dbbd0a84`, 2026-12-08) records an
agent through a proxy in front of the model and can fork the run from a checkpoint. Its CI workflow
pins Node 20 and 22. Nothing from the tree was run, so the failure below is read from the
code.

## What it gets right

- A checkpoint needs a file snapshot from its own turn and a complete conversation before it:
  `packages/core/src/graph.ts:63` "A snapshot only vouches for the state of its own turn"
- A fork asked for between checkpoints goes to the earlier one, never forward, and says so.
- A missing snapshot is refused, with the reason in a comment:
  `packages/cli/src/commands/replay.ts:945` "a fork from the wrong state is the failure this machinery exists to prevent"

## Where the three positions part

| Part | Position | Where |
| --- | --- | --- |
| Files | the checkpoint | `packages/cli/src/commands/replay.ts:970` "restoreFrom.fs.restore(restoreFrom.tree, worktree" |
| Agent | its first prompt | `packages/cli/src/commands/replay.ts:1172` "userArgs: driveArgs(adapter, ctx, out, args)" |
| Model answers before the checkpoint | the recording | `packages/cli/src/commands/replay.ts:914` "const forkAt = ctx.exchanges.filter" |
| Shell and file tools before the checkpoint | run for real | `README.md:115` "executes the recorded tool calls for real" |

So the agent is told to make edits that its files already contain. A fork before the first
completed edit is not affected, and neither is a tool that overwrites whole files. The project's test
agent has only that kind of tool:
`packages/cli/test/fixtures/fake-agent.mjs:87` "writeFileSync(join(cwd, toolUse.input.path), toolUse.input.content)"

A tool call that now fails changes the error flag, which the request matcher keeps. A fork answers a
request it cannot match with a live call, also before the checkpoint. It records a divergence when it
does. The comparison table does not show that count:
`packages/cli/src/commands/compare.ts:162` "'MODEL', 'VERDICT', 'TOKENS', 'COST', 'WALL', 'RUN'"

## What it cannot do

The proxy sees model calls, not tool execution, so it cannot serve a shell or file result to an
agent it did not build. From this position the consistent choice is the starting files with the
tools run forward. Exact replay in the same file already restores the first snapshot.
