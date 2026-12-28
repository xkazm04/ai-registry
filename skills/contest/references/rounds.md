# Another round: reveal, refine, fuse

Read this when the owner answers with something other than one winner, or asks for a second look.
Which round fits:

| The owner's answer | Round |
|---|---|
| nothing yet; you want each seat to argue one choice | `reveal`, before the verdict |
| a shortlist, each to be improved on its own terms | `refine`: one seat per variant, the seat that built it |
| one baseline plus named parts of others ("B/1 with A/3's theater") | `fuse --baseline B/1 --donors A/3` |
| several seats, or several versions, on one chosen design | `fuse --baseline B/1 --participants <specs> --variants n` |
| notes on one chosen winner, element by element | no contest: change it in the product |
| none of these, or "stop there" | `verdict --close "<their words>"` |

Every round is a child contest (`<id>-reveal`, `<id>-r<n>`): `run`, `collect`, the visual pass,
`verdict` and `wrap` work on the child id unchanged, and letters are drawn again, so **A/2 in round
one is not A/2 in round two**, except in a reveal. Collect writes the round's own blinded
`router.html`. Use the panel on a round only if the owner wants a second opinion: a round is decided
by the person who wrote the review.

## Reveal: each seat keeps one variant, knowing the field

```
node <skill>/scripts/contest.mjs reveal  --id <slug> [--timeout-min 60]
node <skill>/scripts/contest.mjs run     --id <slug>-reveal
node <skill>/scripts/contest.mjs collect --id <slug>-reveal
```

One seat per participant that delivered (same engine, model and effort). Each workspace holds `own/`
(that seat's variants, unredacted), `others/<letter>/` (every other seat's variants, blinded) and
`data/`, under `reveal-brief.md`: keep one of your own, master it, deliver it as `variant-<n>/` under
its original number, and add a section `id="reveal"` titled **Why this design** with a comparison
matrix, where another variant is better, what was taken from the field (credited by label), and why
the other own variants were cut.

The reveal keeps the parent's letters, so B/2 is B/2 in both rounds. After its collect, the router
marks each seat's cut variants **eliminated** - struck through, still clickable until the verdict -
and links the mastered version beside the kept one. A seat whose reveal delivered nothing keeps all
its variants open. The owner's verdict can name a mastered variant or a first-round one.

Do not share the panel's scores with reveal seats: the round measures each seat's own judgement of
the field, and a scoreboard in the workspace would turn it into chasing the judges.

## From a shortlist to a round

The owner opens the variants themselves and may answer with a sorting: failures,
readable-but-impractical, and a shortlist with a sentence or two on each. That answer is worth more
than the scoreboard; act on it in this order.

1. **Delete what the owner called a failure**, after listing it, and re-run `collect` so the
   manifest and gallery match the disk. Keep the run records; they are the cost history.
2. **Write the owner's review to a file**: `## All` for what they said about the field, then one
   `## <letter>/<n>` section per variant they named. Quote the owner verbatim first; add your
   reading of what the words ask for beneath, marked as yours. A participant must be able to tell
   the owner's sentence from the host's interpretation. When the review corrects the brief itself (who
   it is for, how deep it goes), say so in `## All`: the seat still reads the old brief above it.
3. **Record it** - the ledger gains sightings, no wins, and the note says a round is pending:

   ```
   node <skill>/scripts/contest.mjs verdict --id <slug> --shortlist A/2,C/1 --note <review-file> \
     [--pattern "slug|statement|evidence|A/2"]... [--force]
   ```

   Curate the patterns from the owner's words, not the panel's: what they praised and what they
   rejected is the taste the next brief must quote.
4. **Create the round** with one of the two commands below, then `run --id <child>`.

```
node <skill>/scripts/contest.mjs refine --id <slug> --shortlist A/2,C/1 --feedback <review-file> [--round 2]
```

`refine` gives each shortlisted variant its own seat (labelled `#v<n>`, the engine, model and effort
that built it), so two variants by one seat each get a full time budget. The workspace holds the
variant as the owner saw it (also kept under `seed/` for a before/after), the owner's section of the
review, the panel's weaknesses as a defect list, and redacted copies of the other shortlisted
variants under `reference/`.

```
node <skill>/scripts/contest.mjs fuse --id <slug> --baseline B/1 [--donors A/1,A/3] --feedback <review-file> \
  [--participants <specs>] [--variants 1] [--round 2]
```

`fuse` puts the baseline and the donors under `reference/` for every seat you name. Each donor needs a
`## <letter>/<n>` section saying **what** to take; the command warns when one has none. Without
`--participants` the baseline's own seat builds it. Prefer another seat when defects matter: a seat
that did not write the baseline has found save and key-handling bugs its author missed twice. After
collect, drive every named borrowing yourself: a fusion once dropped one that every judge scored high.

## When the round's winner will be ported into a product

This applies to a fusion or refinement round after an owner verdict, never to a first round. The
feedback file's `## All` section also asks for code that is ready to port: one component per visual
thing; tokens declared once, with no re-typed literals; state machines as tables; one keymap
declaration; no duplicated helpers. The host reads the delivered code against `port-quality.md` Q0
before the promotion starts. Port-ready code shortens the port; it never replaces it.
