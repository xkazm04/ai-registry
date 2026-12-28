# Explorer probe catalog

A probe is one command, or one short loop, aimed at a **join**: what one layer claims about
another. Each entry says what to **run**, what a **hit** looks like, and when to **throw it
out**. A hit is a candidate, never an item: Phase 5 still has to close its premise.

Placeholders: `<area>` is the context's file paths (list them, or one directory), `<family>` an
enumerable set of siblings (route handlers, commands, jobs, adapters), `<guard>` a name the repo
law or the best-guarded sibling uses to enforce a rule.

Three rules for every command:

- **Prove an empty result.** Run the same command over a wider path until it finds one place you
  know matches. If it cannot, the pattern or the path is wrong and the result is `not run`, not
  `clean`.
- **Put `:(glob)` in front of every `**` path.** A plain git pathspec `"<dir>/**/*.test.*"` skips
  files that sit directly in `<dir>` and reports nothing. `":(glob)<dir>/**/*.test.*"` finds them.
  Inside `:(glob)` a bracketed directory such as `[id]` is a character class and matches nothing:
  write `?id?`, or pass the plain directory and filter the output.
- **Adapt the pattern to the language.** The commands below are mostly written for TypeScript. In a
  Rust or Python area use the variant given, or write one.

Record per probe: hits, kept, thrown out. `probe: <id>` on an item (or `probe: sample` when plain
reading found it) is what later decides whether a probe stays: nothing kept across five runs is a
candidate for removal, and a repeated `sample` shape is a candidate for a new probe.

## Run order

1. **Always**: `known-gaps`, `gate-matrix`, `consumer-claim`, `comment-cites-gate`,
   `unapplied-idiom`. When `consumer-claim` is empty, `stated-rule` too.
2. **By lens** (the picked one):

   | Lens | Probes |
   | --- | --- |
   | sec | `unread-flag`, `gate-matrix` again along the trust boundary |
   | bug | `test-title-vs-assertion`, `derived-flag`, `hand-maintained-list` |
   | perf | `io-in-loop` |
   | ui, a11y, i18n | `literal-attribute`, `unvalidated-config-key` |
   | dx, quality | `hand-maintained-list`, `own-gates-vs-ci` |

3. **Before all of these, when `.ai/registry-map.json` names a subject for the area**:
   `technique-first`.
4. **More than 40 files**: `scout-ruled-out`.

About ten commands in all. Joins that come back clean mean: add a probe or widen the area within
the user's scope. They do not mean: start reading files end to end.

## The probes

### known-gaps - a doc that already diagnosed the defect

- **Run**, over the docs the area maps to:

  ```sh
  git grep -n -i -E "^#+ .*(known gap|limitation|not yet|todo)" -- "*.md"
  ```

- **Hit**: a listed gap that names the remaining edit. Someone already paid to verify it, so it
  usually outranks what grep finds.
- **Throw out**: the code no longer has the gap (then the stale line in the doc is the item), or
  the doc says it was accepted on purpose.
- An item that closes a gap deletes its line in the same commit.

### gate-matrix - a guard missing from one member of a family

- **Run**: take the guard names from the repo law and from the best-guarded sibling.

  ```sh
  git ls-files ":(glob)<family glob>" | while IFS= read -r f; do
    printf '%-60s' "$f"
    for g in <guard-1> <guard-2> <guard-3>; do
      if grep -q "$g" "$f"; then printf ' %s' "$g"; else printf ' -'; fi
    done
    echo
  done
  ```

- **Hit**: a row with `-` where its siblings carry the guard. The same shape works for any pair:
  read and write, POST and DELETE, the confirm screen and the receipt.
- **Throw out**: the guard is applied one layer up (middleware, wrapper, layout), under another
  name, or the member is public on purpose and a comment or test says so. Read the caller chain; do
  not infer it from the file name.

### consumer-claim - a comment that obliges code it cannot see

- **Run**:

  ```sh
  git grep -n -i -E "(caller|consumer|client|user)s? (must|should|is expected to|has to)|must also" -- <area>
  ```

- **Hit**: a sentence that puts a duty on another file. Open every consumer it names, including
  ones in another package, and find one that does not comply.
- **Throw out**: every consumer complies, the consumer is gone (then the comment is the item, at
  `low`), or "user" means the person at the screen.

