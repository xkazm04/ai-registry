# Explorer overlay: keys, defaults, menus

Read when `.claude/explorer/config.md` is absent or omits a key the run needs, when writing one, or
when the user wants to choose the area or lens from a list.

```yaml
---
product: "<product name>"             # sweep-note header  [the repo directory name]
stack: "<one-line stack description>" # what the scan expects to read  [detected from the manifest, else "unknown"]
vault: ["<abs obsidian root>", ...]   # candidate roots, first existing wins  [<repo>/.explorer]
vault_subdir: Explorer                # namespace inside the vault; "" = the root itself  [Explorer]
context_map: context-map.json         # the area taxonomy's machine-readable source  [context-map.json if present, else none]
coverage_context_source: ""           # which name set the memory outbox anchors to  [the context map's names]
active_runs_ledger: ""                # path of a live-sessions ledger if the repo keeps one  [none; git status only]
---
```

| Section | What it carries | Default when absent |
|---|---|---|
| `## Context sources` | documents Phase 1 reads, in order, one line each | `context-map.json`, else `CLAUDE.md` / `AGENTS.md`, else a provisional taxonomy from top-level source directories, said as such |
| `## Area menu` | numbered options for the area and what each maps to | derived from the map's groups (or top-level source dirs), capped at 8 |
| `## Category menu` | extra lenses beyond the built-in eight | the built-in eight only |
| `## Gates` | validation per kind of touched file | detected from `package.json` scripts and the toolchain (`cargo check`, `npx tsc --noEmit`); say what was detected |
| `## Repo law` | i18n contract, design tokens, shared components, error handling, boundary wrappers, commit convention | read the repo's `CLAUDE.md` / `AGENTS.md` first; reuse before building |
| `## Baseline exclusions` | known-noisy migrations that never become items | a lint rule with thousands of warnings is a baseline; say so |
| `## Smoke` | how to run the app and exercise a surface | state plainly that the change was NOT visually verified |

## Menu, only when the user asks to choose

```
Area? (Enter = pick for me)
  1. other -> type a hint (path fragment, keyword, or context id)
  2-9. {the overlay's Area menu, or up to 8 derived areas, saying from what}
  10. pick for me   <- default

Lens? (Enter = the first lens still open for that area)
  1. other -> describe (free-form intent)
  2. first open lens   <- default
  3. quality   4. dx   5. ui   6. perf   7. bug   8. i18n   9. a11y   10. sec
```
