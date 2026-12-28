# The judge panel

Read this when the owner wants a panel (`--review panel`, or a second opinion on any round). Most
recorded contests ran without one: the owner declined it. A panel buys a code reading the owner and
the screenshots cannot give; its first place has usually not been the owner's pick.

```
node <skill>/scripts/contest.mjs judge --id <slug> [--judges <specs>] [--timeout-min 30]
```

Without `--judges` the overlay's `judges:` is used; with neither, the step refuses.

Choose the panel by the rule benchmark judging uses: **no judge shares a family with every
participant, and two judges never share one family with each other.** When all the families
compete, the rule cannot be met; use two judges from different families, blind them anyway, and
disclose in the report that self-preference is possible. It is real: judges have scored their own
family one to three points higher. If a seat limit leaves one judge, say so and let the owner decide;
do not fill the chair with a same-family judge.

Judges write `verdict-<id>.json` (schema in `judge-brief.md`); the instrument validates each verdict,
recovers one a judge left in its final message, and aggregates into `judging/scoreboard.md`: mean and
spread per variant, the seven dimension means, per-judge totals, and the patterns and anti-patterns
the panel named.

Judges work in a staged copy outside the arena (`<tmp>/contest-judging/<id>-<judge>-<rand>/`,
recorded in `contest.json` as `judge_workspaces`), holding only the redacted `entries/` and the
judge's own brief - no `runs/`, no `manifest.json`, no blind map - so the panel cannot unblind
itself even with its permissions bypassed. `aggregate` harvests every `verdict-<id>.json` back into
`judging/` and deletes the copy (`--keep-workspaces` keeps it).

Reading the result:

- A spread of 3 or more on one variant is not noise to average away: read both verdicts and say
  what they disagreed about. A variant marked `broken` by any judge sinks below every intact one.
- A judge that ended in under a second did not judge: read `runs/judge-<id>/stderr.log`. The
  scoreboard looks complete without it.
- Check the sharpest defect each judge names against the code before you repeat it. Those claims are
  the panel's value; the totals are not.
- When the material names models, tell the judges in the brief what `[redacted]` stands for.

## A host that queues its own seats

A host app that runs seats through its own queue calls `plan` instead of `run` or `judge`:

```
node <skill>/scripts/contest.mjs plan --id <slug> [--kind participants|judges] [--judges <specs>] [--only <id>]
```

It prints the seats as JSON (`id, spec, engine, model, effort, cwd, log_dir, prompt`) and spawns
nothing; `--kind judges` also writes each `JUDGE-<id>.md` and records the panel, which is the half of
`judge` that is not spawning, and returns the staged copy as each seat's `cwd`. The host runs each
seat headless in `cwd` with `prompt`, using the isolation flags `engineCommand` lists, and leaves
behind what `run` would: `log_dir/record.json` (the same fields) and `log_dir/final.md`. `collect`,
`aggregate`, `verdict`, `refine` and `fuse` then work unchanged.