**Variant `stated-rule`.** A hardened area states rules about itself ("never import X here",
"always go through Y"):

```sh
git grep -n -i -E "(//|#|\*) .*\b(never|must|always|do not|only)\b" -- <area> ":(exclude)*.test.*"
```

Keep only the lines that name something you can grep: an import, a function, a literal, a file.
Then grep the siblings the rule governs for the forbidden or missing shape. Most lines are
description ("this never reads as empty") and drop at once. Record as `probe: stated-rule`.

### comment-cites-gate - "this is covered by <check>"

- **Run**:

  ```sh
  git grep -n -i -E "((checked|enforced|guarded|covered|pinned|caught|policed) by|keeps .* honest).{0,60}(check|lint|test|gate|guard|hook)" -- <area>
  ```

  Do not add a bare `under`: "the module under test" then fills the result.
- **Hit**: open the gate. It does not exist, does not run, does not read this file, or checks
  something narrower than the comment says.
- **Throw out**: the gate's source shows it checks exactly the claimed property for this file.

### unapplied-idiom - the repo's own good idiom, and where it was not applied

- **Run**, in one shell call. `<trigger>` is the situation that needs the idiom, `<idiom>` the
  marker of code that has it:

  ```bash
  comm -23 <(git grep -l -E "<trigger>" -- <area> | sort) <(git grep -l -E "<idiom>" -- <area> | sort)
  ```

- **Hit**: a file in the difference that solved the problem again by hand, or skipped it. Also a
  documented capability with a passing test and no caller; date it with
  `git log -S"<capability>" --oneline -- <area>` ("added in <sha>, never wired").
- **Throw out**: the file reaches the idiom through a helper it imports, or the situation is
  different there. One outlier in twelve is a finding; six of twelve is an undecided convention,
  so take that to `/architect`.

### test-title-vs-assertion - a green test that documents the bug

- **Run**:

  ```sh
  git grep -n -E "(it|test)\(['\"\`][^'\"\`]*(not|never|reject|without|only|refuse|deny)" -- ":(glob)<area>/**/*.test.*" ":(glob)<area>/**/*.spec.*"
  # Rust, Python: git grep -n -E "(fn|def) [a-z0-9_]*(not|never|reject|without|only|refuse)[a-z0-9_]*\(" -- <area>
  ```

- **Hit**: the title states the right behavior and the assertion pins the opposite, often under a
  comment that explains it away. Read the assertion, not only the title.
- **Throw out**: the assertion matches the title. Most do, so read title and assertion together
  and move on quickly.

### unread-flag - a setting with a writer and no reader

- **Run**, once per boolean that a write API, form or config accepts:

  ```sh
  git grep -n -w "<flag>" -- . ":(exclude)*.test.*" ":(exclude)*.md"
  ```

- **Hit**: a setter, a column and a listing, and no branch on it in the path it promises to change.
  For a `sec` run this is the most severe shape there is.
- **Throw out**: it is read after a rename or a destructure (grep the mapped name and the SQL
  column), by another service, or it is display-only and says so.
- Widen a `sec` run along the trust boundary (the module that owns the policy), not to the
  neighbouring group in the map.

### derived-flag - a response field that can only have one value

- **Run**: list the booleans the area returns, then find where each is assigned.

  ```sh
  git grep -n -E "\b[A-Za-z_]+\??: *(bool|boolean)\b" -- <area> ":(exclude)*.test.*"
  ```

- **Hit**: the value is computed after a gate that already branched on the same data, so it is a
  constant.
- **Throw out**: the gate's definition, which may live in another module, lets both values
  through. Read the definition, not the comment at the site.

### unvalidated-config-key - a key the UI reads and no validator names

- **Run**, with the name the area gives its loosely typed settings object in place of `config`:

  ```sh
  git grep -h -o -E "config\??\.[A-Za-z_]+" -- <ui paths> | sort -u
  git grep -c -w "<key>" -- <validator paths>
  ```

- **Hit**: a key with zero mentions in the validating layer.
- **Throw out**: the object is typed end to end and the compiler rejects an unknown key, or the
  validator is generated from the type.

### literal-attribute - user-visible text outside the text lint

- **Run**:

  ```sh
  git grep -n -E "(aria-label|placeholder|title|alt)=\"[A-Za-z]" -- ":(glob)<area>/**/*.tsx" ":(glob)<area>/**/*.jsx"
  ```

