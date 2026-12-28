# The contest vault

An Obsidian-openable folder. `contest.mjs verdict` writes the notes and the ledger, `collect` and
`router` the router page, `wrap` a section of the note; nothing else writes here. `init` resolves the
root from `--vault`, else the overlay (`vault:` candidates, first existing wins), else
`<repo>/.contest`, and uses `<root>/<vault_subdir>/` (default `Contest`). It prints the result and
says when a listed vault does not exist or holds no ledger.

```
<root>/Contest/
  Contests.md              # index table, newest first, one row per contest
  Patterns.md              # the ledger: one `## <slug>` per design philosophy, with wins/seen counts
  contests/<id>.md         # one note per contest
```

## contests/<id>.md

Frontmatter (`contest`, `title`, `date`, `project`, `participants`, `judges`, `winner`,
`winner_seat`, `runner_up`, `shortlist`, `patterns`, `tags: [contest]`) so Dataview can table contests by
seat or pattern. Body: the idea, the scoreboard (mean, spread, the rubric dimensions, per-judge totals,
seats unblinded), the seats' reported cost and wall time, the host's decision note, the patterns
and anti-patterns the panel named, each pattern linked to its ledger section.

## Patterns.md

```
## <slug>

<statement - one transferable design philosophy>

wins: <n>
seen: <n>

- <contest-id>: <evidence> (winner)
- <contest-id>: <evidence>
```

`wins` counts contests where the winning variant carried the pattern; `seen` counts contests
where any judge or the owner named it. The fourth field of `--pattern` says what the evidence is from:
a variant key wins only if that variant won or was combined, `seen` never wins (use it for an idea
from a losing variant, and for the winner's own defect), `win` always does, and leaving it out credits
the winner. `contest.mjs init` reads this ledger and quotes the top entries in
every participant's brief under "What has won before" - as ideas already solved, which a variant
may stand on but may not resubmit as its own bet. That loop is the point of the vault: each
contest's winners move the search to the next idea instead of anchoring it on the last one.

A shortlist verdict (`verdict --shortlist`) writes the same note with no winner, the owner's review
in place of the decision, and sightings only in the ledger. A refinement or fuse round is a contest of
its own (`<id>-r<round>`) and gets its own note when it is decided; link the two by hand.

## Hygiene

- The vault is not version-controlled and no app snapshots agent writes. Update notes; never
  duplicate a slug. `verdict` refuses to overwrite a contest note unless `--force`, which also
  takes this contest's old evidence out of `Patterns.md` and keeps the earlier decision under
  `## Earlier record`.
- Entry artefacts stay in the arena (`<arena>/<id>/entries/`), not in the vault; the note links
  the winner's path. Promote a winner into a product by copying it out of the arena in a
  separate, reviewed change.
- After the decision, `contest.mjs wrap` archives every variant as its notes and screenshots under
  `<arena>/<id>/archive/`, keeps the winner's source, and adds a `## Wrapped` section to the
  contest note with the archive link and the bytes reclaimed. The archive stays in the arena:
  screenshots would make the vault heavy, and the note is what Obsidian needs.
