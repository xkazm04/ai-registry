# Execution shapes beyond "do it now" (Phase 8)

Read the one section that applies. Everything else in Phase 8 still holds.

## B-Design - the user wants options first

Triggers: "propose approaches", "what are the options", "design first", or a finding with no clear
place to land. Do not offer it for a finding that already has a file anchor.

1. Search the code again, beyond Phase 6, so each approach attaches to real files.
2. Present 2-3 approaches with benefits, risks and effort. Each names the files and the existing
   infrastructure it would extend. An approach that could apply to any codebase is not ready to show.
3. **Wait for the pick.** Do not write a design on speculation.
4. Write `DESIGN.md` beside where the code will land. For a change across several areas, use the
   repository's planning directory, or `$VAULT/Research/` when it has none.
5. **Then build it in this session.** The pick was the approval; the design is the contract for the
   work, not a second gate. Stopping at "design ready for review" splits the work across sessions.
6. When the code disproves part of the design, amend the document and continue. Pause only when the
   change is large enough that the user might have picked differently.
7. One commit per step of the design's rollout, each validated.

## B2 - a handoff plan

Only when one of Phase 8's four conditions rules out doing it now. Save it in the repository's
planning directory as `{YYYY-MM-DD}-{slug}.md`, or `$VAULT/Research/{YYYY-MM-DD}-{slug}-handoff.md`.

It must work for a session that has only this file: why it matters, goal, non-goals, dependency
order, a spec per task (anchor, change, signatures or schema, the check that proves it), the
repository rules that apply, a final acceptance list, and what to do when stuck. Record the path in
the research note as `handoff:` and in the final summary.

## C - scaffolding for something not available yet

For a finding that depends on a gated or preview product, an unpublished API, or credentials the
team cannot get, or when the user says "prepare for later". Same structure as B2, or built now, with
these limits:

- **No real integration.** No calls to the external host in code, tests, examples or comments. No
  endpoint URL before it is publicly documented.
- Stubs only: types, settings keys with no default, and dispatch points that return a
  not-implemented error. It compiles and does nothing at run time.
- Every stub carries `TODO({feature}-{reason})`, so one search finds them all when access arrives.
- Tests assert only the not-implemented path. No fixture may suggest the real API's shape.
- No new dependency that only the stub would use.
- End with a list of what to do when access is granted.

## A pure product question

When a finding has nothing code-shaped even to scaffold, write a short brief next to the handoffs.
This is a last resort; people prefer a concrete plan, even a stub, over an analysis.
