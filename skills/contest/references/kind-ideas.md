# Host notes: `--ideas`

For a field of creative ideas that a person judges by reading and looking (sketches, episodes, ad
concepts), not a page that works. `--ideas` sets, under any option the call names:

- **one board per seat** (`--variants 1`): `variant-1/index.html`, one row per idea, the idea in
  words beside its own generated images, plus `boards.json` (the drawing queue), `NOTES.md` and
  `SOURCES.md` (the seat's research log). The seat brief is `ideas-brief.md`, not the UI template:
  no divergence-of-layout contract, no seven-dimension rubric;
- **own research first**: every seat searches the web before it writes (Codex seats run with
  `--search`); the brief asks for dated, linked sources on anything topical;
- **one drawer for every seat**: `scripts/codex-draw.mjs` is copied into each seat's `data/` and
  draws through `codex exec` image_gen on the operator's ChatGPT seat, 16:9, resumable, at most
  8 minutes a call (under an agent shell's ceiling), a machine-wide slot cap (`CODEX_DRAW_SLOTS`,
  default 6) so three seats drawing at once do not stampede the plan, and a refused prompt logged to
  `failed.jsonl` and never resent unchanged;
- **no judge panel** (`--review owner`) and a **150 min** ceiling: the owner reads every row.

Host work:

- Stage the owner's verdicts on the last round verbatim in `data/TASTE.md`, with the rejected
  premises listed so no seat resubmits them.
- Put the content's hard limits (the channel's rules, what the image tool refuses) in the brief.
- **Narrow the audience and the register before you add procedure.** Three comedy rounds with better
  process were rejected whole. The round that named the audience, the tone and one kind of footage,
  and asked for 40 premises cut to 10, kept 15 of 30.
- Never ask a seat to explain why an idea works ("why it is funny"): it made the ideas worse. Ask
  for one dated, linked comparable.
- Draw one smoke image through the drawer before `run`.

After collect, the router links each seat's blinded board.
