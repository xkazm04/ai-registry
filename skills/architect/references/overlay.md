# The project overlay: keys, sections, defaults (architect reference)

Read this when the repo has no `.claude/architect/config.md`, when a key this run needs is missing
from it, or when you are asked to write one. Never paste one repo's overlay into the skill.

Overlay shape: YAML frontmatter for scalars, markdown `##` sections for lists and prose. Keys (default in brackets):

```yaml
---
product: "<product name>"             # scan-note header  [the repo directory name]
stack: "<one-line stack description>" # sub-agent briefs  [detected from package.json / Cargo.toml / manifest, else "unknown"]
vault: ["<abs obsidian root>", ...]   # candidate roots, first existing wins  [<repo>/.architect]
vault_subdir: Architect               # namespace inside the vault; "" = the root itself  [Architect]
context_map: context-map.json         # machine-readable file->context authority  [context-map.json if present, else none]
coverage_context_source: ""           # which name set the memory outbox anchors to  [the context map's names]
base_branch: master                   # rollouts fork from / land on it  [detected from origin/HEAD, else current]
worktree_root: .claude/worktrees      # where Phase 7a puts its worktree  [.claude/worktrees]
active_runs_ledger: ""                # path of a live-sessions ledger if the repo keeps one  [none; git status only]
knowledge_registry: ../ai-registry    # local checkout of the org's knowledge registry  [read .ai/manifest.yaml `registry.local`; else none]
knowledge_domains: [software-engineering]  # which domains govern this repo  [.ai/manifest.yaml `knowledge.domains`]
---
```

| Section | What it carries | Default when absent |
|---|---|---|
| `## Context sources` | the documents Phase 1 reads, in order, each with one line on what it is for (architecture digest, area taxonomy, project rules, design system) | `context-map.json` if present, else `CLAUDE.md` (then `AGENTS.md`); missing sources are **noted, never fatal** |
| `## Area menu` | the numbered options for Q2b and what each maps to | derived from the context map's groups (or the repo's top-level source directories), capped at 8 |
| `## Theme menu` | extra themes beyond the built-in nine | the built-in nine only |
| `## Gates` | `baseline:` (commands Phase 7c snapshots), `step:` (per-commit), `final:` (Phase 7e), `slow:` (run in background) | detect from `package.json` scripts (`check`/`typecheck`, `lint`, `test`) and the toolchain (`cargo check` when `Cargo.toml` exists, `npx tsc --noEmit` when a tsconfig does); say what was detected |
| `## Repo law` | the convention digest pasted verbatim into briefs and enforced in 7g: i18n contract, design tokens, shared-component catalog, error handling, IPC discipline, out-of-scope walls | "read the repo's CLAUDE.md/AGENTS.md first; reuse before building" |
| `## Docs vehicles` | which files a Phase 7B codification may append to, and what belongs in each | the repo's rules file (`CLAUDE.md`/`AGENTS.md`); a second architecture digest if `## Context sources` names one |
| `## Knowledge registry` | where the governing standards live, and which subjects map to which themes/areas. **This is the authority a finding is measured against** — a repo-local convention is evidence, the registry subject is the standard | resolve `knowledge_registry` and ask its front door (Phase 1b step 0). A theme-to-subject row here is a hint to check, not an authority: subjects are added after it was written. No registry: the scan judges against repo-local convention only, and says so |
| `## Lint vehicle` | how the repo writes a custom lint rule (config file, rule directory, naming, registration, default severity) | read the repo's linter config and follow whatever custom-rule shape is already there; if none exists, propose `docs` instead |
| `## Test guard vehicle` | the test runner and where a structural test lives | the runner in `package.json` scripts (or the toolchain's default), test beside the code it guards |
| `## Smoke` | how to run the app and exercise a surface for Phase 7h | say plainly that the change was NOT visually verified |
| `## Baseline exclusions` | known-noisy migrations that must never become findings | none |

With no `## Context sources`, resolve in this order and use what exists: `context-map.json` (the
authority for area scope and file lists, and the tiebreak when a prose document disagrees with it),
then `CLAUDE.md`, `AGENTS.md`, `.claude/CLAUDE.md`, then any architecture digest or design-system
document you find.
