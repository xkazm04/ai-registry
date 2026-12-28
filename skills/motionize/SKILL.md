---
name: motionize
memory: none
category: other
description: Upgrade a generic UI icon or loading/empty state into a traced, motion-animated SVG. Generates flat trace-friendly art (via /leonardo tools), validates it, vectorizes to a clean multi-path SVG, and emits a motion reveal component driven by the shared motion-preset library (draw, staggered-draw, fade-pop, float, pulse, hover-response, success-settle). For icon + loading-state visual upgrades - NOT raw image generation (use /leonardo for that).
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(node *), Bash(npx *), Bash(npm ci *)
argument-hint: <UI surface to upgrade, e.g. "teams empty state icon">
version: 1.5.0
---

# Motionize - traced, animated SVG upgrades for icons and loading states

Turns a generic icon and a basic fade into a **traced, self-drawing SVG** whose every element
is under your control: draw order, per-path timing, easing. `/leonardo` makes images; this
skill consumes flat art and produces animated components.

**The core idea:** art with glow, gradients or soft edges traces into speckle. Generate a
**flat** twin (solid fills, hard edges), trace that, then add glow back as an SVG filter.
Every glyph ships **dark and light**: the geometry is the same and only fills change.

## Project overlay

Reads `.claude/motionize/config.md` in the consuming repo when present. Every key has a
default.

| key | meaning | default |
|---|---|---|
| `renderer` | the component that draws a `TracedGlyph`, and its import path | search: `git grep -l TracedGlyph -- "*.ts" "*.tsx"`. None found: read `${CLAUDE_SKILL_DIR}/references/renderer.md` and build it once, before step 4 |
| `presets` | the one module that holds every motion preset | the module the renderer imports its timings from |
| `glyph_dir` | where emitted glyph modules are committed | the folder of the existing glyph modules, else beside the renderer |
| `art_style` | what the glyphs must look like | see step 1 |
| `scratch` | source art, SVGs, comparison pages; ignored by git, never committed | `.claude/motionize/out/`; if git does not ignore it, add it to `.git/info/exclude` |

Run state never goes into the skill's own directory: with a linked installation that is
another repository.

## Before you start

```bash
npm ci --ignore-scripts --prefix "${CLAUDE_SKILL_DIR}"     # once per installation
```

- Take a capture of the current icon in its real place. It is the "before" of the comparison.
- Step 1 needs the `/leonardo` skill installed beside this one, and one of its keys. With
  either missing, say so, and continue from step 2 only with flat art the user supplies.
- Run key-using tools as `node --env-file-if-exists=.env ...` from the repo root. A variable
  exported in one shell call is gone in the next.

## 1. Generate flat, trace-friendly art

**The look**, first match wins: the overlay's `art_style`; the glyphs already committed in
this repo (match their fills and line weight); the repo's brand direction and palette
(including `.claude/leonardo/config.md`); the palette in
[`ART_STYLE.md`](./ART_STYLE.md), and then say you used the skill's default. Read
`ART_STYLE.md` in every case for how glow, fog and light/dark are handled around a trace. Its
palette and its signature head glyph belong to the app it was written for.

```bash
node --env-file-if-exists=.env "${CLAUDE_SKILL_DIR}/../leonardo/tools/openai-image.mjs" generate \
  --prompt "Flat vector icon of <SUBJECT>: solid fills, crisp hard edges, thick uniform outlines, no gradients, no glow, no shadow, limited palette (<=4 colors), centered" \
  --output .claude/motionize/out/<name>-flat.png --size 1024x1024 --background transparent --quality high
```

Keep every accent clear of same-tone line-work, with a visible gap: an accent that touches it
fuses into one path, and no trace setting separates them. With only a Leonardo or Qwen key,
use the tools `/leonardo` names for that key.

## 2. Check that it is flat

Read the PNG yourself: solid fills, hard edges, at most four colors, no soft shadow. When
`QWEN_API_KEY` is set, get a second opinion (without it, skip this and say so):

```bash
node --env-file-if-exists=.env "${CLAUDE_SKILL_DIR}/tools/qwen-recognize.mjs" \
  --input .claude/motionize/out/<name>-flat.png \
  --prompt "Is this a FLAT icon (solid fills, hard edges, no gradients/glow)? How many distinct colors? Name the shapes. Reply JSON {flat:bool, colors:int, shapes:[...]}."
```

If it is not flat, go back to step 1. Count the regions you expect; step 3 is judged by it.

## 3. Trace, and look at the result before wiring anything

