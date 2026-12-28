# Lessons - contest

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets.

## 1.11.0 - 2026-10-15 - xkazm04 (github-profile: a GitHub profile README and its SVGs, `--landing`, owner review)

Run shape: the UI roster (`claude-sonnet-5-5@max`, `claude-opus-5-5@xhigh`), 3 variants each, 90 min ceiling, no panel. 6/6 delivered, 0 page errors in 18 browser runs. Opus: 20.8 min / 20 turns / $12.04; Sonnet: 57.6 min / 161 turns / $9.94 (the CLIs' figures).

- **The owner chose the successor over five new art directions, two of them the host's top picks.** The brief quoted the owner's fault list (figures unreadable at the real column width, monograms instead of logos, "less elements ... more abstracted and graphically dominant") and used the fixed shape: variant-1 the successor, 2 and 3 free. The host ranked a cinematic reinvention first and a data-as-signal abstraction second; the owner took A/1, the successor: "it picked current theme and developed/polished into right directions. Other went into art directions which degraded the results". When the owner's complaint names faults in the page rather than in its look, the free slots are a source of parts, not the likely winner. Now in the landing section of SKILL.md.
- **The bare-word redaction hit the owner's own tool name 128 times.** `profile.json` listed "Claude Code" (and stack strings in capitals, "CLAUDE CODE"); every variant that named the owner's toolbox showed "[redacted] Code" in the blinded copies the owner was about to review, inside SVGs as well as Markdown. The material exemption covered only compound identifiers. The host restored the phrase by hand. Fixed in 1.12.0: a spaced product name whose exact casing occurs in the staged material is protected, unless its second word is itself an identity word (`Claude Opus` stays a signature).
- **A README contest needed five identical hand edits to every PARTICIPANT.md.** The template's layout block, the "opens from disk, libraries from a CDN" line, the data line (`<script src="../data/knowledge.js">`) and the test line all assume a web page; the artefact was `README.md` + `assets/` + a standard-library `build.py`, with `index.html` produced by a staged GitHub-faithful preview tool. Fixed in 1.12.0 with `init --deliverable <file>` (`## Layout`, `## Entry`, `## Data`, `## Test`); the default renders byte-identical to 1.11.0.
- **Staging a platform-faithful preview with a measuring lint carried the contest.** `data/tools/preview.py` rendered each README inside a GitHub profile frame (Dark/Light, 1280/390), stripped what GitHub's sanitiser strips, and printed the smallest rendered text per SVG. On the current page it measured the owner's complaint (6.3 px desktop, 2.4 px mobile); with a 14 px floor in the brief, all six variants passed it, and the owner reviewed six variants on identical terms. For any brief whose artefact renders inside someone else's frame, stage that frame and a number for the fault.
- **`wrap` did not see the host's own screenshots.** The host drove Playwright itself (as the landing section advises) and named images `A1-dark-desktop-5000ms.png`; `shotsFor` matched only `A-1-...`, so the dry run kept every losing variant's source and asked for a visual pass that had happened. 1.12.0 accepts the undashed prefix and names the convention in step 6.
- **`node --test tests/` fails on Node 24 on Windows** (the directory is loaded as a module: "test failed" with 0 tests run); `node --test tests/test_contest.mjs` runs all of them. SKILL.md now names the file.
- **The port was held to a byte contract, and it held.** The winner's `build.py` wrote the README and every SVG from the staged snapshot, so promotion was: move it into the product's generator, feed it the same snapshot, diff. 0 deviations across 12 SVGs and the README (one named addition: a `?v=` cache-bust). Asking a seat for a port-ready generator in the brief made the fidelity contract a `cmp`.

## 1.10.1 - 2026-10-14 - gravitone-gcloud (foundry-next-design: design reports, UI prototypes, fusion, port plan)

Run shape: round 1 had 4 cross-family seats x 3 design reports, owner review, no panel (`gpt-6-astra@high` via codex, `claude-opus-5-5@xhigh`, `gemini-4-argon@high` via agy, `grok-4.7@high`). Round 2 had 3 `claude-opus-5-5@high` seats x 3 UI prototypes. The fusion was run twice: round 3 on the wrong baseline, round 4 on the right one. Each fusion was then polished by owner-gated /perfect-style waves. 12/12, 9/9, 1/1 and 1/1 delivered, all with 0 page errors.

- **The owner's labels were seat/variant ids, and the host read one as a blind letter.** "A/2" meant seat `a2` variant 2 (The Weir, blind B/2). The host recorded blind A/2 (The Light Table), and a full fusion plus polish wave was built on it before the owner caught it. The owner's other labels in the same message (`A3/v1`, `D1/V3`, `A2/V2`) were plainly seat/variant notation. **Proposal:** when a family carries both blind letters and seat workspaces, echo the concept name back before acting on any key ("A/2 = The Light Table?"), and let `verdict` accept `--winner seat:<id>/<n>`.
- **`verdict --force` does not rewrite this contest's `Patterns.md` evidence.** `upsertPatterns` is idempotent per contest id, so a corrected verdict kept the wrong evidence lines. They were hand-edited, scoped to the contest's own lines. **Proposal:** `--force` should replace this contest's lines.
- **There is no command to close one leaf round.** `wrap --close` sets the family root. The superseded round got `closed: {reason, at}` written into its own `contest.json`, the shape the instrument reads.
- **`refine` cannot express what this owner asked twice.** Once it was "one model for all shortlisted designs, three prototypes each"; once it was "fuse donors onto a winner". Both rounds were built with `init` plus hand-staged `design/`, `reference/` and `baseline/` folders, with lineage keys written into `contest.json`. **Proposal:** `refine --participants <spec> --variants n` and `fuse --baseline <key> --donors <keys>`.
- **The blinder redacted design material inside code again.** A design's own lane name `seat.claude` in a JS file was redacted 58 times in one seat, and the copy would have shipped `[redacted]` tokens into code. Provider names in round-1 reports were redacted too. No self-signatures were found either time. The originals were restored into the blind slots, following the 1.8.0 precedent.
- **Staging real material is what made the prototypes real.** The host staged 104 downscaled plates with the owner's keep/reject verdicts, extracted styles, Dojo thumbs, strip clips, the app's fixture universe and the current screens. Every prototype opened on the operator's own work.
- **The winner's code was a prototype's code, and the port plan had to say so.** Read before the port, the winner had:
  - 433 string-HTML `esc(` calls;
  - 5 copies of one status mapping;
  - signal colours re-typed about 144 times;
  - no state machine kept as a table;
  - keys that changed meaning between pages.

  The owner asked for the porting phase to be held to code quality and performance the way the planning phase was. This produced **1.11.0**: `references/port-quality.md` (Q0-Q5) and the second promotion contract in step 9.
- **Builder criteria can be met by the letter.** "Every bar has visible text or an aria-label" was met by hiding 54 of 66 labels. The screenshot showed most labels drawn beside the bars, so the probe's count undercounted. A criterion needs a geometric assertion *and* a photographed check.
- **Cost and wall time, as the CLIs reported them.**

  | Round | Seat | Wall time | Turns | Cost |
  |---|---|---|---|---|
  | 1 | agy | 21 min | 1 | not reported |
  | 1 | grok | 24.5 min | 33 | $0.81 |
  | 1 | codex | 25.6 min | 1 | not reported |
  | 1 | opus xhigh | 30.8 min | 2 | $27.08 |
  | 2 | opus high | 25 min | | $8.14 |
  | 2 | opus high | 30 min | | $19.81 |
  | 2 | opus high | 37 min | | $22.02 |
  | fusion | opus high | 30 min | | $19.19 |
  | fusion | opus high | 28 min | | $21.25 |

## 1.8.0 - 2026-10-05 - ai-registry (token-tax-blog, the first technical-writing contest, 8 seats x 1 article, owner-only review)

Run shape: Sonnet 5.5, Opus 5.5, `gpt-6.1-sol` and Gemini 3.8 Flash (via `agy`), two seats each at
`medium`, one article per seat, then a refinement round on four shortlisted articles (one seat per
article, same model and effort). Owner decided; no panel. 8/8 and 4/4 delivered, 0 page errors.

- **The Gemini CLI is gone; `agy` is its successor and now an engine.** Headless is
  `agy -p <prompt> --model <slug> --output-format json --dangerously-skip-permissions`, with no cwd flag
  (the runner's process cwd is the workspace). The slug carries the effort (`gemini-3.8-flash-medium`), so
  the engine completes spec + effort and sends no `--effort`. A public report says a Windows non-TTY run
  can hang on an open stdin pipe or print nothing; here, with stdin closed and the prompt as an argument,
  both probes returned the JSON envelope (`status`, `response`, `num_turns`, `usage`) and 8 of 8 production
  runs completed. Probe a new engine with one write plus one web search before a contest, as before.
- **Blinding by name corrupts a brief whose subject is vendors.** Collect replaced vendor and model words
  inside the articles' own cited facts ("the tokenizer behind [redacted]"), 5 to 55 times per article. No
  article signed itself, so the host replaced the blinded copies with the originals after checking for
  bylines and "written by" strings. Same family as the 1.2.0 finding about data identifiers; the
  instrument still scrubs bare vendor words. Proposal, not applied: `collect --no-redact` for a brief
  whose subject names vendors, with the self-signature scan built in.
- **`resolveBin` now finds the native `claude.exe` behind the npm shim.** Third recorded sighting
  (1.2.0, 1.7.0); fixed here.
- **The participant template's tail is UI-shaped and was replaced by hand, identically in every
  `PARTICIPANT.md`** (deliverable list, rubric, working notes). The refine template's bar ("14 px body, levels
  not one layer, heavy content gets its own surface") is UI-shaped too and was replaced the same way. Proposal:
  `init --kind article` and `refine --bar <file>`.
- **A prose deliverable needs its research log as part of the entry.** Requiring `SOURCES.md` (sources table,
  claims, craft research, experiments, registry leads) made the entries auditable and produced 14 to 23 logged
  sources per article. The honesty rules (no invented statistics, date every figure) held; one seat
  installed a tokenizer package and measured, which the brief allowed with the command logged.
- **The owner's review changed his own brief.** After round 1 he withdrew the beginner-first emphasis
  ("led into flat content") and asked for depth, philosophy and current data. A host should expect the
  first brief's audience line to be the thing a review corrects.
- **One-turn seats again:** the GPT and Gemini seats ran 1 turn each (9 to 18 min); the Claude seats ran
  40 to 97 turns. The Claude seats' articles carried more sourced figures and tables.
- **Cost and wall, as the CLIs reported them** (round 1): Sonnet 7.8 min / $1.50 and 10 min / $2.38; Opus
  17.5 min / $4.50 and 22.4 min / $5.47; GPT 17.4 and 15.4 min, no price; Gemini 9.3 and 9.4 min, no price.
  Round 2: Sonnet 13 min / $2.61; Opus 20.9 min / $5.73; GPT 17.7 min; Gemini 9.5 min. Whole arc under
  $20 reported.

## 1.7.0 - 2026-09-29 - dollar (cinema-portfolio, the first landing contest)

- **Two same-family seats at different tiers made a full field.** claude-sonnet-5-5@max and claude-opus-5-5@xhigh ran with no judge panel: 6 of 6 variants delivered, zero page errors in 18 browser runs. The owner took five forward: a fusion of both successors, two alternative views and one port into another app. Sonnet cost 66 min / $28.24 / 219 turns against Opus's 46 min / $19.35 / 121 turns, and held level. This became the UI roster and the `--landing` preset in 1.8.0.
- **The owner's taste for landing pages, verbatim:** "visually dominant with nested layers and custom illustrative elements", and "creative and execution excellence". The variant with drawn per-app cut-paper artwork was called "superior over all variants regarding artstyle and engineering execution". Stock icons in a nicer frame did not compete.
- **The owner picked parts, not variants.** For the successor slot the verdict was a component-level fusion: one seat's component design, animations and beam particles, the other seat's viewport sizing, centre-stage hover name, circle-plus-film-ring composition and header. On a landing brief, present the successors side by side by component, not only by total.
- **Staging the current page's screenshots and source made the successor slot work.** Both successors were recognisable and upgraded every concept. Neither repeated the faults the brief named (a panel colliding with the corner controls, an intro that ran too long).
- **The participant template promised a blind panel that did not exist**; both PARTICIPANT.md files were hand-edited. Fixed in 1.8.0 with `--review owner`.
- **The generic visual-pass probe never opened an item.** A text click on an app name hit a caption or an external "now showing" link. Driving accessible buttons by role opened 5 of 6 variants; the sixth used zero-size absolutely-positioned wrappers and needed a click at the element's coordinates. Documented in the landing section of SKILL.md.

## 1.4.0 - 2026-09-23 - personas (Cadastre promotion, contract capture)

- A winner's heavy content lives behind an interaction (a deed opens a full-scale layer on click), so a contract captured at load found 13 of 34 roles NOT FOUND and would have licensed a port that never checked the part the owner chose it for. `style-contract.py` gained `--drive click:<sel> | press:<key> | wait:<ms>` (repeatable, run in order before measuring); a role that only exists after an interaction carries the same steps in `roles.json` and is captured and checked through them on both sides. Two captures are merged: the base one and the driven one.
- The winner's selectors were guessed from screenshots first (`.dist-h`, `.pc[data-tone]`, `.ftag.waiting`) and half were wrong; read the prototype's own class names from its stylesheet and its render functions before writing `roles.json`. A NOT FOUND role is a wrong selector, never an absent element.

## 1.0.0 - 2026-09-17 - tracklight (knowledge-skill-tree, the hardening contest)

Run shape: three seats (grok-4.6@high, opus@xhigh, fable@high), three variants each, the
registry's 471-subject corpus as a 2.3 MB static snapshot, panel fable@high + grok-4.6@high
blind plus the host's headless visual pass. Nine of nine variants delivered; no seat failed.

- **The brief and the template both opened with "## The idea", so every participant read the
  heading twice.** Fixed in `init` (the duplicate is stripped); the general rule is that a
  template owns its headings and a brief is prose under them.
- **Judges could see the host's eyes.** The visual pass wrote its screenshots under `judging/`
  and the second judge cited them by filename in its verdict ("A-1-1280x800-deep.png"). The
  panel is meant to read code, not the host's captures. Screenshots and the host verdict now
  live under `runs/`; the judge brief forbids reading other verdicts.
- **A shared machine produces false "broken".** One variant's 1280 x 800 load exceeded 20 s
  while two judge seats were spawning; it loaded in 2.8 s alone. The pass now retries once at
  60 s, and the method says to run it before the judges on a shared host.
- **A centre click is a weak probe.** On three of nine variants it landed on empty canvas and
  showed nothing; a click on a named node showed the descent every time. `--click-text` added.
- **Same-family seats converge.** Both Claude seats built a star map and something called
  "Ascent"; every judge docked the duplicate. When two seats share a family, expect one
  duplicated bet and read the set, not only the best variant - and prefer three families.
- **The judge from the participant's own family scored that entry higher on every variant**
  (grok on entry B: 7.83 vs 6.33 and 6.17 on B/2). Blinding did not remove it. With one
  judge per family the disagreement is visible in the spread column, which is the point of
  recording per-judge totals; with two judges of one family it would have hidden.
- **Cost and wall, as the CLIs reported them**: opus@xhigh 29 min / $8.26 / 56 turns;
  fable@high 29 min / $10.17 / 48 turns; grok-4.6@high 36 min / $1.42 / 58 turns. Judging:
  fable 8 min / $6.78; grok 12 min / $0.37. A whole contest of this size is about 40 minutes of
  wall clock and under $30 of reported price.
- **The Chrome extension was not connected, and that was fine.** A headless Playwright pass
  gave load, probe, search and descent frames for all nine variants in four minutes and became
  the documented fallback. A browser tool is a convenience, not a dependency.

## 1.0.0 - 2026-09-18 - tracklight (knowledge-skill-tree, the owner's review)

The owner opened all nine variants and overruled the panel. This is the lesson that matters most
from the first contest, so it is recorded apart from the mechanics above.

- **Three judges agreed and were all wrong about what the owner wanted.** The unanimous first
  place (a star map, mean 8.17) was filed by the owner under "readable but with not practical
  UX". The owner's shortlist was the panel's 4th, 5th and 6th. Every variant of one seat was
  deleted as unreadable although the panel had one of them tied for second. The rubric asked
  about wow, clarity, wayfinding, interaction, craft and concept, and nothing asked "would the
  owner open this tomorrow to do the real task". `utility` is the seventh dimension from 1.1.0.
- **The host's visual pass shared the panel's bias.** Screenshots at load and after one probe
  reward a striking first frame. They do not show that 11 px labels are tiring after a minute or
  that a detail sidebar is too narrow for a rule with five triggers and three laws. The host
  should read body text sizes out of the page (`getComputedStyle`) and report the smallest font a
  user must read, not only look at the frame.
- **The owner's review is the best brief of the whole contest.** Three sentences per variant
  named the exact defects (one layer, small type, sidebar for heavy content) and the exact
  cross-pollination (one variant's theming on another's canvas). 1.1.0 adds `verdict --shortlist`
  and `refine` so that review becomes a round instead of a footnote.
- **One seat per shortlisted variant.** Two of the three shortlisted variants came from one seat;
  refining both in one session would have halved the budget of each. `refine` labels the seat
  `#v<n>` and gives each variant its own workspace and clock.
- **The ledger must not credit wins the owner did not award.** The first verdict wrote five
  patterns as wins for a variant the owner then rejected. A shortlist verdict records sightings
  only, and the curated patterns now come from the owner's words: practical before spectacular,
  levels not one layer, heavy content gets its own surface.

## 1.2.0 - 2026-09-21 - personas (QuickDispatchDock redesign, 2 seats x 3 variants)

Run shape: `claude:opus@xhigh` vs `grok:grok-4.7@high`, three variants each, the real dock's
material staged as 26 i18n strings + 12 projects + 27 skills + a 27x12 install matrix +
`globals.css` tokens verbatim. Owner chose NO panel, so the host's visual pass was the only
verdict. 6/6 delivered, 0 page errors, no seat failed.

- **`resolveBin` cannot find the current Claude CLI.** The npm package no longer ships
  `node_modules/@anthropic-ai/claude-code/cli.js`; v2.1.278 installs a real `bin/claude.exe`,
  so the npm-shim branch resolves nothing and the run dies at step 3 with "cannot find the
  claude CLI on PATH". Worked around with `CONTEST_CLAUDE_BIN`. The fallback table should
  learn the `bin/claude.exe` entry point.
- **`IDENTITY_WORDS` redacted the MATERIAL, not the author, and corrupted an entry.** The
  list hardcodes `opus`, `sonnet`, `haiku` - which in this app are the product's own model
  presets, staged as contest data and named in `data/SCHEMA.md`. `collect` rewrote entry A's
  `var MODEL_RATE = {haiku:0.35, sonnet:1.0, opus:4.2}` into `{[redacted]:0.35, ...}`, which
  is a JS *computed property* over an undefined identifier: the page throws at load. Two of
  three variants of one seat would have been scored `broken` for a defect the instrument
  introduced, and it penalises precisely the seat that hardcoded the preset table. Blinding
  must not scrub a word the brief itself staged - reconcile `IDENTITY_WORDS` against
  `data/` and skip (or warn about) collisions. The host ran the visual pass over unredacted
  `entries/` instead.
- **`visual-pass.py` needs a Node sibling.** Playwright for Python was not installed, but the
  consuming repo carried Playwright for Node 1.59 + Chromium. A port took minutes and the
  pass ran. Worth shipping `visual-pass.mjs` beside the `.py` so the fallback does not depend
  on a second Python toolchain.
- **A centre-of-page probe measures the scenery when the subject is docked.** This brief's
  subject is a bar pinned to the bottom of the window; `--click-text` does not help either.
  The probe that worked was positional and uniform: click `(w/2, h-18)`, type an objective,
  type `@`, Escape. Consider a `--probe bottom-bar` shape, or document that the host should
  write the probe for the subject's geometry.
- **A pixel diff is the wrong instrument for a layout-stability claim.** Comparing PNG clips
  of the region above the dock reported all six variants as MOVED - every one of them
  animates at rest (a travelling light, a breathing lamp, a live gauge), so the bytes differ
  for reasons unrelated to layout. Measuring the subject's own top edge with
  `getBoundingClientRect` across five states reported all six STABLE, which matched the
  frames. Geometry, not pixels, for a geometry claim.
  - And the first geometric attempt was ALSO wrong: walking up to the OUTERMOST bottom-pinned
    ancestor returned the page shell (`top=0` in every state), a reading that is constant
    because it measures nothing. A degenerate-but-consistent result looks exactly like a
    pass; cap the candidate's height so the shell cannot qualify.
- **`verdict --winner` credits every `--pattern` as a WIN, including one the winner did not
  earn.** The host curated four patterns, one of which came from the LOSING seat's variant
  (a rival's collapsed-state idea the owner also saw). `Patterns.md` recorded "4 pattern(s),
  4 credited to a winner". 1.1.0's own lesson says the ledger must not credit wins the owner
  did not award; the same applies within a winner verdict. A `--pattern` needs a way to say
  which variant it is evidence FROM, independent of who won.
- **The owner again chose practical over spectacular, and the host again ranked them the
  other way.** The host's scoreboard put the conceptually strongest entry first (a sigil
  grammar, `concept` 10); the owner picked the one that scored highest on `utility` (9) -
  the variant with a live cost/time readout - and did so without opening the gallery,
  citing what it would tell him before a dispatch. Two contests, two times the `utility`
  dimension predicted the owner's pick better than the mean did. Consider weighting
  `utility`, or at least reporting the utility ranking alongside the mean in step 8.
- **Cost and wall, as the CLIs reported them**: opus@xhigh 30.3 min / $11.52 / 58 turns /
  142,875 output tokens; grok-4.7@high 39.9 min / $7.73 / 59 turns / 151,232 output tokens.
  Grok 4.7 is far pricier than the 4.6 run in the first contest ($1.42) - the cheap-seat
  assumption from 2026-09-17 no longer holds.
- **Same brief, different families, converging concepts.** Both seats independently produced
  a "rail" and a "loading bay". 1.0.0 recorded convergence between two seats of ONE family;
  it happens across families too, so the duplicate-bet warning in the method should not be
  scoped to same-family seats.
## 1.1.0 - 2026-09-20 - personas (council-galaxy-descent)

- **A seat's argv is a contract with a CLI that moves.** codex-cli 0.154 removed `--full-auto`; the
  codex judge errored in 0.12 s with `unexpected argument`, and the panel silently shrank to one
  family. The runner now passes `--sandbox workspace-write`. Read `runs/<id>/stderr.log` for any
  seat that finishes in under a second before reading the scoreboard: an `errored` judge leaves a
  scoreboard that looks complete.
- **A seat-limit on the only second family leaves a one-judge panel.** Say so in the report and
  let the owner decide; do not substitute a same-family judge to fill the chair.

## 1.1.1 - 2026-09-22 - pumper, tracklight (backend design contests)

- **`--sandbox workspace-write` is not enough for codex on Windows; the seat can think and never
  write.** Probed directly before a run: codex-cli 0.154 with that flag answered "the read-only
  filesystem policy blocked the write" and left no file, because its shell invocation is
  `Rejected(... blocked by policy)`. The same prompt with
  `--dangerously-bypass-approvals-and-sandbox` wrote the file and exited 0. The runner now passes
  the bypass flag, which is parity with the other two seats (claude runs `bypassPermissions`,
  grok `--always-approve`), not a new risk class. Probe a seat with a one-line write before
  spending a contest on it.

## 1.1.1 - 2026-09-22 - personas (manifest-editor, the Manifest tab redesign)

Two seats (opus@xhigh, grok-4.6@high), three variants each, 22 real persona
manifests + 18 real pending diffs staged from the live app. Panel opus@high +
grok-4.6@high blind, plus a host visual pass and a keyboard pass. Owner answered
round one with a shortlist, then answered the refinement round with a FUSION.

- **The codex engine line has drifted: `codex exec` dropped `--full-auto` in
  0.154.0** ("error: unexpected argument '--full-auto' found"), so the seat
  errored in 0.11s before reaching the API. `--sandbox workspace-write` is the
  right replacement for a judge, which only reads files and writes one JSON.
  Worth pinning: the engine table is the one part of the method that rots
  against a CLI it does not own.
- **`errored` and `seat-limit` can be the same seat twice.** After the flag was
  fixed the codex judge reached the API and returned a usage-limit error, which
  the method already classifies correctly - but the FIRST failure was a method
  bug wearing the costume of a vendor problem. Read stderr before concluding
  which of the three non-score outcomes you have.
- **The rubric's seven dimensions do not include "did it build the interaction
  the brief named".** The winning fuse carried the owner's chapter-level ask and
  silently dropped the content-row one; every judge scored it highly and the
  host's screenshots could not show the difference, because a still frame of a
  selected paragraph and a still frame of a paragraph with a caret in it look
  identical. The owner caught it in seconds by clicking. A refinement round that
  names specific borrowings should be verified by DRIVING each named borrowing,
  not by scoring the result.
- **A fusion is a third owner answer the method does not model.** `/contest`
  offers "winner" or "shortlist"; this owner answered with a baseline plus three
  named borrowings from two other variants. `refine --shortlist A/1,B/1,B/3`
  builds three seats each improving its own entry, which is the opposite of a
  fusion. The scaffold had to be reshaped by hand into one seat whose variant-1
  is the baseline and whose reference/ holds the donors. Worth a `--fuse` mode:
  one seat, one baseline, the rest as references, and a brief that quotes the
  borrowings one per section.
- **Let the executing seat be one that did not build the baseline.** The owner
  chose opus@xhigh to fuse a grok-built baseline. It found and fixed three real
  defects in that baseline (a save that re-emitted H2/H3 with NO `##` prefix and
  wrote it back over the section body; Escape deleting an uncommitted draft; a
  key card naming the wrong axis) plus two more of the same family that nobody
  had spotted. A seat refining its own entry had already missed all of them.
- **Verify a prototype's own verification.** The fuse claimed a corpus-wide
  round-trip via a harness it shipped (`window.__folioAudit`). Driving the real
  UI instead - 18 edit/commit cycles through actual keystrokes, compared against
  the original data globals rather than the page's own parse - reproduced the
  claim, but that is a check the host should run, not a claim the host should
  relay. Same family as the repo's own "a gate that asserts data is not a gate
  on behavior".
- **The stock visual pass is wrong for a keyboard-first brief.** It clicks the
  centre and types into the first input, which scores every variant on the
  chrome the brief told them to remove. A keyboard pass (load, `?`, Escape,
  three Tabs, deep scroll, visible-button vs `<kbd>` census) separated the field
  immediately: 0-1 `<kbd>` and 6-9 visible buttons on one entry against 16-59
  and 1-8 on the other. Consider shipping it beside visual-pass.py.
- **A probe's boolean can be a false negative; say so in the verdict.** The
  keyboard pass reported "'?' changed the page: False" for one variant because
  it compared `innerText` length; the variant does respond to `?`, minimally.
  The host verdict recorded the correction rather than the metric.
- **Cost and wall, as the CLIs reported them**: opus@xhigh 40 min / 103 turns /
  $21.76; grok-4.6@high 24 min / 28 turns / $0.95. Judging: opus@high 10 min /
  $8.25; grok-4.6@high 8 min / $1.26. The fuse round: opus@xhigh 25 min / 78
  turns / $13.46. Whole arc about 2 hours and under $46 reported.
- **Blinding ate the evidence when the brief was about models.** The tracklight brief's material is
  judge identities (`anthropic/opus@xhigh`, `google/gemini-2.5-flash`), and collect redacted 281
  strings, 125 of them in the most thorough entry and 3 in the terse one - the panel would have read
  thoroughness as sloppiness. 1.2.0 keeps compound identifiers that appear verbatim in the staged
  `data/` (and their path tails), counts them as "kept", and still redacts every bare vendor word:
  281 became 127, the rest being prose mentions no rule can tell from a signature. Tell the judges
  what `[redacted]` stands for when the material names models.
- **The code-reading judge from a competing family was the better engineer, and its self-preference
  was real too.** On pumper the codex judge scored its own family 8.4-9.0 and Claude entries 5.4-7;
  the fable judge did the reverse. But the codex judge's two sharpest defects - a safety bound that
  contradicts `detect.rs:711-731`, and field eras built on a hash of the whole RuleSet - both
  verified against the tree, and the host (screenshots plus a citation range check) had ranked the
  second of those variants first. On a design brief the host's pass measures legibility, not
  soundness; say so in the report and weight the verified claims, not the totals.
- **Two Claude seats of different tiers converge on bets, and seats of different families converge
  on names.** Every seat brought a "human decides, automate the evidence" variant, and two families
  independently called their model-behind-gates design "Airlock".
- **A claude seat can report `completed` with zero variants.** On athena, opus@xhigh ($11.97, 39
  turns) delegated its three variants to background subagents and ended its turn; headless `-p`
  waits 600 s for background tasks and then terminates them ("Background tasks still running after
  600s; terminating"), so nothing reached the workspace. The claude seat now runs with
  `CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0`. A completed seat with zero variants is an
  infrastructure failure, not a result: read `runs/<id>/stderr.log`, and a rerun is not a redraw.
- **The owner reviews in a browser, across contests, and the gallery names the seats.** A
  hand-built page linking the blinded copies of every contest was the first thing the owner asked
  for once two contests existed. 1.3.0 makes it an instrument output (`router`), plus `reveal`: the
  owner asked for a round where each seat sees the field, keeps one variant and argues it.

## 1.3.0 - 2026-09-22 - personas (manifest-editor, the promotion)

The owner's fused winner (a document editor) was promoted into the product and the owner said the
quality had massively degraded. This entry is about the step after the verdict, which the method
did not have. Section 9 and `references/promotion.md` add it.

- **Every product gate was green on a port the owner rejected on sight.** tsc, eslint, 24 tests, a
  205-rule census and a production build all passed. Measured afterwards with a computed-style
  contract, the port carried 69 deviations across 10 roles, and all three properties the owner had
  named ("book wrapping, font choices, wider width") were among them. The port had been rebuilt from
  the product's generic tokens from memory of the winner. No gate reads a computed style; the
  contract (`scripts/style-contract.py`) does, and took it to 0.
- **A named interaction was lost the same way, and only driving it showed that.** The owner asked
  for one variant's "row focus on click". The port selected a paragraph; the winner selected one
  bullet, which is what the owner meant, because a manifest is mostly bullets. Screenshots could not
  show it, since a selected row and a row with a caret look the same in a still frame. The fix
  was read from the winner's markup (`<li data-block>`), and a scripted browser drive now asserts
  on what the save writes.
- **"Extract the style from this screen" is a claim the instrument can prove.** When the owner
  pointed at an existing product surface as the reference, its components were extracted and that
  surface migrated onto them; old render as contract, new render checked: 0 deviations across 15
  roles. The same check caught this product's re-pointed radius scale (`rounded-xl` = 16px here, not
  12px), which a mapping from Tailwind defaults would have shipped 4px wrong on every card.
- **The instrument needed a negative control to be trusted.** Its first run against an old-selector
  roles file crashed on a role absent from the roles file instead of reporting it missing. Fixed; it
  now exits 1 on the pre-fix port (15 deviations, 5 roles missing) and 0 on the fixed one.
- **A layout position is not a computed style.** A `<button>` centres its label; a flex column
  pinned it to the bottom, and every property still matched. The opt-in `position` probe caught it.
- **A prototype's viewport breakpoint became the wrong signal in the product.** The harness ran the
  surface at 1,400px; the live app put it in a 597px panel. A container query now decides the rail.
- **The bridge's screenshot route captured the foreground window (a terminal) twice**, focus route
  or not. Live verification went through DOM queries instead; don't rely on that route for pixels.
- **Git, product side:** committing through an isolated index left the shared index one commit
  behind, which against the new HEAD read as "delete the 22 files just committed". Caught before any
  other session committed; resync your own paths right after an isolated commit.
## 1.3.0 - 2026-09-22 - pumper, tracklight (the owner's review of the design reports)

- **The owner judged the reports on how they carry the argument, and every report missed the
  pay-off.** Praised: a commented diagram per part of the solution instead of paragraphs, a grouped
  left navigation, data models as code, designed comparison tables and claims, and a hero that puts
  the claim "right into my face". Faulted across the field: no clarity about the positive impact
  achievable. Marked down: a strong theme that crowds text and competes with its own diagrams.
  Recorded verbatim, with a transferable bar, in `references/design-report-craft.md`.
- **The owner decided two contests without the panel's order.** On pumper they asked for one
  design merging B/1 and C/1 (panel 1st and 6th); on tracklight they named C/2 (panel 2nd, and the
  variant its own seat kept in reveal over the panel's 1st). `verdict --design` links the resulting
  design doc from the router.
- **Reveal choices:** on pumper every seat kept its own panel-best variant; on tracklight two of
  three seats did not - opus kept its panel-2nd, and fable dropped the variant whose premise the
  judge had shown wrong. The reveal is a second opinion from the makers, not a repeat of the panel.
- **The owner's four decisions took four shapes, and the instrument knew two.** Pumper: one design
  merging two finalists (recorded as winner + runner-up, which understates the runner-up). Tracklight:
  a single winner. Athena: all three reveal survivors combined as layers, decided without any panel
  (`verdict` refused to run without judges). Personas: all three kept, pending a business consult.
  `--combine` and panel-less verdicts were added; a shortlist now reads as "decision pending" with
  its reason linked. The reveal is what made these decisions possible - each survivor arrived with
  its own comparison against the field, which is what the owner read to see that three designs
  answered three different questions.

## 1.4.0 - 2026-09-22 - personas

- **The port's WORDS are part of the style contract, not decoration.** A promotion reached 0 deviations across 12 roles with two `accept: ["width"]` departures, both on shrink-to-fit text whose every style property matched: the product's pre-seeded strings were full sentences written for a settings page, and the design gives that slot a chip. Seven short keys later the same check printed 0 across 13 roles with both tolerances REMOVED, and the chip read character for character with the winner. Lesson for step 4 of `promotion.md`: when a role's only deviation is `width` on an auto-sized element, suspect the copy before the CSS, and treat "the product must use its existing keys" as a constraint that can be renegotiated rather than a reason to widen a tolerance.
- **A promotion measures what no product gate can, and this run proved it three more times.** The instrument caught that the host's `--brand-cyan` token resolves to `#1ba9be` in one shipped theme (routing three companions' identity colours through it would have collapsed them to one hue), that an SVG ring was painting an inherited `color` the winner leaves alone, and that Tailwind preflight's `max-width: 100%` reaches an `<img>` the prototype never had. None is visible to typecheck, lint, 22 tests or a production build.
- **The owner may decline the panel, and that is a valid contest.** This round ran 3 seats x 3 variants with NO judges: the owner read all nine himself and named the winner. `verdict --winner` writes the vault and the pattern ledger without a scoreboard, exactly as the skill says it may - worth stating in the report so the absence of scores does not read as a missing step.
- **A seat that completes in one turn is not automatically a poor seat.** codex:gpt-5.6-sol@high delivered 3/3 variants in 596 s and one turn against claude seats' 48 and 54 turns; its variants were thinner in prose but structurally complete, and its "state readable without colour" idea was the field's most transferable. Turn count is not effort.

## 1.3.0 - 2026-09-22 - personas (goal-desk-scale, then a /prototype round on the winner's map layer)

Run shape: `claude:claude-opus-5-5@xhigh` vs `codex:gpt-6-sol@high`, three variants each, 90
goals across 16 real projects staged as `goals.js` + the app's real tokens and English copy.
Grok was 402 Payment Required, so with both remaining families competing **no panel could be
blinded** - host visual pass only, disclosed in the verdict. 6/6 delivered, 0 page errors.

- **The codex sandbox flag was still wrong, for the third recorded time.** The consuming repo's
  overlay asserted "the runner now passes `--dangerously-bypass-approvals-and-sandbox`" and the
  1.1.0 lesson filed it as a PROPOSAL, but `participants.mjs` still sent `--sandbox
  workspace-write`. Probed both ways in a scratch dir before the run: workspace-write answers
  `patch rejected: writing is blocked by read-only sandbox; rejected by user approval settings`
  and writes nothing; the bypass writes. **Now applied.** A participant seat that cannot write
  produces a silent zero, which is indistinguishable from a bad entry. Probe a seat's write
  path before a contest, not after.
- **`visual-pass.mjs` now ships beside the `.py`** (the 1.2.0 lesson asked for it). It finds
  Playwright in the consuming repo first, takes `--from entries|judging`, `--keys` for a
  keyboard probe, and `--titles <file.json>`.
- **The measurement that decided this contest did not exist before it.** `--titles` reports how
  many expected strings render IN FULL at load. It read 80/90, 80/90, 80/90 for one seat and
  7/90, 18/90, 7/90 for the other - the whole gap between the entries in one number, on the
  brief's own first constraint. Every rubric dimension is a judgement; this is not. When a brief
  names a hard content constraint, build the instrument for it before the seats run.
- **A clipped-leaf-element test is not a truncation test, and its zero is a false negative.**
  The pass reported `clipped 0` for a variant whose load frame visibly cuts three sentences: the
  overflow was on a *container with children* behind a fade, which a leaf test never visits. The
  fix that works is to sum `scrollHeight - clientHeight` over every box whose `overflow-y` clips,
  and report the px hidden and in how many places. "Hidden in 1 named scroll" and "hidden in 16
  silent fades" are different designs and the leaf test scores them identically.
- **`verdict --pattern` credited an ANTI-pattern as a win.** 1.2.0 recorded that a `--pattern`
  taken from a losing variant is credited to the winner. Sharper instance here: one curated
  pattern *described the winner's own defect* (`weighting-by-verbosity-encodes-the-wrong-quantity`,
  which is the thing the owner asked to have fixed) and landed as `wins: 1`. Three of four
  patterns had to be demoted to sightings by hand. `--pattern` needs a source variant and a
  polarity, or the ledger teaches the next contest to do the wrong thing.
- **Validate a staged asset before `init`, not after.** The host built `tokens.css` by piping a
  CSS block through `head -80`, which cut it mid-rule; the unclosed brace swallowed the entire
  `.typo-*` scale for every seat. Three of six variants detected it and re-declared the scale;
  three did not. Both seats got the identical file so the comparison held, but a brace-balance or
  parse check on every staged asset costs one line and removes the doubt.
- **A one-turn seat is a finding about the seat, not about the brief.** `gpt-6-sol` finished in
  11.8 minutes and **one turn**, 34k output tokens, and brought one idea at three densities -
  project cells plus glyph strips, three times. `claude-opus-5-5` took 19.6 min, 35 turns, 122k
  output tokens and brought three different hypotheses. Both read the identical brief, which
  demands "a different metaphor, a different information architecture". Turn count is worth
  reporting in step 8 beside wall and cost.
- **Codex reports no price.** `parseCodex` returns `cost_usd: null`, so a two-seat report with a
  codex seat can state one price and must say the other is unavailable rather than imply parity.
- **Cost and wall, as the CLIs reported them**: `claude-opus-5-5@xhigh` 19.6 min / 35 turns /
  $5.26 / 122k output. `codex:gpt-6-sol@high` 11.8 min / 1 turn / 34k output / no price reported.
  The follow-on map round (one seat, same model) 24.7 min / 40 turns / $6.04 / 135k output.
- **Three contests, and the host's mean has never predicted the owner's pick.** Twice he took the
  `utility` leader; here he took the `concept` leader that the host ranked third and had flagged
  for breaking the brief's first constraint. The stable signal is not a dimension: he picks the
  **structural bet** and treats the rendering as a later round. A host recommendation should name
  the structural bet each variant makes, not only rank the means.
- **A won contest can hand straight to a `/prototype` round on ONE layer of the winner.** The
  owner kept the winner's three-level architecture and sent only its level 1 back out: four maps
  behind a throwaway switcher, levels 2 and 3 shared and untouched, plus an app-chrome frame
  toggle built to measured geometry so the port cost was visible while the design was still
  cheap. Extracting the control behind the same interface as the new approaches, and proving the
  extracted control renders identical rects to the original, is what makes the round a
  measurement rather than a re-pitch.

## 1.7.0 - 2026-09-29 - statreel (brand-screens, 3 seats x 3 variants, no panel)

Run shape: `claude:claude-opus-5-5@xhigh`, `codex:gpt-6-sol@high`, `grok:grok-4.7@high`; each variant
one brand direction carried through three pages (landing, heatmap, studio) plus a `tokens.css`.
Owner asked for no LLM judges. 9/9 delivered, 0 leaks, 0 page errors, 0 network requests.

- **`resolveBin` still misses `claude.exe` behind the npm shim** (the 1.2.0 finding, unfixed): the
  first `run` died with "cannot find the claude CLI on PATH" and `CONTEST_CLAUDE_BIN` pointing at
  `node_modules/@anthropic-ai/claude-code/bin/claude.exe` was needed. The shim's `exec` target is
  greppable; the resolver could read it.
- **The participant template hard-codes two promises a contest may not make**: "Libraries only from
  a public CDN" and "a blind panel will score". An offline brief with an owner-only verdict needed
  identical manual edits to every `PARTICIPANT.md` after `init`. Proposal: `init --offline` and
  `init --no-panel` render those lines accordingly.
- **Multi-page variants need a per-page visual pass.** `visual-pass.mjs` opens `index.html` only; the
  brief required three pages per variant and a 390 px landing. A host pass over every page x width
  (27 loads for 9 variants, ~4 min) found the field's only hard-constraint breach - 28 labels under
  12 px on one landing - on a page whose seat reported "raised to 12 px". Self-reports are not
  evidence; measure every page the brief names.
- **Cost and wall, as the CLIs reported them**: claude-opus-5-5@xhigh 49.4 min / 26 turns / $22.63;
  gpt-6-sol@high 25.9 min / 1 turn / no price reported; grok-4.7@high 66.8 min / 88 turns / $2.39.
- **The one-turn seat again brought one information architecture three times** (three skins on a
  shared layout), while the other two seats brought three structurally different bets each.

## 1.8.0 - 2026-10-01 - ai-registry (business design round, 3 seats x 3 variants, no panel)

A design contest whose variants are business-design reports. Seats: `claude:claude-sonnet-5-5@high`,
`codex:gpt-6-astra@high`, `grok:grok-4.7@high`; the brief gave one operator's situation and stack
preferences and no menu of ideas, and appended the design-report bar. Owner review, no judge panel.
9/9 delivered, 0 page errors, 35 identity leaks redacted (all one seat). The round ran from the intake
skill's source note; the outcome is recorded there.

- **The rubric's structure saturated; only the claim check separated the seats.** The brief's table of
  what a 10 looks like by part (buyer, money, reach, proof, exposure, evidence) gave all nine reports the
  same skeleton, a numeric pass and kill line, and no invented evidence. A reader scoring the skeleton
  would have scored a nine-way tie. What differed was whether the claims held on the live page, which
  needs fetching. Schedule the claim check as a step of a business-design contest, not an optional extra.
- **Blinding and source URLs collide (proposal, not applied).** The seat was told not to name its vendor;
  one seat read that as "withhold the URL of the vendor's price page" and wrote "URL withheld to keep the
  review blind", and `collect` rewrote the vendor's host inside another seat's URL. For six of the nine
  reports the model-price claim then has no followable primary source in the blinded copy. Proposal: tell
  design-contest seats that a source URL is not identity and must stay, and keep URL hosts through
  redaction the way compound identifiers the staged data holds are already kept.
- **A claim check chosen by the checker is not a census (host procedure).** Three verifiers took about six
  claims per report and the reports differ in how many outside claims they make, so confirmed-over-checked
  partly measures how much a report asserts. To compare seats, check every `S`-marked claim in each
  report, and report recalled (`R`) claims as a separate count.
- **Name seats only after the owner has opened the router, unless the owner asked for a seat
  comparison.** Here they had asked for one, and the host still named seats beside findings in chat
  before the router was opened; the blind was gone at seat level. Decide at the opening line which review
  this is and keep to it.
- **A tile component can hide the honesty device on the first screen.** All three variants of one seat
  rendered the `S`/`R`/`A` pills as wide bars with the letter unreadable; the type-size measure and the
  page-error count were both clean. Only reading the screenshots caught it.
- **Cost and wall, as the CLIs reported them**: claude-sonnet-5-5@high 14.1 min / 38 turns / $2.59;
  grok-4.7@high 25.0 min / 22 turns / $1.16; gpt-6-astra@high 28.7 min / 1 turn / no price reported.
- **Turn counts do not compare across engines.** The codex CLI reports one turn for a 28.7-minute run,
  the longest wall of the three. Compare wall and deliverables, not turns.
- **The owner closed it with no winner, and the reason was grounding, not execution (2026-10-01).**
  Their review: the ideas were not well thought out or grounded in real life, the topic was not
  researched deeply, the business cases were naive. The round had delivered nine complete reports
  with honest evidence marks and no invented evidence, so every rubric part was present; it still
  failed on the one thing the rubric did not ask for. A design contest on a topic that needs outside
  knowledge (a market, a buyer) is only as good as the research the brief demands before design.
- **A claim check measures truth, not groundedness - do not report it as evidence of realism.** The
  host's live-page check confirmed 40 of 52 sampled claims, all prices and policies, and the host's
  first summary called the businesses realistic on the strength of it. The owner's verdict shows the
  two are different. Report a tally as "the cited prices were right", never as "the business holds".
- **The brief's own premise set the ceiling.** One operator, no audience, no domain, 14 days, $500 and
  a 60-minute seat select for the cheapest micro-product a model can cost out; all nine landed at $6 to
  $199 with a $10 to $300 test. If the aim is a business worth the owner's time, give the operator an
  edge or a chosen domain, state the ceiling wanted, and stage research before design (proposal, not
  applied).
- **The instrument cannot close a contest with no winner (proposal, not applied).** `verdict` needs a
  winner, a combined design or a shortlist, so a close like this one is a hand-written vault note and a
  `contest.json` that still reads undecided. A `verdict --close <note>` that writes the note and index
  row, credits no pattern and sets `decided` would cover it.

## 1.9.0 - 2026-10-06 - fleet backfill (wrap over 84 contests in 12 repos)

- **Most arena bytes were never variants.** About 18 GB sat behind 84 contests. One losing seat's
  stray Unity project took 9 GB, an 800 MB `node_modules` sat beside a 15 MB variant, and a host
  build took 383 MB. The 35 decided families went from 2.08 GB to 1.21 GB. The 11 GB that remains is
  one undecided family.
- **Screenshots alone lost nine design reports.** The pilot wrap on biz-design-1001 (closed by the
  owner with no winner) kept screenshots and NOTES.md, and the reports' full text went with the
  source. `page-text.md` was added before any fleet worker applied. Static design reports keep 30 to
  98 thousand characters each; JS-rendered prototypes keep almost nothing.
- **Three workers independently flagged empty page text on JS-rendered prototypes** (style-kit,
  agents-workforce, storymap and others, about 40 variants). Their sources are gone, and screenshots
  plus notes are their record. The visual pass now writes the live `innerText`, and wrap archives it
  as `rendered-text.md`, for the next contest.
- **The probe frame was the load frame.** Every load/probe pair the backfill looked at was
  byte-identical, which doubled archived screenshots. Wrap now keeps one of each identical set. The
  probe in `visual-pass.*` changes nothing on these pages; that is a separate fix.
- **A reveal's mastered winner was discarded on tracklight.** The parent's verdict named C/2, and
  wrap kept the round-one C/2 but archived the reveal's mastered C/2. That report's text survives as
  page text. Wrap now keeps the mastered version beside the winner.
- **22 of 56 families are undecided in contest.json, though the repos show decisions for several.**
  kp's port plans name channels-setup B/1 and orbit-overview B/1. personas shipped athena-chrome and
  promoted manifest-editor. The owner said "stop there" on ascent landing-evolve. A successor contest
  (`-2`, `-ui`) carries no `parent` link, so the first round never reads as decided.
  Proposal, not applied: `verdict` or `init` could take `--supersedes <id>`.
- **Shots named outside `<letter>-<n>-`** (the ascent fuse's `runs/measure/desk-1280.png`) are not
  archived. The fail-closed rule held: no matching shot means the source is kept, and here the
  source was the winner's anyway.
- **Half the "undecided" families were decided last week; only the record was missing.** On review
  the owner named 11 of 20: winners already shipped (athena-chrome, channels-setup, orbit-overview,
  curator-blueprint C/2), fusions already implemented (manifest-editor, two-machines, landing-spark),
  and both habit-garden finalists in implementation. Without a wrap step closing the run, the arena
  read as open and kept 10 GB. Record the verdict in the session that makes it.
- **A refinement round can build on its parent seat's scratch.** habit-garden's round-3 variants
  cite the round-2 seat's Unity spike in their RUNBOOK. As a non-final round's stray it would have
  been deleted whole. Wrap now keeps the scratch of every seat on a kept variant's lineage and
  prunes only rebuildables (9.84 GB -> 1.74 GB).
- **`verdict --force` rewrites the whole vault note.** Turning a shortlist into a winner would
  have erased the owner's earlier review. The backfill saved each note and re-appended it as
  `## Earlier record`. Proposal, not applied: verdict could keep the earlier body itself.

## 1.10.0 - 2026-10-06 - personas (contest ledger desync)

- **The consumer read one of the three settled markers.** Personas' arena scanner
  (`src-tauri/src/commands/contest/arena.rs`) deserialized `contest.json` into a struct with
  `winner` and `shortlist` and **no `combined`, no `closed`, no `kind`** - and serde drops unknown
  keys silently. Every `verdict --combine` and every `wrap --close` was therefore invisible by
  construction, and a reveal round, whose verdict lives on its parent, could never settle at all.
  **8 of the 10 contests the app reported as awaiting the owner's verdict were finished.**
  `passport-wall-r2` is the clean proof: `combined: [B/1, A/1]`, `decided` 09-25, `wrapped` - and it
  still read `review`. Fixed consumer-side by porting `wrap.mjs`'s own predicate; no data migration
  was needed, because every proof was already in the files.
- **The lesson for the skill is about what a verdict shape COSTS downstream.** Three of the four
  ways to end a contest leave `winner` null, and §7 presented them as peers without saying which
  keys a reader must consult. A consumer written from §7 reads `winner`. §7 now names the three
  markers in a table with the predicate beside them.
- **`--shortlist` reads as "still asking you" forever, and that is correct behaviour nobody states.**
  Ten Personas contests sit shortlisted with the real verdict in a child round. Harmless where
  shortlisted sorts as settled; fatal where it does not.
- **Promotion is where a verdict goes unrecorded.** §9 ran to "prove the port" and stopped. Five
  Personas contests shipped and never got a marker. §9 now ends with a `status` check and a
  `verdict` call.
- **An errored seat record was read as a settled seat.** The scanner counted any `record.json` on
  disk as "this seat ran" without reading its `outcome`, so `process-lanes` - one seat, errored with
  "no JSON envelope on stdout", empty `final.md` - read as `queued` indefinitely rather than
  stalled. Outcome is now read; a contest whose every record failed and that collected nothing
  reads `failed`.
- **Open, not fixed here:** the in-app decide path (`decide.rs`) still records only winner and
  shortlist, so the app can read a combine/close but not write one. Noted for the operator; it is a
  feature, not the desync.

## 1.12.0 - 2026-10-23 - refactoring (Grinex Portal, releases-player + releases-player-r2, owner review)
- Owner verdict on the method: "the directions of prototypes and creativity is marginal and not worth the contest and spending ... it was created with emphasis to achieve highest quality creative ideas how to resolve different problems". Round 1 (opus@high + sonnet@high, 3 variants each, $15.5) and round 2 (one opus@high seat, 6 variants, $17.8) both returned variations of one list-plus-player page.
- Host causes: round 1 brief fixed the shape (v1 evolve the current page, v2 player, v3 free), staged the current design's stylesheets as "the visual voice", and demanded port-ready code in a first round; round 2 asked one seat for "the winner + the owner's notes + five evolutions" and listed direction axes (a menu). The owner's element-by-element notes were a /prototype job, not a contest.
- Skill gaps: no "when not to run a contest" routing; the participant brief asked for different ideas but nothing checked it (no self-check, no host divergence check before the router); the patterns ledger was quoted as a floor, which anchors seats on the last winner.
- Applied in 1.13.0: When not to run a contest (winner refinement -> /prototype), the creative-brief rule (no fixed shapes, no axis menus, no port-ready in a first round), the divergence contract in participant-brief.md (reframing sentence, own primary surface, what is dropped, skeleton self-check), the host divergence check after collect, and patterns quoted as "solved, do not resubmit". Field effectiveness not yet measured.

## 1.13.1 - 2026-10-27 - devsecops (Afterlife, Life After Code hackathon; four contests, project retired)
The project's overlay log, moved here before the checkout is deleted (field observations, not yet applied):
- **A sponsor's own names are material, not signatures.** On a brief about an Anthropic-sponsored hackathon, collect redacted "Claude", "Anthropic" and a `codex/` branch prefix out of all six reports; the host restored `judging/entries` from `entries/`. Proposal: let the brief declare names that are subject matter, kept and counted like compound identifiers in `data/`.
- **The participant template's "Libraries only from a public CDN" line contradicts an offline brief.** It had to be rewritten by hand, identically in every `PARTICIPANT.md`, in two contests (1.10.0, 1.13.1). Proposal: render that line from the brief's hard constraints, or omit it when the brief says no network.
- **The visual pass's load frame catches count-up intros mid-animation** (a figure read 148 and settled at 155): judge from a settled frame (~7 s).
- **Cost of the landing roster here:** opus@xhigh + sonnet@max reported $26.83 + $36.07, about 5x the @high seats of the earlier rounds; the onboarding round at sonnet@high + opus@high reported $3.17 + $10.88 and the owner took a sonnet@high variant. Quote the roster's cost before `init`.
- **A table of staged situations anchors every seat on its first row**: all six onboarding variants opened on the same Task. Shuffle or unorder such lists in `data/`.
- **When the owner's verdict is "a layer on top of the app, not a separate experience"**, the winner's rebuilt app panes are evidence, not code: port only its chrome under `style-contract.py` (0 deviations on 11 roles here; the container width and the ring's target recorded as owner-accepted) and drive the real screens. The contract caught a line-height drift (1.3 vs 1.45) and an auto-focus ring.

## 1.15.0 - 2026-11-10 - gravitone (ya-sketch-risk: `--ideas`, 20 comedy sketch ideas per seat, owner review)

- First `--ideas` run: codex gpt-6.1-sol@high, claude opus-5-5@high, claude fable@medium. 3/3 delivered 20 rows and 60 images each through `codex-draw.mjs`, 0 refused prompts, 0 failed images. Wall 79 / 44 / 46 min; reported cost $3.25 (Opus), $6.13 (Fable), none for Codex. The slot cap (6) held three seats drawing at once with no plan limit hit.
- The UI layout's `.replace` of `## The idea` is harmless here, but collect reads a board's concept name from its first heading and showed `Notes` for two seats: an ideas board has no concept name; owner verdict pending, field effectiveness not yet measured.
- Follow-up, same day, five `--ideas` rounds on comedy sketches: rounds 1-3 (generic premises, then a machine-ruled world, then a researched brief with ten illustrated styles) were rejected whole - "blunt and basic", explanations of why it is funny "pathetic and cringe", illustrated looks "fit a book drawing or static frames". Round 4 (men 20-40, brutal and raw, photoreal keyframes shot as a named kind of footage, write 40 premises and cut to 10) kept 15/30; round 5 (iconic scenes recast with robots, one robot-only rule breaking the dramatic beat, photoreal) kept 13/30. What moved the needle was the owner narrowing the audience and register and a look built as video keyframes, not more procedure. A "why it's funny" field made model-written ideas worse: replace it with one dated, linked comparable.

## 1.15.0 - 2026-11-17 - plumbline (Plumbline Desk, landing preset, sonnet-5.5@max + opus-5.5@xhigh)
- The host chose `--landing` for a working tool page (five tools, a chat panel). Its bar (visually dominant, nested layers, custom illustration) pushed five of six variants into showing every tool and result on one screen; the owner rejected them as "creativity winning over practical use" and chose the host-ranked 4th of 6 (B/3), the calmest, because it split content into focused views. A tool surface is not a landing page: use the standard UI brief, or say in the brief that each task gets its own view.
- The host visual pass ranked by wow first and agreed with the owner on nothing above 4th place. For a tool surface, score balance and buildability before wow, and name the variant a team can extend, not only the most striking one.

## 1.15.0 - 2026-12-28 - ai-registry

Text review of the method and instrument against 41 run records and the 23 blocks above. No contest was run and no seat was called; 1.17.0 has no field run yet.

- **Runs stop short because the owner's decision is a separate sitting, and the method never said so.** Of 41 recorded runs, 30 ended `partial` or `parked`, most of them with the variants delivered and "awaiting owner verdict". Step 7 now treats that as the normal end: a packet the owner can answer in one message, the command for each answer, and `parked`. `status` without an id lists what still waits, and step 0 settles it first.
- **Redaction damaged the entries it was meant to blind.** Replayed read-only over the 38 past contests that had hits and still have files: the old rule made 1,168 replacements, 118 of them in code positions, and none was a signature. The new rule keeps words the brief or the data use, except where a seat signs. It makes 279 and 3. The rest are vendor names nobody staged; `--keep-names` covers a brief about vendors.
- **`init` never read the project overlay.** The vault, seats and taste a project had written down were ignored, and hosts retyped them or lost them. It now reads them and prints where each value came from.
- **Hosts patched every `PARTICIPANT.md` by hand for reports, offline briefs and fusions.** These are now `--report`, `--offline` and `fuse`.
- **The visual pass photographed the load state twice.** `--drive` takes each variant to the states the brief names and says which step it could not reach.
- **Ledger credit follows the variant a pattern came from**, and a corrected verdict takes its old evidence back.
- **Watch in the next runs:** whether hosts write drive files at all, whether a vendor word kept as subject matter ever gives a seat away, and whether the shorter body loses a landing or panel rule that was only useful in place.
