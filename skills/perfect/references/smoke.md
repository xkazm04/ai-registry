# `/perfect smoke` - drive the shipped surfaces live

Everything repo-specific comes from the overlay's `## Smoke`.

1. **List what cannot be driven before you start.** The seed sets the reach: a surface whose state the
   seed never creates is reported as "not drivable" and filed as a seed gap, not as a failure.
2. **Prove the server runs the new code.** Probe for the app's title and the new-code marker. The usual
   port may belong to another tool or an old build.
3. **Use the product for its purpose**, not only the routes that changed. Every question you had to
   answer by hand while using it is a finding.
4. Navigation is read-mostly. Open a fresh tab or browser context for each route hop: fast navigation
   during hydration can wedge a tab, and a wedged tab has produced a false top-severity defect. Cover
   both themes and one non-default locale where the repo ships them.
5. Diagnose with read-only queries on the live database (`sqlite3 "file:<path>?mode=ro"`) before digging
   in the DOM.
6. No browser extension: use the repo's own headless browser package if it has one. No browser at all: a
   `curl` of each touched route for the new surface's marker covers only the server-rendered half, and
   none of it when the surface is a client chunk. The interactive half stays owed in the `Perfect.md`
   cursor until a browser session clears it.

Record verified, not driven, and fixed in `sessions/<date>-smoke`. Small fixes commit inline, gates
first. A state-dependent surface that keeps rolling over goes to a fresh-database session.
