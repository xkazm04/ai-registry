# The host's demo pass

Read this before the pass, and give it to a subagent as its brief when you delegate: the pass is long
(three entries once took 66 screenshots and 17 minutes) and its page dumps fill the host's context. It
runs after the first `collect` and before the owner opens anything. Its product is evidence, not repair.

For each entry, in turn:

1. **Follow DEMO.md "Run it" verbatim**, on the entry's port, in a fresh shell, against throwaway data.
   Set the environment the way the overlay's `## Setup` and `## Gates` or the repo's docs say, never by
   sourcing a script the seat wrote for something else. If a DEMO needs such a script, run it as written
   and record whether it works from a fresh shell.
2. **Walk "Show me" step by step** in the harness's browser tool or headless Playwright. Give each step
   PASS, PARTIAL or FAIL against what the DEMO says the owner will see, number for number.
3. Save each screenshot as `<arena>/visual/<entry>-<n>-<what>.png`.
4. **Stop the entry's server and kill it by port** before the next entry starts. Idle background shells
   are reaped under memory pressure, and the server a reaped shell started survives it: three of them
   once held about 4 GB while the owner judged.
5. **Leave the tree as the seat left it.** Dev servers rewrite tracked files (Next rewrites
   `tsconfig.json`). Run `git status` in the worktree and restore only what the pass changed.

Craft that keeps the pass fair:

- **Drive by role and name from a dump of the page's controls**, and fill the exact field the DEMO
  names. A host script that typed into the wrong box once failed an entry that worked. When your tool
  fails a step, say that it was your tool.
- **A result panel often sits in an inner scroll container** that a full-page screenshot misses. Scroll
  that element, or shoot it directly.
- **A failing gate gets a second look.** Re-run the failing test file alone, because load makes tests
  flake, and run it on the base commit. A test that fails on every branch and on the base was inherited.

**Name the mechanism behind each headline claim, checked in the code**: a model call, a rule table or a
fixture, with its `path:line`. An owner once chose an entry for "the LLM takes vague directions"; a
150-row keyword table did it and no LLM was wired. The pack had shown the behaviour and not the cause,
and the follow-up's architecture changed once a scout found out.

Report per entry: the steps with their verdicts, the mechanism lines, what did not run, and any server,
process or file the pass left behind (there should be none). Then re-run `collect --skip-gates` so the
screenshots reach `judging.html`.
