---
layer: technique
type: technique
subject: execution-state-checkpointing
technique: a-fork-names-one-step
status: forged
laws: [failure-not-empty-success, gate-sees-target, count-carries-predicate]
shared_with: []
use_when: [forking an agent run from an earlier step, deciding what a fork does when the snapshot for its step is missing, a harness can only be started from its first prompt but its files can be restored to any step, comparing several models from one checkpoint, a resumed worker applies notes to files that already contain the changes]
---

# A fork names one step

An agent run has two histories: what the agent was told, and what its files held. Different
mechanisms store them, so a fork can restore them to different steps. Nothing fails when it
does. The agent reads that it edited a file, finds the file unedited, works around it, and the
result is recorded as a fork from step n.

**The step the agent continues from, the step its files come from, and the source of every
tool result in between must agree. A fork that cannot make them agree is refused.**

## The combinations that agree

| Agent starts at | Files restored to | Tool results before n | Needs |
| --- | --- | --- | --- |
| n | n | not needed, nothing before n runs | an agent that can start in the middle of a conversation |
| the start | n | all served from the recording | every tool call can be intercepted |
| the start | the start | produced by running the tools again | tools that repeat exactly, and effects that may happen twice |

Workflow engines document the first two. One resumes at the checkpoint and does not run earlier
steps again. Another re-runs the workflow code and hands it each finished step's recorded result.

## Two ways to break it

Two unrelated projects that fork agent runs each state the rule, and each has a path that breaks
it, in opposite directions. Both paths were read in code, not run.

- **Files ahead of the agent.** The harness accepts only a first prompt, so the agent starts over
  while the files are restored to step n and the tools run for real. The recorded answers ask for
  edits the files already hold. An append is applied twice, and a text replacement fails because
  the old text is gone. That failure changes the next request, which may then stop matching the
  recording before step n.
- **Agent ahead of the files.** The snapshot for step n is missing, so the files fall back to the
  start of the task, while the conversation is still cut at step n. The fallback was added to
  survive a flaky snapshot call, and it turns a failure into a wrong starting state
  ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).

## Decision rules

- **Write one record per step**, after the step's tool result is in both histories: the
  conversation position, the file capture, and the budget used. A fork reads all three from it.
- **A fallback changes the record, never one field of it.** If step n has no capture, use an
  earlier step's whole record or refuse. Never round forward.
- **Store the step the fork used**, beside the step that was asked for. Where only the request is
  stored, the mismatched runs cannot be found afterwards.
- **If the agent can only start over**, serve every earlier tool result, or restore the starting
  files and let the tools run forward. Do not combine a fresh agent with the files of step n.
- **Restoring files does not recall a message, a push or a payment.** Running the tools again sends
  them again. If a step before n had such an effect, serve its result or refuse the fork.
- **In a comparison, print the prefix check beside each verdict**: requests before n that did not
  match, and live calls made before n. A row with a live call before n did not start where its
  label says ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).

## A test that can fail

A tool that overwrites whole files gives the same result from either state, so a test agent with
only that tool passes while the fork is broken
([gate-sees-target](../../../../_laws.md#gate-sees-target)).

1. Record a run with an append and a text replacement before step n.
2. Fork at n. The files equal the recorded files at n, and every tool result before n equals the
   recorded one.
3. Delete the capture for n and fork again. The fork refuses, or it names an earlier step and the
   conversation ends there too.

## The same pairing on a resume

The second history need not be a chat. A review, a plan or a list of findings describes one
version of the files. If a step replaces the files and then records that it finished, a stop in
between leaves the old notes beside the new files, and the resumed worker applies them again. Keep
the version the notes describe until the step is recorded as done, and resume from that copy. This
is the pairing rule only. A resume replays no steps, so the rest does not apply to it.

## Boundaries

- A deliberate **rewind** restores the files and keeps the conversation, so that the agent knows
  what it tried. It has to be told that the files moved
  ([the-record-outlives-the-rewind](./the-record-outlives-the-rewind.md)).
- [resume-mints-a-duplicate](./resume-mints-a-duplicate.md) covers identities that a copy carries.
  This covers the position a copy starts from.
- A correct fork fixes the prefix only. The next model call is a new sample, so one branch that
  ends differently says little about the change made at the fork.

## When not to use it

When each step starts a fresh conversation from the files alone, the files are the whole state and
there is nothing to pair. A run whose tools change nothing has only a conversation position.
