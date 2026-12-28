---
name: illustrate
description: "Take an existing web component that explains a concept with conventional web design (a card grid, a bulleted feature list, a static diagram, decorative art) and give it an illustration layer that carries the claim: read what the section is trying to prove, think divergently about how to abstract it graphically, then prototype three directional illustration variants inside the component behind a tab switcher, with the original kept as the default tab. Use when a landing, marketing, onboarding or how-it-works section explains something in words that a picture or a short animation could prove, or when its current art is decorative. Not for dense data dashboards (layout variants) or single icons (use an icon/asset skill)."
category: workflow
memory: project
version: 1.3.0
tags: illustration, explainer, landing, prototype, variants, motion, design
argument-hint: "<component path | page route | --survey> [--variants 3]"
---

# Illustrate - give a concept section an illustration layer that proves its claim

Most explanatory sections make a claim in the heading, and the art beside it would look
the same if the claim were false. This skill reads the section as an **argument**, decides
what picture or short animation would be **evidence** for it, builds three different ways
to show that inside the real component, and leaves them switchable until the owner picks.

Do not use it for dense data surfaces (tables, dashboards: the variant question there is
layout), for a single icon, logo or empty-state glyph (an asset skill does that better), or
for copy problems. If the claim itself is unclear, the fix is words first. Say so and stop.

## Picture and words, balanced

The section must be **understood in five seconds** by someone who has never seen the
product. The picture shows the product doing the thing; the words say what the reader is
looking at. Runs of this skill have failed both ways: art full of sentences, and huge art
with five marks and two generic words that nobody could read. So both sides have a limit,
and the capture instrument checks what it can:

| | Rule | Flag |
| --- | --- | --- |
| Section copy | a heading that states the claim plus a lede of **1-2 plain sentences** saying what the reader is looking at and what they get. It is not shortened to make room for the art | TEXT-THIN below 14 words in the whole section |
| Words in the art | **labels and a short key** naming every part the reader must identify. At most **40** words, runs of at most **8** (a label or a beat caption, never a sentence), text on at most **10%** of the art | TEXT-HEAVY |
| Word quality | each label is a **specific** product noun, state or value. "Goal", "Done", "Everything", "Input" and "$0" alone are placeholders. A term only insiders use gets a plain label, or the lede explains it | reviewer |
| Size | the art is **sized to its content, not to the space available**. A picture with five marks is small. Leftover space stays empty or holds the key. At most about 45% of the art may be empty | SPARSE |
| Legibility | labels render at **12px or more** on desktop, 10px on a phone | TINY-LABELS |
| Numbers | only as labels on a shape, never in prose, never a metric-shaped number without a source | reviewer |

Every candidate and every variant must pass three tests:

- **Mute test**: hide every word. The structure still reads from shape, position, colour,
  grouping and motion. If not, it is a text layout.
- **Cold-read test**: a stranger looks at a still of the section for five seconds and says,
  specifically, what the product does here and what they would get. "Something about goals"
  fails.
- **Competitor-swap test**: put the picture on a competitor's page. It passes only if it
  would be wrong there. A puzzle, a scale, a staircase or a bowl fails unless its parts
  carry this product's real nouns and behaviour.

## Project overlay

Reads `.claude/illustrate/config.md` in the consuming repo when present. Every key has a
default, and the skill runs without the file.

| key | meaning | default |
| --- | --- | --- |
| `design_doc` | the design-system document to read before drawing | first of `.claude/design.md`, `.claude/Design.md`, `DESIGN.md`, `docs/design*.md` |
| `tokens` | files that define colour, type, radius, motion tokens | discovered from the design doc and `globals.css` / theme files |
| `source_app` | a product whose real UI the illustrations should mirror, as a path or URL, with the files that define its visual language | none: the web project's own style is the reference |
| `motion_lib` | the animation engine the project already ships, and its reduced-motion resolver | discovered from imports; prefer the project's own SSR-safe preference hook |
| `switcher` | an existing tab/segmented component to host the variant tabs | `${CLAUDE_SKILL_DIR}/references/switcher-template.tsx`, adapted to the project's tokens |
| `switcher_visibility` | `always` (tabs for every visitor on the prototype branch) or `query` (tabs only with `?illustrate=1`) | `always` |
| `variants` | how many variants per section | `3` |
| `dev_url` | how to reach a running dev server | `http://localhost:3000` |
| `gates` | commands that must pass before a round is shown | `typecheck` + `lint` scripts from `package.json` |
| `worktree_root` | where prototype worktrees go (keep it short) | `.claude/worktrees/` |
| `runs_dir` | where captures, `report.json` and contact sheets are kept, **outside the worktree** | `.claude/illustrate/runs/` in the main checkout; if git does not ignore it, add it to `.git/info/exclude` |

## Phase 0 - Coordinate, and never prototype in a shared checkout

1. `git status --short` in the target repo. If a merge, rebase or cherry-pick is in
   progress, or files you will touch are modified by someone else, **do not work in that
   checkout**.
