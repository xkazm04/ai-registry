# Several directions from one menu

Read when the pick is `all`, a list of numbers, or `--pick all|N,M`.

The picks run as **consecutive cycles in the same worktree**, in menu order. Each is a full risk gate,
build and report, with its own commits. No menu is shown between them.

- **Gate first, then run unattended.** Judge every pick's Phase 3 risk before the first one starts, and
  ask all tripped questions in one batch. After that nothing prompts until the set is done. Headless
  prints `blocked: risk gate - <reason>` for a tripped one and runs the rest.
- **Never the graduation slot.** `all` leaves it out. A list that names it records the graduation and
  runs the others.
- **One at a time, never in parallel**: the cycles share one index, and directions in one area share
  files. A cycle may go to a subagent to keep this context lean. Its brief carries the direction block,
  `## Repo law`, the gates, the commit format, the commits landed so far, and what earlier cycles changed
  in shared files. Check its report against `git log` and `git diff` before the next cycle starts.
- **A failure stops that cycle, not the set.** Return to its last good commit by path, report
  `blocked: <reason>`, and run the remaining picks that do not depend on it.
- **Review the set as one diff.** Per-cycle reviews miss what only the combination shows: two cycles
  writing the same state, a status one adds and another never clears, a flag set on one screen and read
  on another. After the last cycle, one independent review subagent reads
  `git diff <base_branch>...HEAD` for exactly that. Its fixes land as a final commit.
- Then run the `integration:` gate once over the whole set, and print one report: a line per cycle
  (title, commits, standard), followed by the `To verify:` lists.
- The next menu follows, or Phase 6 when `--cycles` is reached.