- **Hit**: a hardcoded sentence in a localized repo.
- **Throw out**: the repo is not localized, the value is a brand name or a sample value, or `title`
  is a prop of a component that never shows it.

### hand-maintained-list - a list that says what the author believed

- **Run**: find the typed lists, then diff each against the family on disk.

  ```sh
  git grep -n -E "(const|let|static) [A-Z][A-Z0-9_]*(ROUTES|LIST|ALLOW|EXPECTED|KNOWN|EXEMPT|LOCALES|NAMES|FILES|KEYS)[A-Z0-9_]*" -- <area and its tests>
  ```

- **Hit**: a member on disk that the list omits. The rule is usually broken exactly there.
- **Throw out**: the omission is explained beside the list, or another test derives the list.

### io-in-loop - one call per row

- **Run**:

  ```sh
  git grep -n -A4 -E "(for \(|for .* in |\.forEach\(|\.map\(async)" -- <area> ":(exclude)*.test.*" | grep -E "await |\.await|\.prepare\(|query\(|fetch\("
  ```

- **Hit**: a query, request or subprocess per element, on a path whose collection grows with use.
- **Throw out**: the collection is bounded and small, the calls must be ordered (retries, cursor
  paging), or it is a one-off script. **Count before you claim**: a perf item needs the number of
  calls or a timing on a realistic input (Phase 5), taken before the edit.

### technique-first - the registry technique before the code

- **Run**: `.ai/registry-map.json` -> the area's subject -> the techniques whose `use_when` matches.
  Turn each rule into a question about this code ("what can this fold not undo?").
- **Hit**: a rule the code breaks, whatever its comment says.
- **Throw out**: the technique's own stated conditions do not hold here.

### scout-ruled-out - fan the reading out

- **Run**: one read-only scout per two or three large files. The prompt requires, for each
  candidate, a line naming what it checked to rule out the guard elsewhere (caller, wrapper,
  middleware).
- **Hit**: a candidate with that line. The lead then re-reads one place instead of scanning again.
- **Throw out**: any candidate without it. Send it back or drop it.

### own-gates-vs-ci - the repo's checkers that nothing runs

- **Run**: list every check script and diff against what CI and the hooks invoke, then run the
  unwired ones.

  ```sh
  node -p "Object.keys(require('./package.json').scripts||{}).filter(s=>/check|lint|test|gate|verify|audit/.test(s)).join('\n')" | tr -d '\r' | while IFS= read -r s; do
    n=$(git grep -F -e "$s" -- .github .husky package.json "*.yml" | grep -v -c -F "\"$s\":")
    [ "$n" = 0 ] && echo "unwired: $s"
  done
  ```

- **Hit**: an unwired check that is red today, or one a doc or comment relies on.
- **Throw out**: it is wired by another route (an agent hook, a test that spawns it, a scheduled
  job), or it is a manual or paid tool by design. An unwired green check is `low` at most.

## Not in the catalog

- **Files carrying finding-numbered comments from earlier passes** yielded nothing in two sweeps of
  one repo. It depends on a marker convention, so it belongs in that repo's overlay.

## Lens vocabulary

Explorer's lenses are its eight categories. `scripts/pick.mjs` counts a category as
already run in a context when either loop ran it there:

| Explorer lens | scan-sweep lens keys that count | lens-scan lens |
|---|---|---|
| `bug` | bounty-hunter, error-handler, parity-auditor, observability-auditor (legacy: bug-hunter, error-handling) | - |
| `sec` | security-auditor (legacy: security) | security |
| `quality` | architecture-analyst, tech-debt-tracker, documentation-auditor | development |
| `perf` | code-optimizer (legacy: performance) | performance |
| `ui` | ux-reviewer, visual-craft, state-coverage, mobile-specialist (legacy: ui-perfectionist, design-tokens, motion) | design |
| `a11y` | accessibility-checker | accessibility |
| `dx` | test-strategist, dependency-auditor, devops-optimizer | - |
| `i18n` | copy-auditor | - |

scan-sweep keys with no explorer analogue (feature-scout, monetization-advisor,
growth-hacker, risk-assessor, registry-conformance, the challenge lenses, ...) never mark
an explorer lens as run. Explorer reads scan-sweep's ledger and never writes it.
