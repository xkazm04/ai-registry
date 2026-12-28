# Benchmarking providers

Read before `scripts/bench.mjs`: to decide which provider takes the heavy phase B on a large repo. An ordinary adoption
does not need it. `<skill>` is the skill's directory.

`bench.mjs` runs this same skill in parallel seats (Claude, Codex, Grok CLIs) on throwaway worktrees of one repo and scores what
each produced: validator pass, coverage, measured and judged facets, proposals, wall time and reported cost.

```
node <skill>/scripts/bench.mjs run   --target <repo> --seats <engine>:<model>@<effort>,... [--bp <bp>] [--out <dir>] [--ceiling-min 120]
node <skill>/scripts/bench.mjs run   --phase judgement --target <adopted repo> --seats <one or more> ...   # phase B only, from the repo's adopted state
node <skill>/scripts/bench.mjs score --out <dir>
node <skill>/scripts/bench.mjs promote --out <dir> --seat <seat-id> [--force]   # copy the winner into the repo, register it
node <skill>/scripts/bench.mjs clean --out <dir> [--keep <seat-id>]
```

- `--phase judgement` is the offload shape: the product tree stays, a provider judges. An interrupted seat resumes in its
  worktree and keeps the batches it finished.
- **Counts measure volume, only verification measures truth.** After `score`, verify a blind sample of claims against the code:
  12 proposals and 6 stages per seat.
- `promote` merges a seat's new store runs into the repo's store and validates. It never deletes the store directory, so it is
  safe while bp has the store open. `clean` refuses before a validated promotion;
  `--discard` overrides that, only when the person said to throw the seats away. Never chain it behind `promote` in one command:
  a promotion that failed halfway once left the deleted seat as the only copy of the run.
- A seat never registers its workspace.

**What the first bench measured** (pof, 147 contexts / ~3.8k files, 2026-10-12, all seats `@high`):

| Seat | Wall | Reported cost | Features | Proposals | Verified true (proposals / stages) | Actionable |
|---|---|---|---|---|---|---|
| codex `gpt-6.1-sol` | 27 min | subscription (8.0M in, 98% cached; 33k out) | 68 | 57 | 12/12 / 5/6 | 4/12 |
| claude `claude-sonnet-5-5` | 30 min | $29.62 | 101 | 234 | 9/12 / 5/6 | 2/12 |
| grok `grok-4.7` | 37 min | $4.60 | 88 | 44 | 8/12 (1 false) / 4/6 | 1/12 |

Guidance that follows: Codex is the default seat for a whole adoption (most precise, right feature
size, cheapest on a subscription). Grok is the metered fallback for phase B at scale (about a sixth
of Sonnet's cost, full lens coverage) when its proposals are verified before anyone acts on them.
Sonnet is the most exhaustive and the noisiest: use it when coverage rows matter more than a short
review queue. Re-bench before trusting this table on a different stack.
