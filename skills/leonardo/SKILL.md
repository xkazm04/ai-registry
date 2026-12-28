---
name: leonardo
memory: none
category: other
description: Generate images with OpenAI GPT Image 2.5 (Sunburst for detail, Flare for speed) or Leonardo AI (fallback), remove backgrounds, analyze with Gemini vision, and write SVG. For brand assets, UI illustrations, backgrounds, and icons.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(node *), Bash(npx *)
argument-hint: <description of visual asset to create>
listing: on
version: 1.6.0
---

# Leonardo - AI image generation and visual assets

Every generation spends money, so this skill fixes the order: read the brand direction,
check which keys exist, generate a few candidates, look at them, show them side by side,
and integrate only the one that was picked.

## Project overlay

What a repo's assets should LOOK like lives in one file this skill reads before the first
generation: **`.claude/leonardo/config.md` in the consuming repo**. The skill runs without
it, and every key has a default.

| Key / section | What it carries | Default when absent |
|---|---|---|
| `## Brand direction` | the identity in one or two sentences: the motif, the adjectives, what it must never look like | none; ask the user in one question before generating, and offer to write the answer here |
| `## Palette` | where the authoritative colors live and the few hex values that matter | read the repo's main stylesheet for its primary/accent custom properties; say which file you took them from |
| `## Output paths` | where each asset type is written and the naming convention | beside the component that consumes the asset |
| `## Theme adaptation` | which custom properties an SVG should reference here | `currentColor` plus the repo's own custom properties |
| `## Defaults` | preferred sizes, quality, styles/contrast per asset type | the values below |

Put the brand direction and the palette into **every** prompt: the motif, the adjectives,
the anti-pattern, and hex values rather than color names. Never invent a house style
silently. An asset generated against the wrong identity looks finished, which is what makes
it expensive.

## 1. Settle the request

You need the asset type, where it will be used, and the direction. Ask only for what the
request, the overlay and the consuming component do not already answer, in one message.

## 2. Pick the generator from the keys that exist

```bash
node --env-file-if-exists=.env -e "for (const k of ['OPENAI_API_KEY','LEONARDO_API_KEY','GEMINI_API_KEY','QWEN_API_KEY']) console.log(k, process.env[k] ? 'set' : 'missing')"
```

Run every tool below with the same `node --env-file-if-exists=.env` from the repo root. A
variable exported in one shell call is gone in the next, and a key already in the
environment wins over the file. Never print a key.

- `OPENAI_API_KEY` set: use `openai-image.mjs`.
- Only `LEONARDO_API_KEY` set: read `${CLAUDE_SKILL_DIR}/references/leonardo-key.md` now. It
  has the same models under Leonardo's slugs, the Lucid Origin model, background removal
  and the two token pools.
- Neither set: stop and say which key is missing. `QWEN_API_KEY` alone reaches
  `qwen-image.mjs`, which is good for flat sources that will be traced. It is **not** a
  substitute when the new image has to match existing ones; hand the user the finished
  prompts to run themselves instead of switching models.

**Model.** `gpt-image-2.5-sunburst` is the default: it holds detail, for anything a person
will look at closely (logos, characters, hero art). Pass `--model gpt-image-2.5-flare`, about
half the latency and cost, for drafts, bulk and ambient art. `gpt-image-2.6-sunburst` and
`gpt-image-2.6-flare` exist at the same token rates but use more tokens per image at low and
medium quality, so choose them on purpose. `gpt-image-2` is only for reproducing an old
asset, and OpenAI shuts it down on 2027-02-10.

## 3. Generate

```bash
node --env-file-if-exists=.env ${CLAUDE_SKILL_DIR}/tools/openai-image.mjs generate \
  --prompt "..." --output path.png --size 1024x1024 --quality high --background transparent
```

| Asset | Settings |
|---|---|
| Icon / logo | `1024x1024`, `--background transparent`. If it must follow the theme, hand-write the SVG in step 5 |
| State illustration (empty, onboarding, success, error) | `1024x1024`, `--background transparent` |
| Background | `1536x1024` or a wide size such as `1536x512`, no transparency. Integrate at 8-15% opacity with a gradient fade to the page background |

`--size` takes any width and height that are multiples of 16, between 1:3 and 3:1, up to
3840 on an edge and at least 655,360 pixels in all, or `auto`. `--quality` is `low`,
`medium`, `high`, `xhigh`, `max` or `auto`. `--n 3` writes `path-1.png` to `path-3.png`.
Change an image with `openai-image.mjs edit --prompt "..." --image in.png --output out.png`;
write to a new file so the version before the edit survives.

