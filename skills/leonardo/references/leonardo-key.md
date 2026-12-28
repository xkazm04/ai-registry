# Running on a Leonardo key

Read when `OPENAI_API_KEY` is missing, or when the user asks for Leonardo. Every command runs
as `node --env-file-if-exists=.env ${CLAUDE_SKILL_DIR}/tools/<tool>` from the repo root.

## GPT Image through Leonardo

```bash
node --env-file-if-exists=.env ${CLAUDE_SKILL_DIR}/tools/leonardo-gpt-image.mjs generate \
  --prompt "..." --output path.png --width 1024 --height 1024 --quality MEDIUM --quantity 2
```

- The `model` value is Leonardo's own slug. Its API reference (read 2026-12-28) documents
  `openai/gpt-image-2.5-sunburst` (this tool's default), `openai/gpt-image-2.5-flare`,
  `openai/gpt-image-2.6-sunburst` and `gpt-image-2`. The slugs with a prefix have not been run
  from this tool yet. If one is refused, the tool says so and nothing was spent: retry with
  `--model gpt-image-2`, and record what happened.
- `--quality` is `LOW`, `MEDIUM`, `HIGH`, and for 2.5 and later also `XHIGH`, `MAX`. Width and
  height are multiples of 16, at most 3:1.
- This API documents no transparent background. Use the removal step below.
- `leonardo-gpt-image.mjs models --filter gpt` lists what the account can see, by name.

## Two token pools

`subscriptionTokens` belongs to the web Studio and `apiSubscriptionTokens` to this API, and
they run out separately. A 402 `Insufficient tokens` here while the Studio still generates
means the API pool is empty, not the subscription. `GET /api/rest/v1/me` shows both and their
renewal dates. When the new image must match existing ones, give the user the prompts to run
in the Studio instead of switching to another model.

## Lucid Origin

```bash
node --env-file-if-exists=.env ${CLAUDE_SKILL_DIR}/tools/leonardo-image.mjs generate \
  --prompt "..." --output path.png --width 512 --height 512 --style dynamic --contrast 3.5
```

| Asset | Settings |
|---|---|
| Icon / logo | 512x512, `--style dynamic --contrast 3.5` |
| State illustration | solid dark background, `--style vibrant --contrast 3 --no-cleanup`, then remove the background |
| Background | 1536x512, `--style cinematic --contrast 2.5` |

Styles: `bokeh`, `cinematic`, `dynamic`, `fashion`, `portrait`, `vibrant`. Contrast: `1.0`,
`1.3`, `1.8`, `2.5`, `3`, `3.5`, `4`, `4.5`.

## Removing a background

Generations are deleted from the cloud after download, so generate with `--no-cleanup`, keep
the `imageId` and `generationId` from the output, then:

```bash
node --env-file-if-exists=.env ${CLAUDE_SKILL_DIR}/tools/leonardo-image.mjs remove-bg --id <imageId> --output path-nobg.png
node --env-file-if-exists=.env ${CLAUDE_SKILL_DIR}/tools/leonardo-image.mjs delete --id <generationId>
```

Look at the cut-out on the comparison page's checkered ground before you delete the
generation: a bad edge needs the original again.
