# Gates mode (architect reference)

Read this when Q1 picked `gates`, when the enforcement-coverage angle replaces angle 5 (Phase 3a: the
angle covers G1-G2, the main session runs G3), or when a new lint rule or test guard has to be proven
to fire (Phase 7B.b, 7B.d).

## Gates mode: prove the theme's gates fire

Replaces Phase 3a-3b when Q1 picked `gates`; Phase 3c onward runs as usual. It exists because in a repo whose laws are already gates, the yield moves from the code to the enforcement layer: a lint selector silently overridden by a later config block, or a rule enforced by a hand-listed array covering 8 of ~200 sites, produces no violations, no symptom and no drift — the only observable is the gate itself. Scope: one theme; budget about 30-40 minutes.

### G1. Inventory

Every gate that touches the theme, by kind: **lint rule** (custom rules and config selectors), **hook** (git hooks, pre-commit / pre-push), **CI check** (workflow steps, required jobs), **type rule** (compiler strictness flags, type-level brands), **test guard** (structural / invariant tests), **ratchet** (allowlists, baselines, count caps). Sources: the overlay's `## Gates`, `## Lint vehicle` and `## Test guard vehicle`, the rules file, linter and compiler config, hook directories, CI workflows, `package.json` scripts. Read the **resolved** configuration wherever the tool can print it (a linter's print-config for a file in scope, the compiler's show-config): a source file can declare a selector that a later block overrides, and only the resolved config shows it. A gate kind that does not touch the theme is listed as `n/a` in one line, never omitted.

### G2. What it checks vs what the standard wants

One row per gate: what it OBSERVES (its predicate and its scope — globs, listed sites) versus what the governing standard (Phase 1b step 0; else the repo law) wants observed. Two shapes recur: the gate watches a **proxy** rather than the target, and the gate's **scope is a hand-kept list**. For a scoped gate count M, the sites the standard covers, with an independent walker — never the gate's own list — and N, the sites the gate covers.

### G3. Prove it fires — by probe, never by reading

For each gate, plant the exact violation it exists to catch on a scratch copy, and run the gate. A gate that watches other gates (a config-resolution guard, a meta-test) is probed with each theme rule shadowed in turn, not only its own family:

- **Never in the user's tree.** Prefer a tool's stdin mode with a virtual path when it has one (a linter's `--stdin --stdin-filename <a path in scope>` writes nothing; check its output, since a virtual path the linter ignores exits 0 with a warning and reads as silent). Otherwise a temp detached worktree: `git worktree add --detach <scratch>/gate-probe HEAD`, dependencies shared as in the execute reference 7a. Clean it up the same run: remove a `node_modules` junction with `rmdir` first (a recursive delete follows it into the main checkout), then `git worktree remove --force <scratch>/gate-probe` and `git worktree prune`.
- **Pair every probe with a control.** The planted violation must fail the gate and an otherwise identical clean file must pass. Without the control, "fires" cannot be told from "always red".
- **Read the exit status from the gate itself**, never through a pipe, and read its output: a failure raised by some other rule is not this gate firing.
- **Record the probe command** in the scan note, so the next run and the fix's own test can re-run it.

Each gate ends **fires** (violation caught, control clean), **silent** (violation passes), **unprobed (<why>)** (no safe probe, e.g. a hook that runs only on push; never counts as fires), or **partial** (fires on the probe but covers N of M sites, or catches some anti-shapes the standard names and not others). A silent or partial gate is an `enforcement-gap` finding, and its fix is not done until the probe is kept as a test (a canary violation, or an assertion on the resolved config) so the gate cannot go silent again. A gate that fires plus a measured zero of its violations is a proven negative (Phase 3d).

### G4. Hand over

With no gate touching the theme, say so and offer `scan` instead — an empty enforcement layer is a `convention-gap` finding only where the standard names a gate. Otherwise synthesize as Phase 3c (G2's proxies and partial scopes are findings in their own right) and continue at Phase 3d.