Say how many images you will make before the first call. Draft with Flare at `medium`, then
make the chosen direction once with Sunburst at `high`. More than eight images in one run
needs the user's word, unless the request already asked for that many.

## 4. Look, then let the user compare

1. **Read each PNG yourself**, at full size and at the size it will be used. Check it
   against the overlay's "never" list, and for stray text, wrong symmetry and dirty edges.
   `gemini-recognize.mjs --input path.png --prompt "..."` gives a second opinion when
   `GEMINI_API_KEY` is set; without it, say the check was yours alone.
2. **Write a comparison page** and give its absolute path:

   ```bash
   node ${CLAUDE_SKILL_DIR}/tools/compare-sheet.mjs --output <dir>/compare.html --title "..." \
     --image a.png --caption "what is different" --image b.png --caption "..." --pick 1
   ```

   It shows all images side by side on dark, light and checkered grounds. Put the asset being
   replaced first when there is one.
3. **A low score or a rejection deletes nothing.** Keep every candidate until the user has
   chosen. A rating by you or by Gemini only orders the page.

For a new brand mark, character or hero, wait for the user's pick before you integrate. For
a small asset inside a larger task, integrate your recommendation and hand over the page.

## 5. Integrate

- Place the file by the overlay's `## Output paths`. Do not commit unused candidates.
- For an SVG that follows the theme, describe every shape, position and color from the PNG,
  write the SVG with `currentColor` and the repo's custom properties, and check it in every
  theme. For an icon or empty state that should be traced and animated, use `/motionize`.

## Other tools

All in `${CLAUDE_SKILL_DIR}/tools/`; each prints its usage when run without arguments. The
three marked * need `sharp`, resolved from the directory you run in, and spend nothing.

| Tool | Use |
|---|---|
| `leonardo-image.mjs generate-best --candidates 4` | several Lucid Origin candidates rated by Gemini. Keeps them all and writes `<output>-compare.html`. `unrated: true` means no rating came back and the first file is not a pick |
| `tight-crop.mjs` * | trim a logo's empty border and square it. Pass `--output`: without it the input is overwritten |
| `favicon-set.mjs` * | favicon and PWA icon sizes from one square PNG |
| `og-image.mjs` * | a 1200x630 share card from title, tagline, colors and logo |
| `qwen-image.mjs generate` | flat, trace-friendly sources on `QWEN_API_KEY`; spend `--negative` on shadows and gradients |

Provider calls stop after 10 minutes (`LEONARDO_FETCH_TIMEOUT_MS` changes it). A failed
call has already been reported with its reason; do not repeat a paid call unchanged.

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill leonardo --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"leonardo","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

- `outcome`: `shipped` (the goal landed) / `partial` / `no-op` (ran correctly, nothing to do) /
  `parked` (designed or staged, deliberately not landed) / `failed` / `aborted`.
- `difficulty`: 1 mechanical; 2 the method as written; 3 real judgment calls or one detour;
  4 dead ends, rework or an operator course-correction; 5 partial or failed on the merits.
- `effort` and `tokens-est` (the drop in the harness's remaining-token counter since the skill
  was invoked) only when your harness shows them. Never guess one.
- `result` is at most 240 characters. `comment`, at most 2000, tells a reviewer what worked,
  what the method made harder, and which instructions were wrong, missing or ignored. No
  filesystem paths or email addresses in either.
- Never read run logs during a run. They are evidence about this skill for its reviewer, and
  reading them contaminates the next measurement.

**Project learning.** Only an observation that would change a future run: one dated line under
`## Skill improvement log` in the overlay that `## Project overlay` names, as a comment if that
file is YAML, TOML or JSON. Write only into an overlay that already exists, and only when local
edits are in scope; otherwise put it in the response. Write to a memory store only when that
is authorized.

**Method learning.** Identify the installation before editing anything. Read
`.ai/registry-installation.local.json`. Verify any link's actual target. For a pinned release, a
marketplace cache, a copy or an unknown installation, report a proposal and do not edit or
relink it. For a development link, edit the registry only when that checkout is within the task's
scope, run its gates, and commit only when authorized; otherwise report a proposal.
- A lesson goes into `LESSONS.md` as `## <version used> - <YYYY-MM-DD> - <project>` with short
  bullets. Label a proposal as a proposal. Passing structural checks is not field evidence.
- Every applied change bumps the version: patch for wording, minor for a changed step, major
  for a redesign. A lesson alone needs no bump. Stamped clauses are edited in the registry's
  `docs/skill-clauses/` and re-stamped, never in one skill.
- Keep project details out of the shared method.

**Domain learning** follows `## Knowledge sync` when present. Never invent a lesson or a lead to
fill a quota.
<!-- /clause: skill-reflection -->