```bash
node "${CLAUDE_SKILL_DIR}/tools/trace.mjs" \
  --input .claude/motionize/out/<name>-flat.png --output .claude/motionize/out/<name>.svg \
  --mode spline --color-precision 4 --filter-speckle 6 \
  --emit <glyph_dir>/<name>Glyph.ts --name <NAME>_GLYPH --type-import "<renderer import path>"
```

It writes one `<path>` per color region, the glyph module (`{ viewBox, data: {d, fill,
delay}[] }`), and **`<name>.svg.compare.html`**: the source beside the trace on a dark and on
a light surface. `delay` is the distance from the center, so the glyph reveals outward;
`--order angular` sweeps clockwise. For a set, `trace-set.mjs --input-dir <dir> --output
<glyph_dir> --name X --split` writes one module per glyph and one `compare.html`. Never put a
set behind one shared registry: each glyph is 10-16 KB gzipped, and consumers should load
only the one they draw.

The trace is right when, on both surfaces, it matches the source and `paths` is close to the
regions you counted. Otherwise change one setting and trace again:

| What you see | Do |
|---|---|
| hundreds of tiny paths | raise `--filter-speckle` (10-40), lower `--color-precision` (3-4) |
| fine line art collapses to one path | lower `--filter-speckle` to 12-14 |
| a ring or link is filled in, or a white blob on dark | lower `--white-keep` (0.1 is the default; try 0.002-0.02). Interior white must be recolored to `var(--background)`, never deleted: it carves the gaps |
| one big saturated slab dominates | `--surface-fill "#F4B214"` makes it surface, `"#F4B214>#7C3AED"` repaints it |
| `dropped` above 0 | paths were not read; do not ship. Trace without `--no-optimize` |
| an accent vanished into the line-work | fix the art (step 1), or add the accent by hand as the last path with `delay: 1` |

Then **normalize the fills** in the emitted module: the tracer averages edges into a new hex
per region, so map near-identical fills to the palette's exact values. That keeps the
light-theme overrides a short table. Do not tight-crop a tall composition into a square; it
bakes the distortion into the geometry. Trace the original and window the `viewBox` where the
glyph is used.

## 4. Render it through the shared renderer

```tsx
<MotionizedGlyph data={GOALS_GLYPH.data} viewBox={GOALS_GLYPH.viewBox} spread={1} glow />
```

**Never emit a bespoke animated component, and never inline keyframes.** Pick a preset; to add
or tune one, edit the preset module, and read `${CLAUDE_SKILL_DIR}/references/renderer.md`
first. Motion is **CSS keyframes, not framer-motion**: an app-wide `MotionConfig` that sets
`reducedMotion` to `always` snaps every framer animation, opacity included, and the reveal
disappears without an error.

| Surface | Motion |
|---|---|
| Empty state, first run ("nothing here yet") | `staggered-draw`, optionally `float` on accents |
| List filtered to zero | none: a self-drawing illustration is wrong there |
| Loading state | `pulse`, only where work is really happening |
| Icon, interactive chrome | static, plus `hover-response`; `fade-pop` if it must enter |
| Completion moment | `success-settle`, once, on the actual event |
| Stroke-only (`--mono`) trace | `draw`. On filled shapes it traces the boundary and looks messy |

Rules the preset cannot enforce:

- The entrance finishes before a loop starts. A viewport re-entry replays the entrance only.
- One loop per glyph: `float` or `pulse`, never both. Loops move accents, never line-work.
- Entrance total at most about 1.2 s. `float` moves 2-3 px and changes opacity by at most
  0.08, over 3-6 s. `pulse` may go deeper (0.75 to 1) because it reports real activity.
- Never loop a motion that implies progress on a state where nothing is happening. A spin on
  an empty state reads as "loading" and is false.
- Under reduced motion, entrances become an opacity fade and loops stop. Nothing hard-snaps.
- Colors come from the app's tokens. No theme-specific color in a preset.

## 5. Finish with a comparison

The run is done when the surface has been captured in the app in dark, light and reduced
motion, and the user has one page to open. Build it with the leonardo tool: before, after on
dark, after on light.

```bash
node "${CLAUDE_SKILL_DIR}/../leonardo/tools/compare-sheet.mjs" --output .claude/motionize/out/<name>-compare.html \
  --image before.png --caption "before" --image after-dark.png --caption "after, dark" --image after-light.png --caption "after, light"
```

Give its absolute path and the path count of the trace. Commit the glyph module, the surface
that uses it, and the preset module if it changed. Rejected art and traces stay in `scratch`
until the user has chosen; nothing is traced at runtime.

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill motionize --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"motionize","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
