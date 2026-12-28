# L1: theoretical, from the code

No browser. **Dispatch one subagent per `character x journey`, in parallel.** Each gets the Character,
the journey, the rubric, `references/record.md`, this file and the brief. It writes a report and its two
JSON files, and returns a summary. Some harnesses refuse report files from a subagent: then it returns
all three in its last message, and you write them.

## The brief

- **Mark every lead of yours `HYPOTHESIS - verify independently, and contradict me if the code says
  otherwise`,** or verify it before dispatch. You wrote it from a skim and nobody reviews you, and a
  walker told "check whether X is still broken" tends to confirm it. Retract a wrong lead as soon as you
  know, mid-run if need be.
- Say whether you may patch code while they read. If so, they grade both the commit and the working tree.
- Include the severity line from `record.md`, word for word.

## Each walker

**1. Build the surface model.** List what this person sees: controls, inputs, the data behind them,
navigation. Follow the real import chain from each control to the code behind it (button, handler, API
call, prompt). Do not guess the file. Cite `file:line`.

**2. Settle reachability before judging.** Work out which surfaces this Character can open: project type,
plan, role, flags, navigation. A finding outside that set is tagged `unreachable` and its effect on the
job is left to L2, or the gating itself is the finding.

**3. Audit the grounding of every AI surface.** How many of the sources listed in the overlay reach the
prompt? Report it as a number, `grounding 2/6`, against the shared list. A source only this segment needs
is a named addition, never a different denominator. Good machinery fed thin context is the most common
defect in AI products, and it is fully visible in code.

**4. Audit the wiring.** For every value the server computes for a screen, search the UI directory for
its field name. **Zero hits is a finding**: it is computed on every request and nobody sees it. The same
search finds modules no view imports and flags nobody reads. This is "present, correct and unwired",
which is different from "missing", and refactors produce it. The screen just looks confident, so L2
rarely catches it. Report declarations against imports.

**5. Walk the journey in character.** Ask the rubric's questions at each step, then judge every scored
criterion.

- **Inside a shared switch, map or lookup, check every branch** against realistic data and say which are
  clean. Several walkers hitting one branch raises that finding's rank. It does not mean the others were
  read.
- **Execute, do not eyeball.** When a claim rests on a regex, a parser or a branch, run it on real inputs
  and cite the output.

**6. Record.** Findings with `l2_priority` where only the live product can answer. A row in
`coverage.json` for every criterion. The grounding score. The minutes saved if everything worked. And the
Character's first-person verdict on the designed experience.

When all are back, merge with `check-run.mjs --assemble` (see `record.md`).

Verdict: `L1-pass` (sound, no majors), `L1-conditional` (completes, with majors to carry forward, still
goes to L2), or `L1-fail` (a structural gap blocks the job).

## The limit of L1

It reads one surface at a time and assumes each can be opened. **Fix landed, fix reachable, and fix
unblocks the job are three verdicts.** L1 can speak only to the first.
