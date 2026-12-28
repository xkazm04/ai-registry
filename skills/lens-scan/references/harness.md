# Harness - screenshots, `minTextPx`, `consoleErrors`

Read before a measure that uses the harness (the design lens, `--lens all`), before a design item's before/after shots, and
when writing the overlay's `## Harness`. The overlay is the whole mapping: a feature absent from it is not measured by the
harness, and no module or route is guessed from a file name.

## The overlay form

```
## Harness
command: npm run dev -- --port 4173      # starts the front end
url: http://localhost:4173
ready: /                                 # polled until HTTP 200, 120 s cap
sizes: 1280x800
themes: light, dark                      # a label may carry the app's value: dark=dark-midnight
theme: media                             # or: query ?theme= | class dark | storage <localStorage key> [<template with {theme}>]
storage: cookie-consent essential        # optional, repeatable: a localStorage seed (a consent already given)
dismiss: "Accept"                        # optional: visible buttons clicked away before each shot
full_page: true                          # optional: the whole page, scrolled through once so in-view sections render
ready_timeout: 300                       # optional: a longer cap than 120 s for a slow cold start
click_timeout: 30                        # optional: seconds a step's click waits (default 10)
nav_timeout: 60                          # optional: seconds a navigation or screenshot may take (default 30)
linked_command: npx next dev --webpack --port 4173   # optional: serves a root whose node_modules is a link
features:
  <slug>: route /path                    # or: steps click "Text" > click "Other" (Playwright text selectors)
  <slug>: route /missing expect 404      # a page whose designed state is an error status
  <slug>: steps goto /path > click "Tab" # steps start at the url's root unless the first one is goto
  <slug>: unscreenable "native window only"
```

## Running it

`python -I <skill>/scripts/harness.py --root . --run <run> [--features a,b] [--port <n>] [--dry]` (Python Playwright; its
docstring is the reference). When `-I` cannot import Playwright, it sits in the user site-packages, which `-I` hides: use
`python -E -P`. It captures `shots/<run>/<feature>-<theme>-<size>.png` and prints one JSON object. Record all of it:

- `shots`: one `store.mjs shot --run <run> --feature <f> --path <p> --size <s> --theme <t> --module harness.py
  --report-file <r>` each;
- `measurements` (`minTextPx`, `consoleErrors`, each with its `commit_sha`): `measure --json <file>`;
- `unscreenable`: `activity --kind note --text "unscreenable: <why>"` and no shot, never a stand-in;
- `served_by: "linked_command"`: name it in the run's note, since a different dev server rendered the shots. A pack worktree
  links `node_modules`, which some bundlers refuse to follow out of the root; `linked_command:` is what serves it.

It always kills the command's process tree. It refuses (exit 1) when the url already answers before its command starts:
another session's server holds the port, and every shot would show that checkout. Serve elsewhere with `--port <free port>`.

It has no accessibility engine, so `axeViolations` stays unmeasured unless the overlay names a command that counts them.

## Check one shot per theme before trusting a run

- A persisted store usually reads JSON, not the bare theme name (`theme: storage app-theme
  {"state":{"themeId":"{theme}"},"version":0}`). With a wrong seed the app silently picks another theme.
- A consent banner left open covers the bottom of every shot, before and after alike. Seeding the consent with `storage:`
  is more reliable than clicking it away.
- A viewport shot cannot show a change below the fold, so an identical pair proves nothing. A section that hides again when
  scrolled out of view stays blank even in a full-page shot: use a route or steps that land on it.
- A dev server that compiles each route on first visit may need `click_timeout:` above the 10 s default.
