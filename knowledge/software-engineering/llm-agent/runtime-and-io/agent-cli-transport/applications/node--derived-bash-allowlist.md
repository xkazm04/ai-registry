---
layer: application
type: application
subject: agent-cli-transport
technique: derived-bash-allowlist
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# Grants derived from the verifier's own calls, and a machine that is never the builder's fault

third-life, a desktop game-making tool, has an orchestrator (the Foreman, under
`foreman/src/`) that plans a game as packages and hands each package to an unattended
editing agent through a CLI adapter. The agent edits files in a package workspace and may
run the engine's checks itself; an independent verifier then runs the same checks and
decides. Anchors were resolved on 2026-11-30 at HEAD `e80533f4`; the Node major is
witnessed by `foreman/package.json:7` ">=24".

## Conforms: one source for the grants, and it is the verifier

The derivation's source is the package's acceptance list, the exact runner calls the
verifier will make, so the agent's shell and the gate cannot drift apart
(`foreman/src/builder/allowlist.ts:2` "the only commands a builder may run are the runner calls the verifier itself will make.").
Nothing is hand-written per package. The same function that builds the verifier's
argument vector builds the agent's command, so a change to how the verifier calls the
engine changes the grant in the same edit (`foreman/src/builder/allowlist.ts:18` "export function runnerArgv(").

The prefix rule is the technique's: it runs up to and including the verb, so a grant for
one verb does not open another, and the launcher on its own word is never granted
(`foreman/src/builder/allowlist.ts:75` "the launcher alone (godot, node) is never granted").
The derivation reports what it could not grant instead of dropping it: an argument
holding a shell control operator, or a prefix with parentheses that cannot be written as a
rule, lands in `rejected` with the reason
(`foreman/src/builder/allowlist.ts:95` "argument contains a shell control operator").
A fixed deny list travels beside the derived allow list, covering version control, bulk
deletion, network fetch, package managers, other shells and privilege elevation, and the
result returns it as rules so it holds against the CLI's own matching
(`foreman/src/builder/allowlist.ts:58` "export const BASH_DENY = [").

The header comment states the limit honestly. A prefix grant does not stop the agent
from appending options to an allowed verb, so the pack and report paths stay inside its
workspace and the verdict comes from a run the agent did not make
(`foreman/src/builder/allowlist.ts:77` "the verifier's own run, not the builder's, decides.").
That is the right reading of the technique's ceiling: an allowlist bounds what the agent
can start, and the verdict's independence is what bounds what it can claim.

Edit-mode runs also strip secrets from the agent's environment by name, apart from what
the adapter's own authentication needs (`contracts/JOB.md:88` "Edit-mode builder runs do not inherit variables whose names contain").

## Upward lesson: a failure the machine caused is not feedback

The technique's premise is that the agent runs the gates so it can watch its change go
red and then green. The corollary it does not state is the one this project learned on a
loaded machine: some reds are not the change's. A frame budget missed because other
processes starved the engine, or a watchdog limit tripped by wall time, is a verdict about
the host, and feeding it to the agent as "your change failed" invites it to "fix" code that
was correct, usually by weakening the work until the budget passes.

The contract therefore classifies such failures before anything is sent. A clock-based
failure is run twice, the machine is measured against a reference pack, the run waits and
retries, and only then is the package blocked with a machine cause and the job paused; on
resume the same files are verified again with no agent run in between
(`contracts/JOB.md:164` "A busy-machine failure is never sent to a builder as feedback.").
The engine's own starvation report gets the same treatment, with the round explicitly
preserved (`contracts/JOB.md:212` "Nothing is sent to a builder and the round is not spent.").
Ordinary rounds, by contrast, are spent by any non-ok agent outcome
(`contracts/JOB.md:78` "A builder run whose outcome is not `ok` consumes a round").

The general rule for any harness that grants an agent its project's checks: **classify a
red by cause before routing it.** A red the agent's change caused is feedback and costs a
round. A red the host caused (clock, contention, a missing tool) is a could-not-run for
the harness to resolve, is never shown to the agent as a finding, and costs the agent
nothing. Without the split, the round budget meant to bound a struggling agent is spent by
a busy machine, and the agent's edits drift toward whatever makes the host's noise go
away.
