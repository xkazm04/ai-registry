# Verified mode

Read when `--verify` is given, when the user answers yes to it, or types `verify on` in the free-text
option. `verify off` ends it.

**Start.** One instance for the session, booted from the worktree with the command in the overlay's
`## Verified mode`. Probe `verify_url` before the first check and confirm it serves this worktree. A port
held by another instance does not have this code: offer another port, checklist only, or read-only use
of that instance. Headless takes checklist only. If the boot fails, say so once and use checklists.

**After each cycle's commits:**

1. Make sure the instance has the change. Compiled layers need a rebuild, hot-reloaded ones do not.
2. Drive the exact scenario the direction claims, with the overlay's driver and never a path it marks as
   lossy. Assert on the real DOM: the control renders, the flow advances, and the empty and error states
   appear when forced.
3. If what you see contradicts the claim, the cycle is **not done**: fix it, add a commit, check again.
   Red is never reported as green.
4. Record `Done when: <scenario> -> <observed>`.

If the instance is gone for one cycle, that cycle ends with a `To verify:` checklist, and says why.
