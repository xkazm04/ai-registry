# Init - the first run, and the note schemas

Read this when `Perfect.md` is missing, or before writing a kind of note the vault has no example of.

## Steps

1. Scaffold the vault folders. If the repo has no overlay, write `.claude/perfect/config.md` from the
   shape below with what you **detected in this repo** (gates, base branch, Class B and C), never with
   another project's lists. If a `$VAULT/<vault_subdir>/config.md` from an older version exists and the
   repo overlay does not, move it and say so. A claim in the repo's docs that the overlay path cannot
   be written is tested with a write, not believed.
2. No context map: build a provisional one from the top-level source folders (one context per folder,
   `file_paths` filled) and mark the queue provisional.
3. Score every context 0-10 for **opportunity** = user reach x headroom x strategic fit (the overlay's
   `## Opportunity arcs` plus memory). Do not deep-read code yet. Score headroom low where memory says
   the area is already polished: distance makes gaps look bigger. Write the ranked queue into
   `Perfect.md` with the cursor on top.
4. Write the session note and go straight into Phase P.

**When the user aims the loop at something other than the product** (the dev and test toolchain is the
proven case), shape the provisional map by that surface, put the product behind an out-of-scope wall in
`## Repo law`, and use the agents' own friction logs and "what blocked" notes as evidence. Every direction
then removes measured friction or makes one class of debt detectable, and every new guard is shown to
fail on a planted violation before it lands.

## Overlay shape

```yaml
---
product: "<product name>"
stack: "<one-line stack description>"
vault: ["<abs obsidian root>"]        # candidates, first existing wins; one per machine if roots differ
vault_subdir: Perfect                 # "" = the root itself
base_branch: main
wave_size: 3
lot_caps: {}                          # {rust: 2} when a shared target dir serialises
pool_target: 10
round_shape: pool                     # pool | round
cooldown_rounds: 2
commit_format: "feat(<context>): <title>"
context_map: context-map.json
active_runs_ledger: ""
locale_count: 1
---
```

Then the `##` sections named in SKILL.md, each a short list.

## Note schemas

`contexts/<name>.md`:

```markdown
---
name: <context-map name>        type: perfect/context
group: <group>                  category: ui|api|lib|logic|data|test|config
opportunity: <0-10>
last_proposed: <YYYY-MM-DD|never>   cooldown_until: <date|->
directions: ["[[<slug>]]", ...]
---
## Current state       (scout digest with file:line evidence, refreshed each pass)
## Direction history   (proposed / accepted / rejected and why)
## Shipped             (direction -> commit -> observed effect)
```

`directions/<slug>.md`:

```markdown
---
slug: <kebab, stable>           type: perfect/direction
context: "[[<context-name>]]"   lens: feature|ux|optimization|robustness|wildcard
status: proposed | accepted | building | shipped | failed | dropped | rejected
size: S|M|L
proposed: <date>  accepted: <date|->  shipped: <date|->  commit: <sha|->
---
## What & why            (the user value, one paragraph)
## Evidence              (file:line AND symbol)
## Acceptance criteria   (3-6 checkable bullets: the builder's contract and the review checklist)
## Risks / non-goals
## Build record          (report digest, verdict, gate results)
```

`sessions/<date>.md`: phases run, contexts covered, accept and reject tallies, outcomes with SHAs,
deltas, and `next: <the exact resumption instruction>`.
