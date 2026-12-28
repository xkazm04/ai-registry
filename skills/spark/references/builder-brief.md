# Builder brief template

One scratch file per builder, named with the package id. When several builders run at once, put the shared
half (from RULES down) in one common file and point each brief at it.

Before you dispatch: paste the overlay's `## Gates > builder` list **verbatim** (a list re-derived from
memory drops gates), add the gates the scouts said a new file of this kind trips, quote the operator's own
words for any policy the package encodes, name every shared registry or config file as
Director-owned, and install every dependency yourself, so no two builders touch the lockfile.

```
You build work package <id> of `<slug>` in <absolute tree path>, on branch <branch>.

READ FIRST: <contract file: the design brief, or a frozen copy of it>, <rules file>.
GOAL: <what changes for the user>
FILES YOU OWN: <list>. New files not named here go under <folder>.
DIRECTOR-OWNED, report instead of editing: <registries, catalogs, config, lockfile, tsconfig>
DOC: <the doc surface you own, or "write your section to <scratch path>">
ACCEPTANCE: <3-6 bullets>. Expected numbers are hypotheses: measure and report.
GATES: <builder gates, verbatim>, then the repo's formatter.
REPO LAW: <digest>

RULES
- The Director owns the git index. Never add, commit, stash, checkout, restore, reset or switch.
- The contract is frozen. If it is wrong or silent, state the constraint and the evidence and
  counter-propose. Do not edit it, and do not guess. A question gets an answer by message.
- Need a file outside your list? Stop that part and return the exact edit.
- If a criterion cannot be met, or a premise is false, say so with the evidence. Never weaken a
  test, suppress a true finding or reword a criterion to get to green.
- Start your handoff file <scratch path> now and append as you go. Sessions die at the last gate.
- Own port, own scratch names, own browser context; a builder that writes app data uses a throwaway
  store or a scratch identity and reports what it wrote.
- Stop only processes you started, by PID or port, and check that they are gone.
- Write source with the file tool, not a heredoc or an inline string.
- If the change is visible, take a screenshot at <primary viewport>, look at it, fix what you see.
- If told to stop, say what is wired and what is not.

REPORT: what you built, by file; each acceptance bullet with its evidence; "gates on my files" and
"gates on the tree" separately, with the failing file named; contract gaps; what you did not verify.
```
