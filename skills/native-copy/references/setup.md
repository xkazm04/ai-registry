# Setup: `init` and `wire`

One-time work. `init` declares the product's English and records existing debt; `wire` puts
the checker where every write passes. The contract schema is in [contract.md](contract.md).

## `init` - declare before auditing

1. Read the overlay (SKILL.md, "Project overlay"). Find the English sources: catalogs,
   dictionary modules, landing components, MDX. Ask the user only about scope that code
   cannot tell you.
2. Run `copy-check.mjs --init --source <glob>=<kind> ...` (repeat `--source`). It counts US vs
   UK spellings, em and en dashes, curly vs straight quotes, ellipsis forms and the Title Case
   share of heading-class strings. Count, never sample: a catalog that looks US from three
   files can be genuinely mixed.
3. Look for a choice the owner already made (SKILL.md, "No contract"); it outranks the counts. Then put
   both in front of the user and let them declare. Where authorities disagree
   (variant, dash system, case, quotes, serial comma, contractions) there is no better choice,
   only a held one - pick by audience and write the reason down.
4. Write `docs/i18n/copy-contract.json` (`--init --write`, then edit the declared values; fix
   `case.headingKeys`/`buttonKeys` to this repo's key names; seed `terms.accept` with product
   and third-party names).
5. Write a short `docs/i18n/style-en.md`: the declared mechanics table, each house ruling with
   its reason (a dash ban, a title-case element class), register per surface, money pages. It
   **cites** registry EN IDs and never restates their text - the subject is the rule, the
   style guide is the delta.
6. Run a full check and read a sample of every rule that fired before trusting it. On a
   catalog the rules have not met, expect wrong hits: a proper name in the other variant, a
   noun plural that looks like a verb, a term of art on a vocabulary list. Accepted names go
   to `terms.accept`; a rule that is wrong here goes `off` with the reason in the style guide.
   A first run with zero findings needs a second instrument: count one banned form in the raw
   file and compare.
7. `--baseline write`, so existing debt is recorded and new debt blocks.

## `wire` - enforcement at the seams every write passes

1. Add to `package.json` scripts:
   `"copy:check": "node .claude/skills/native-copy/scripts/copy-check.mjs"`
   (adjust the path to where the skill is installed in this repo). The default is the whole
   catalog against the baseline: it sees strings that reached the catalog by any path, and it
   runs in seconds on catalogs of thousands of strings. Use `--changed` only where a full run
   is measurably too slow for a push.
2. Add it to the project's **existing** pre-push hook system - `lefthook.yml`, `.husky/`, or
   `.githooks/` with `core.hooksPath`. Never add a second hook system beside the first. If the
   repo has none and the owner has asked for the gate, create `.githooks/pre-push` and set
   `core.hooksPath` (local config - note it in `style-en.md`); otherwise propose one.
3. The hook step must **skip loudly** when the checker is absent - a fresh clone or a CI
   checkout has no link to the registry. A silent skip that reads as a pass is the failure
   this gate exists to prevent.

   ```sh
   checker=.claude/skills/native-copy/scripts/copy-check.mjs
   if [ -f "$checker" ]; then
     node "$checker" --errors-only || { echo "copy gate: push blocked, see docs/i18n/style-en.md" >&2; exit 1; }
   else
     echo "copy gate SKIPPED: native-copy is not installed" >&2
   fi
   ```

4. Do **not** add it to an aggregate `verify`/`check:ci` script that mirrors CI's blocking set:
   the checker is not present in CI, and that aggregate must equal what CI runs. Wire CI only
   from a vendored or release installation of this skill; otherwise the pre-push hook is the
   seam, and the report says so.
5. Run a full check and `--baseline write`; commit `docs/i18n/copy-contract.json`,
   `docs/i18n/style-en.md` and `.ai/copy-baseline.json` together. Prove the gate once: plant a
   new error-level string, confirm exit 1 naming it, revert, confirm exit 0.
6. Record the escape hatch in `style-en.md`: a deliberate exception is made visible, never
   bypassed - an intentional string goes into the baseline in its own commit whose message
   says why; a rule wrong for this catalog is turned `off` in the contract with the reason in
   the style guide. An agent never uses `--no-verify` to pass this gate.
