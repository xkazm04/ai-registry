# Lessons - leonardo

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets.

## 1.0.0 - 2026-08-24 - ai-registry

- **Given a `## Project overlay` section (1.0.0 -> 1.1.0).** Unlike its lane siblings this body was already generic - it never aborted, never named a vault, ran anywhere an API key was set. What it lacked was a declared slot, and the consequence was quieter than a crash: one repo's brand direction ("neon android head", palette from that repo's stylesheet) sat inlined in the shared body, so every OTHER repo generated against a house style that was not its own, and the assets came back looking finished.
- **A missing overlay slot is a silent defect, not an absent feature.** The three skills re-seated beside this one failed loudly on the second machine - `exit 1` before phase 1. This one failed by producing plausible output. That is the worse failure, and it is invisible in a gate that only checks structure.
- **Brand direction now resolves through `.claude/leonardo/config.md`** with a real fallback: ask the user once, read the palette out of the repo's main stylesheet and say which file it came from, and offer to write the answer back into the overlay. Asking beats guessing, and writing the answer down beats asking twice.
- **Tool paths moved to `${CLAUDE_SKILL_DIR}/tools/`.** The body invoked its own scripts through `.claude/skills/leonardo/tools/`, which is true only for a copy installed at that exact path - not for a symlink into the lane, and not for a plugin install. The harness substitutes the variable wherever the skill actually lives.

## 1.2.0 - 2026-09-04 - ai-registry

- **Eight tools, not one testable function among them.** Every file in `tools/` is a flat top-level script: it resolves `sharp` at module scope, or reads an API key and exits, or awaits a `fetch` before the last line. Importing any of them to check a helper runs the tool. The obstacle was never that the logic is hard to test - it was that the pure half had nowhere to live.
- **The fix is a split, not a mock.** `wrapText` and `svgEscape` moved out of `og-image.mjs` into `tools/og-text.mjs`: no imports at all, no side effects, loadable with nothing installed. `og-image.mjs` imports them back, so there is still one definition. A test tier that needs `npm install` to run is a test tier nobody runs, and mocking `sharp` to reach a string function would have been the more expensive way to test less.
- **The first run found a real defect.** `" a b ".split(/\s+/)` opens and closes with `""`, and the trailing empty word appended a space to the LAST wrapped line - a line one character over its own budget, rendering with a hanging space. A title pasted from anywhere carries that whitespace. `.filter(Boolean)` on the split; the assertion stayed as written.
- **What is worth pinning here is what renders wrong rather than what throws.** Neither function can fail loudly: a wrap that emits an empty first line pushes the whole title block down a full leading, and an escape applied in the wrong order prints `&amp;lt;` on the card. Both look like a design problem to whoever sees them next.

## 1.3.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.5.0 - 2026-09-22 - personas

- **Moved the default to `gpt-image-2.5-sunburst`, on the operator's instruction and for the reason he gave: better pricing and better quality.** The 2.5 pair (Sunburst for detail, Flare at about half the latency and cost) has been on OpenAI's Images API since 2026-09-08; the skill had been pinned to `gpt-image-2` since June. `--model` now beats `OPENAI_IMAGE_MODEL` beats the default, and both tools resolve the model per invocation instead of at module scope, so a run can mix Sunburst for the hero and Flare for the drafts.
- **The Leonardo-hosted path could NOT follow, and saying so is the deliverable.** The account lists `GPT Image 2.5 Sunburst` and `Flare` in `productionApiAvailableModels`, with a wider quality enum (`XHIGH`, `MAX`) than 2's - but `/v2/generations` refused every slug tried (`gpt-image-2.5-sunburst`, `gpt-image-2-5-sunburst`, `gpt-image-25-sunburst`, `sunburst`, `gpt-image-2.5`, the display name, the UUID) with `value of tag "model" must be in oneOf`, v1 refused the UUID as "not supported in this API version", and Leonardo's public docs still only document `gpt-image-2`. The tool now FAILS with that finding and a next step instead of a bare validation error, and a `models --filter` subcommand answers "does this key even have it".
- **Two token pools, discovered the hard way.** A generation died with 402 `Insufficient tokens` while the operator still had 8,500 credits in the web Studio: `subscriptionTokens` (Studio) and `apiSubscriptionTokens` (this tool) are separate, renew on different dates, and `GET /v1/me` shows both. The skill now says so, because the symptom reads as "my subscription ran out" and sends you to the wrong page.
- **The documented Qwen fallback is not a style substitute.** With Leonardo's API pool empty, `qwen-image.mjs` ran the same prompt and returned a photorealistic face with skin, a literal star where a glow was asked for, and a neon frame the negative prompt explicitly forbade - beside two gpt-image-2 portraits it was a different brand. It stays useful for flat trace-friendly sources; it is not the fallback when a generation has to MATCH existing assets. When continuity matters and the pool is empty, hand the prompts to the person to run in Studio (that is what happened here) rather than swapping models.

## 1.5.4 - 2026-12-28 - ai-registry

- Text review with stubbed tests; no provider was called. The new model slugs and the new Qwen call
  come from the vendors' reference pages and have not been run live.
- **`qwen-image.mjs` could not work any more.** Its default model and its asynchronous endpoint were
  retired on 2026-10-10. It now uses `qwen-image-2.0` on the synchronous endpoint.
- **Leonardo's API documents the 2.5 slugs with an `openai/` prefix.** The 1.5.0 finding tried them
  without it. The tool defaults to `openai/gpt-image-2.5-sunburst`; the first live run should record
  whether it is accepted.
- **`generate-best` deleted every candidate that lost the rating**, in the cloud too, even after a
  failed download. It keeps them all, writes a comparison page, and says when nothing was rated.
- **`gpt-image-2` is shut down on 2027-02-10.** The text said it was only older.
- `export $(grep KEY .env)` does not survive to the next shell call. Commands use
  `node --env-file-if-exists=.env`.
- The procedures gave Leonardo flags although OpenAI is the default. They now follow the default,
  and the Leonardo path is a reference.
