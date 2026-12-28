# Explorer hunting lists, by lens

Loaded in Phase 4b, after the probes. Read the picked lens only. The usual suspects of each lens
(races, missing loading states, N+1 calls, unlabelled inputs) are assumed; these are the ones that
get missed, or that get reported and should not be.

**Hard exclusion: lint-baseline migrations.** Anything the overlay's `## Baseline exclusions` lists
is fixed as you touch it and is never an item. With no overlay, a lint rule reporting warnings in
the thousands is a declared migration. Never raise "migrate the raw utility classes in X" or
"extract N hardcoded strings from Y". An item is a wrong mechanism or a broken behavior.

- **quality** - a capability the code documents and does not use (a parameter with a test and no
  caller, a default that equals the absent value, a label map with one column). The same block three
  or more times. Commented-out code older than the branch.
- **dx** - call sites that bypass the repo's own typed wrapper or error helper. Errors thrown without
  the value that would explain them. Setup boilerplate repeated across three or more tests.
- **ui** - a hand-rolled twin of a shared primitive (check the component catalogue before calling one
  missing). An empty or error state that reads as success. Visual bugs only when reproduced, or when
  the code leaves no other reading.
- **perf** - work that repeats per row, per render or per request, with the count. Subscriptions and
  timers never released. No memoization advice without a measured re-render.
- **bug** - a fallback that renders absence as a value (0, "none", an empty list for a failed read). An
  error swallowed by a catch that only logs. Read-then-write without a transaction. Values from
  outside the process joined with a printable delimiter.
- **i18n** - status tokens shown raw where the repo names a label helper. Error text that skips the
  translated path. A constant holding a label where the convention is a key. NOT bulk extraction.
- **a11y** - clickable elements with no role or key handler. A modal without focus trap, escape and
  return of focus. An idiom such as `aria-pressed` applied in most places and missed in a few.
- **sec** - a visibility or ownership rule applied to reads and not to writes: that is a display rule,
  not an access rule. A route, command or webhook reachable without authentication. Credentials in
  logs or error text. Every `sec` item is `critical`.