2. Create a worktree from the project's active branch:
   `git worktree add <worktree_root>/illustrate-<slug> -b illustrate/<slug>`. Install
   dependencies there. A linked `node_modules` can make the bundler refuse to start even in
   dev; if you must link, use the bundler's compatible mode.
3. Read the knowledge sync section below: this skill proposes changes, so it reads the
   governing standard before proposing them.

## Phase 1 - Resolve what actually renders

The named file is a hint. Grep for its JSX usages and imports. With zero usages it is a
library file: follow imports from the route entry point to the component that renders. For
a page route, list the sections in order and treat each as a candidate.

With `--survey`, score every section with an abbreviated Phase 2 brief and rank them by
**illustration debt**: a high-value claim carried by decorative art. Show the ranking,
including what you left out. Pick at most three sections per run; a page where every
section changes at once cannot be judged.

## Phase 2 - Read the section as an argument (the illustration brief)

Write a short brief per section before any creative work. Every variant is judged against it.

- **The claim**, in one sentence, in the reader's terms. If you cannot write it, stop: the
  section has a copy problem.
- **The five-second answer**: what a cold reader should be able to say back, with this
  product's specifics. "It routes each task to Haiku, Sonnet or Opus by weight, and keeps
  private ones on Ollama locally", not "it picks the right model".
- **The facts the picture must show**: at least three product-specific facts, each verified
  in the source app (a real state name, noun, limit or order of steps).
- **The evidence the reader needs**: the real screen, a before/after, the mechanism
  running, or a number.
- **Process or state?** A process (order, overlap, waiting, hand-off) needs motion or a
  sequence of stills. A state needs a faithful picture.
- **The real artifact** the claim refers to: which screen, record or output. With
  `source_app`, open that app's files and note its surfaces, type scale, card shapes and
  signature controls. The illustration shows the product as it looks, reduced but not
  falsified.
- **Audit of the current art**: would it change if the claim were false? Would it read
  wrong beside the neighbouring section? Does a one-line caption only repeat the heading?
  Mark every graphic element informative or decorative.
- **The slot**: its width and height in pixels at desktop and phone, and every hook on the
  section that other code depends on (tour anchors, analytics attributes, test ids, element
  ids). Grep for them; they are part of each builder's brief.
- **Degraded paths, observed.** Screenshot the section with reduced motion emulated and as
  a still before any interaction. Record blank areas, content stuck at opacity 0, loops
  that ignore the preference. A section already broken under reduced motion is fixed in the
  baseline first, separately, and reported as a finding.

## Phase 3 - The creative layer: diverge, then choose three directions

Do it in writing, before code. Read `${CLAUDE_SKILL_DIR}/references/abstraction-ladder.md`
first: it holds the six families, what evidence each offers, and how each one usually fails.

**Diverge.** Generate six to eight candidate abstractions for the claim, at least one from
each family: product-true, mechanism, transformation, spatial metaphor, physical metaphor,
data-as-art. For each write the claim it carries, what the reader notices first, its cost,
and **what it would teach that is false** (a metaphor always implies more than the product
does).

**Score** each candidate 0-3 on: carries the claim, **structure** (mute test),
**specificity** (competitor-swap test), **cold read** (would a stranger say the five-second
answer back?), **fidelity** (does it promise anything the product does not do?),
distinctness from the page's other sections, legibility as a still, and cost. Discard
anything that scores 0 on structure, specificity, cold read or fidelity. The fidelity rule
has no exceptions: a picture of a capability the product lacks turns the page into a
liability. Keep the table, discards included, for the presentation.

**Choose three directions that differ in abstraction strategy, not in styling.** The default
is **one mechanism or transformation, one product-true (real content, reduced) and one
spatial or data-as-art**. A **physical metaphor** enters only when it scored 3 on
specificity. Name each variant after its central idea ("Live console", "Relay") and give one
sentence on why it is not the other two. Two variants that differ only in palette or layout
are one variant. Replace one.

## Phase 4 - Specify each variant before building it

One short spec per variant, handed to the builder as-is:

- the claim, the five-second answer, and the central idea carried through layout, shape
  language, motion and copy voice;
- **the section copy**, written out: the heading (usually the current one) and the lede;
- **the label plan**: every word that will appear inside the art, each attached to the
  element it names, within the balance above. A spec without a label plan is not finished;
  this is where both too much and too little text are stopped cheaply;
- **the visual structure** in one sentence: what a reader sees in the first second, and
  which of the brief's facts each part shows;
- **the size plan**: the art's natural size for its content at a 12px-or-larger label, its
  aspect ratio, its maximum size (never wider than the current slot without saying so), and
  its phone layout at 390px, which is usually a taller arrangement and not a scaled copy;
- **informative vs decorative inventory**. Informative elements use real product nouns and
  plausible, obviously-sample values. Decorative ones are `aria-hidden`, carry no text, one
  signature flourish at most;
- **motion plan**. Label each moving element *reveal* (its last frame says everything) or
  *mechanism* (its trajectory is the point). Mechanism motion is a short beat list played as
  a function of time, with step controls or a filmstrip still. Transform and opacity only;
  plays at most once when visible; never loops without a pause control;
