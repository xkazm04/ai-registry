# A pass over the whole map

Read when the ask is about the repository and not about one context. Two shapes. Both read and propose; neither
builds. What they find goes to the normal loop, to a challenge deck, or to a person.

A per-context sweep cannot see a rule that drifted between two contexts, or a capability five contexts are each
missing a piece of. That is what these are for. For anything else the loop is cheaper and proves more.

## One concern across every context

Asked as "check X everywhere": one lens, or one named question.

1. **Pattern pass, repo-wide.** Turn the concern into greps or a script that lists every site. Prove the pattern on a
   known positive before you trust a zero. The output is a table: context, sites, how each site behaves.
2. **Rank the contexts** by what is at stake there and by how much their sites disagree with each other.
3. **Read the top N in full** (default 6) as an ordinary §4 pass with that lens.
4. **Compare the implementations with each other.** The finding is usually the one site that differs. Its card names both
   sides.
5. Report `Method: partial by design (pattern pass <all>/<total>, deep read <N>)`. A context that only had the pattern pass
   was not swept.
6. Snapshot: each deep-read context gets an ordinary §10 row with that single lens. The pass itself gets one row with
   `"scope":"lens:<key>"`, `"lens_keys":[]`. The other contexts get none.

An XS or S fix found here is built by the round that owns its file. Findings over two contexts are Lane B, one write-set
group.

## `--moonshot [--group <name>]`: the L and XL ideas

**Scouts.** One read-only subagent per context group, all groups or the named one. Split a group of more than about eight
contexts in two: cost follows the number of contexts, not of groups. Each scout reads its group's code, the product docs,
§2's never-re-propose lists and the governing registry subjects. It returns at most five cards in §4.10's form, L or XL
only, plus:

- `spine`: two to five words naming the capability it needs, in the most general honest phrase.
- `lands_after`: the spine this card cannot start without, if any.

It lists S and M defects it met on one line each, for the loop. **It writes its deck to the run directory before it
replies**: a killed scout or an empty transcript then loses nothing. When a scout dies on a rate limit, check which
others are still running before you relaunch any.

**Fold.** Merge cards only when ONE build would close all of them. Five groups that each want "an append-only ledger" for
five different things share a pattern, not a build: note the pattern, rank them apart. `corroboration` is the number of
different scouts behind a folded card. Agreement between scouts that cannot see each other is the best signal this pass
gives.

**Rank** by `impact * (1 + 0.25 * (corroboration - 1))`, then lift a card above the cards that land after it. Agreement
adds weight; it does not outrank impact.

**Decide.** Write the ranked table into the repo's backlog doc: title, contexts, size, gate, corroboration, and a
**`Decision` column**. Follow the repo's own policy on where dated scan evidence may live. Attended: go through it card by
card and fill the column. Unattended: leave it empty and say so. The table is the next pass's never-re-propose list;
without it the same pass will be run again from nothing. The cards then go to Approvals (§9.1) as Lane C.

**Snapshot.** One row, `"scope":"moonshot:<group|all>"`, `"mode":"ideas"`, `"lens_keys":[]`, so the picker is not misled.
A lens the operator named that is not in `lenses.md` is labelled ad-hoc here and in the header, and earns no coverage.

**Building from the deck.** An approved L fits `challenge.md` §7's waves. An approved XL is staged by a person first.
