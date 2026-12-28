# Packs: more picks than builders

Read this when the owner's picks outnumber the build seats. Every pick is a concurrent entry, so the
instrument refuses a `--pick` list longer than max(4, seats) unless `--force`. Offer packs as soon as
you see it; do not ask the owner to cut ideas they liked. The first run's owner picked 12 of 40.

A pack **fuses several picks into one entry**. Two kinds:

- *broad* - productize several ideas into one experience;
- *deep* - one problem, done properly.

The host drafts them, the owner approves them:

1. Group by the bet, not by the feature. Let a broad pack overlap the deep ones on purpose.
2. Write a fusion brief per pack: the baseline, what mastery means here, and what the pack is judged
   on (one product, not ideas wired together).
3. **Match the pack to the clock.** Its mastery path has to hold several hours of work inside the
   walls; a pack whose next step needs a paid run or a read-only repository ends early.
4. Propose a seat for each pack, with a reason the owner can overrule. Give the integration load to
   the strongest generalist, and each deep pack to the seat whose idea anchors it.

```
node <skill>/scripts/hackathon.mjs shortlist --id <slug> --packs packs.json [--note "<owner words>"]
```

`packs.json` is `{"packs":[{"title","focus":"broad|deep","ideas":["A1","B2"],"builder":"<spec>","brief":"<markdown>","note"?}]}`.
Each pack's `IDEA.md` carries the brief plus every fused card in full. The ledger counts a shortlisted
idea once per seat, even when it sits in two packs.