- **degraded forms**: what renders with reduced motion (the end state for a reveal; one
  frame with a time axis, a filmstrip or direction marks for a mechanism), with no script,
  and as a thumbnail;
- tokens, shared primitives, and the named sub-components the rest of the app could reuse.

## Phase 5 - Scaffold the switcher

Keep the component's exported name and props. Consumers must not change.

1. Move the current body into `<Name>Current` in the same file (or a sibling). Create
   sibling files for the variants, all taking the same props.
2. The exported `<Name>` renders a small, labelled tab strip (Current plus the variants,
   each with a one-line subtitle) and the active variant, using the project's own tab
   component when one exists, otherwise the template.
3. **Current is the default tab.** Loading the page changes nothing until someone clicks.
   The selection is kept in the query (`?illustrate=<section>:<variant>`) so a variant can
   be linked, and the strip works with arrow keys.
4. Give the section root `data-illustrate="<section-slug>"` and each tab
   `data-illustrate-tab="<variant-key>"`. The capture instrument uses those.

## Phase 6 - Build the variants in parallel

Dispatch one builder per variant, all in the same worktree, each writing only its own
variant file(s). With several sections or a loaded machine, use one builder per section that
writes all of its variants. Builders run no git commands. The director owns the switcher
file and every commit. Each builder receives the brief, its spec, the design doc and tokens,
the switcher contract (props, file name), one polished section of the same project as the
quality reference, and these rules:

- **Verify every product noun against the source app and override the brief when it is
  wrong.** A brief written from a survey guesses at details the app states exactly.
- **Build the spec's copy and label plan exactly**, inside the balance. Mark the
  illustration root `data-illustrate-art`. If a part cannot be understood without a
  sentence, report it rather than write the sentence.
- **Size to content.** The slot is the art's maximum, never its size; centre the art and
  leave the rest empty.
- **Carry over every hook** the brief lists: tour anchors, analytics and test attributes.
- Semantic tokens only. No raw palette values where a token exists.
- Text stays real text (DOM or SVG), carried by the project's i18n if it has one.
- Server-render the resting state. Nothing that must be seen starts at opacity 0 in the
  served markup; a hidden start state is armed on the client after mount, never under
  reduced motion.
- Reserve the illustration's box before assets or script arrive. Filters and noise on static
  layers only. No new dependency without saying why.
- Type or hydration errors from files that are not yours belong to a sibling still writing:
  report them, do not fix them.

State the section's constraints in the brief, never a target size or a word ceiling below
the balance: "fill the slot" or "shorten the lede" overrides the balance for every builder
at once.

## Phase 7 - Verify, then show all of them at once

1. Run the project's gates in the worktree.
2. Start the dev server from the worktree. From a directory where `playwright` or
   `@playwright/test` is installed (normally the project root), run:

   ```sh
   node ${CLAUDE_SKILL_DIR}/scripts/capture-variants.mjs --url <dev_url>/<route> \
     --section <section-slug> --tabs current,<a>,<b>,<c> --out <runs_dir>/<date>-<section-slug>
   ```

   Under `switcher_visibility: query`, add `?illustrate=1` to the URL or no tab is found.
   Pass `--hide <css selectors>` for page chrome that covers the section, such as a cookie
   banner. It captures desktop and phone widths with motion allowed and reduced, with the
   tab strip invisible, and writes `report.json` and `contact.html`. Exit 0 is clean. Exit 3
   means findings: read them in `contact.html` (BLANK, loops under reduced motion,
   TEXT-HEAVY, SPARSE, TINY-LABELS, TEXT-THIN, or nothing captured). Exit 2 means the
   instrument could not run, which says nothing about the variants.
3. **Cold-read test.** Give a **fresh reviewer** (a new subagent that can read images, or a
   person who has not seen the work) only the desktop capture, with no brief, spec or
   product name, and ask: "In one or two sentences: what does this product do, according to
   this section, and what would you get from it? Name anything you could not tell." No
   reviewer sees two variants of the same section; one reviewer may read one variant from
   each of several sections. Compare with the five-second answer: a vague answer, a wrong
   one, or a list of unreadable parts fails the variant. Replace each "Cold read: not run"
   line in `contact.html` with the answer, verbatim.
4. Audit each variant against its spec: the three tests, the flags, all of the brief's facts
   visible, tokens, hooks carried over. A variant that fails is fixed first, and its first
   captures stay in the run folder. The owner chooses between directions, never between a
   working variant and a broken one.
5. Present: the absolute path of `contact.html` (it opens with every variant side by side),
   one line per variant (central idea, what the reader notices, what it costs), your
   recommendation with its reason, and the tab links. Commit the round on the worktree
   branch with a pathspec. Never push.

## Phase 8 - When the owner decides

Read `${CLAUDE_SKILL_DIR}/references/consolidation.md` when the owner picks, mixes or
rejects, and before you remove any worktree. In every case the run folder with its captures
and `report.json` is kept: rejected rounds are what the thresholds are calibrated against.
A section left with a live switcher after a decision is debt.

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"illustrate@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
<!-- /clause: knowledge-sync -->

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill illustrate --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"illustrate","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
