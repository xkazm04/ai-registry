# `recertify`: did the fix reach the user?

Given an earlier run (default: the latest) or `--since <commit>`, re-check **only** the affected
`character x journey` pairs, live. The driver and preflight rules are in `level-l2.md`.

1. **Assert the server runs the commits under test.** Compare its start time with
   `git log -1 --format=%ci` and restart it if older. The usual setup, fixer and certifier in different
   sessions, leaves an old server running. It fails unevenly: one locale looks perfect and another shows
   raw keys that read as a shipped regression.
2. **Ask each open finding's own live question again**, with the earlier run's stored inputs replayed
   word for word, so that only the fix changed. Read the actual deliverable, not the code that renders it.
3. **Give each one verdict:**
   - `resolved-verified`: a live capture shows this Character can reach it and it unblocks the job. Add
     `recertify_evidence` and a `ceiling`.
   - `open`: say exactly what is still missing. **"The mechanism landed and the symptom did not change"
     is `open`.** Count the rows that *render* the new state; a new field on the wire proves nothing.
   - `regressed`: it passed before and fails now.
4. Measure the time saved and the grounding score again, and show the change.
5. **Write back into the original run**: its `findings.json`, each row stamped with the commit range, its
   `coverage.json`, and `recertify.md` beside them. There is one findings table per run, never a second.
6. New findings go in that table and under `## New findings for the next drain` in `recertify.md`. The
   original drain has already happened, so without that heading nobody triages them.
7. Run `node <skill>/scripts/check-run.mjs uat/runs/<id>` (`<skill>` is this skill's directory). Then report resolved, still open, regressed, not evaluated, and
   the change in the numbers.
