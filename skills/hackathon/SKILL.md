---
name: hackathon
description: "Time-boxed, owner-judged hackathon between CLI agent seats (claude, codex, grok, agy, muse) on a BROAD track in a real repository. Use when the owner knows the area but not the feature - 'make audio usable for non-musicians', not 'build this panel' - and wants several minds to find the projects and race to build them against a clock. The host frames the track and scouts a dossier; ideator seats each propose 10 grounded projects; the owner shortlists 2-4 on a blind board; one seat builds each in its own git worktree (default 5 h: baseline first, then mastery); the owner judges the running demos: one winner, or a fusion handed to a design loop. For three variants of one idea already named use /contest. --cloud runs it overnight on a credit API key, --sprints paces it. Invoke /hackathon \"<area>\" [--hours 5] [--ideators specs] or /hackathon preflight|init|ideate|board|shortlist|prepare|run|status|collect|verdict|wrap <id>."
category: workflow
memory: vault
version: 1.3.0
tags: hackathon, multi-model, time-boxed, ideation, prototyping, worktree, owner-judged, vault
argument-hint: "\"<area>\" [--cloud] [--hours 5] [--sprints] [--ideators engine:model@effort,...] | preflight|init|ideate|board|shortlist|prepare|run|status|collect|verdict|wrap <id>"
---

# Hackathon - a broad track, a wall clock, an owner who judges

> A contest answers a question the owner already asked: build this thing, three ways. A hackathon
> answers the question before that one: **what is worth building in this area at all?** Several minds
> propose projects grounded in the real code, the owner shortlists the few that excite them, and each
> one is raced against a clock by one seat, in a real worktree. The owner opens the running demos and
> decides. The vault remembers which seat had the ideas and which one landed them.

Everything mechanical runs through one file-backed instrument, `<skill>/scripts/hackathon.mjs` (Node,
builtins only; `<skill>` is `${CLAUDE_SKILL_DIR}`). Run it from the consuming repo's root. The arena is
`.hackathon/arena/<id>/`; keep `.hackathon/` git-ignored. Every step is idempotent: a killed session
resumes by re-running the same command. The engines are /contest's (`../contest/scripts/lib/`), so that
skill must be installed beside this one.

## When to run it, and when not

| The owner can say | Run |
|---|---|
| the area and who it is for, but not the feature | this |
| the feature, but not its shape | `/contest`: variants of one idea, in isolated prototypes |
| the feature and its shape | neither: build it |

It costs hours of machine time, one build seat per entry for the whole clock, and the owner's evening
to judge. Say so before the first seat runs.

## Roles

- **Host** - the session running this skill. Frames the track with the owner, scouts the dossier, runs
  the instrument, clusters the board, prepares the judging pack, writes the vault. The host never
  builds an entry and never ranks the field unless asked.
- **Ideators** - pre-round seats, `engine:model@effort[#label]`; engines `claude`, `codex`, `grok`, `agy`
  (Gemini) and `muse` (Meta). Default `claude:claude-opus-5-5@high,claude:claude-sonnet-5-5@high`. Each
  reads the code in its own detached worktree and writes nothing but its ideas.
- **Builders** - one seat per shortlisted project: by default the seat that proposed it, at the build
  effort (default `xhigh`; agy runs it as `high`). The owner may reassign any project at shortlist.
- **Owner** - the person. Approves the track, shortlists the ideas, and is always the final judge. Their
  words go into the vault verbatim.

The full form walks steps 0-8 with two owner stops (track, shortlist) and one at the end (verdict).

**`--cloud`, a credit night:** the same hackathon run overnight and paid by a time-limited API key, with
the owner's subscription taking over when the key is spent. Read
`<skill>/references/credit-night.md` before step 0: it replaces step 1's questions, and it holds the
key's rules, the detached launch and the morning record. "Cloud" names the money. The builders run on
this machine, which must stay awake until the deadline.

## 0. Overlay, open runs, machine

Read the project overlay (below) when it exists; when defaults are in force, say so in the opening
line. Then:

- **Settle what is open.** `status` without an id lists every hackathon in this arena. One without a
  verdict is waiting for the owner: name it and offer to record the decision (step 7) first.
- **`git fetch`, and build from the remote's base** (`--base origin/<branch>`) when the local branch is
  behind. Worktrees fork from a commit, so the operator's checkout and its foreign edits are never
  touched; disk, ports and memory are still shared.
- **Probe every seat you will use** with a one-line prompt. One that fails is reported and skipped,
  never silently replaced.
- **Size the machine:** `node <skill>/scripts/hackathon.mjs preflight [--seats <specs>] [--entries N]`
  checks free memory against `entries x 3 GB + 4 GB`, resolves each CLI, shows the effort a seat really
  runs at, and warns when this session's background shells can be reaped. **Exit 3 means short: stop
  and ask the owner.** Another session's native build on the same box counts too; one took the first
  run's memory, and the reaper killed the run mid-clock.
- **Check each seat's allowance and tell the owner.** The instrument cannot read vendor quotas, so ask
  each CLI. A build seat runs for hours at `xhigh`: one that showed 32% of its week left hit its limit
  after 2 h 26 min.

## 1. Frame the track - with the owner, before any seat runs

The track is the only thing every seat reads, so it is the hackathon's whole design. Help the owner
write `TRACK.md` with one wave of questions (AskUserQuestion, at most four):

1. **The area**, in the owner's words, kept verbatim, and who it is for.
2. **The surfaces allowed**: headless service, UI, or both. Each project may choose within these.
3. **The hard walls**: spend, data, privacy, repo laws, what must not break. When the result has to
   satisfy an outside rule (a prize's requirement, a store's policy), each one is a line here.
4. **What winning looks like to the owner**: the moment a user should have, not a feature list.

**Keep the track broad.** It names an area, a user and a feeling, never a feature, an example project or
a layout: every example comes back as several seats' first idea. An example in the owner's own words
stays, because the words are theirs. Never add the host's. The owner approves the final `TRACK.md`
before the pre-round.

Then **scout the dossier**: one read-only scout (or more) over the area, written to `DOSSIER.md`. It
covers what exists **and runs** today (UI traced to a mount point, services to a caller), what a user
experiences end to end, the seams, the material a demo can use without spending, the repo laws a
builder must obey, and the gates. Every claim gets a `path:line`. End it with "facts a seat must not
get wrong". The dossier describes; it never proposes.

## 2. Init

```
node <skill>/scripts/hackathon.mjs init --id <slug> --title "<title>" --track TRACK.md --dossier DOSSIER.md \
  [--repo <path>] [--base origin/main] [--ideators <specs>] [--ideas 10] [--hours 5] [--sprints] \
  [--build-effort xhigh] [--base-port 3300] [--setup "<cmd>"]... [--gate "<cmd>"]...
```

`--setup` commands run in every entry worktree **before** its clock starts, so no seat spends hackathon
time on an install. `--gate` commands run on every branch at collect. Both default to the overlay's
`## Setup` and `## Gates`.

**Choose the clock from the work, not from the night.** In the first run the baselines
landed 13 to 35 minutes in; in another, three builders on an 8.6 h clock stopped after 75 to 96 minutes
with nothing left inside the walls. A long clock is worth its hours only when the ideas have a deep mastery
path that needs no spend and no read-only repository; otherwise shorten it, or widen the packs. On a
long clock, `--baseline-frac` below 0.35 is a fair choice.

## 3. Pre-round - ideate, board, shortlist

```
node <skill>/scripts/hackathon.mjs ideate --id <slug> [--only <seat>] [--timeout-min 30]
node <skill>/scripts/hackathon.mjs board  --id <slug> [--clusters clusters.json]
```

Every ideator runs concurrently in its own worktree and writes N ideas: a pitch, a user moment, the
non-obvious insight, the surface, a baseline, a mastery path, stretch features, grounding in named files,
and risks. An idea missing from the file is recovered from the seat's final message. A seat that failed
can be fed by hand: `ideate --from <file> --only <seatId>`.

**Before the board, read every idea and cluster near-duplicates** into `clusters.json`
(`{"clusters":[{"name","note","ideas":["A3","C7"]}]}`). Name each cluster by the bet, not the feature.
When two seats proposed one idea, that agreement is a signal; say it in the note. Check the sharpest
premises against the code: an idea grounded in a file that does not exist, or a feature that already
ships, gets a one-line note. It does not get deleted. `board` writes `board.html`, blind: ideas carry
seat letters (`A1`..`A10`) and no seat names.

**Show the owner the board and ask for the shortlist**: the page path, a three-line digest per cluster,
and the premises you flagged. Recommend only if asked; the owner's taste is the measurement. They answer
with ids, optionally a note per pick and a reassignment:

```
node <skill>/scripts/hackathon.mjs shortlist --id <slug> --pick C7,A3,B1 \
  [--assign B1=claude:claude-opus-5-5@xhigh] [--note "<owner words>"]
```

**When the picks outnumber the build seats**, read `<skill>/references/packs.md` and offer packs: several
picks fused into one entry per seat. Do not ask the owner to drop ideas they liked.

`shortlist` reveals the seats on `board-revealed.html`, makes one entry per pick or pack, and writes the
per-seat ledger. Size the field again before you go on: N entries mean N seats for the whole clock, N
worktrees with installed dependencies, and N dev-server ports.

## 4. Prepare

```
node <skill>/scripts/hackathon.mjs prepare --id <slug> [--only e1] [--skip-setup]
```

Each entry gets a worktree on branch `hackathon/<id>/<entry>`, forked from the base, a port
(`base_port + n`), and a `.hackathon/` folder with the track, the dossier and the idea card, which git
never commits. Then the setup runs. Before the clock:

- **Read every setup log.** An entry whose install failed spends its hackathon repairing it.
- **Copy, never link, a directory that a build writes to.** A build once wrote 54 files through a
  junction into the operator's main checkout. Read-only assets may be linked.
- **Give an exclusive tool one lock.** When two entries need the same single-instance thing (an engine
  editor, a GPU, a device), put a small acquire/release command where all can reach it, with a time
  limit, and name it in the overlay's `## Repo law` so every brief carries it.

## 5. Run - the clock

```
node <skill>/scripts/hackathon.mjs run --id <slug> [--only e1] [--sprints] [--dry-run]
```

**Run `--dry-run` first**: it prints each entry's planned session and its command, renders the brief, and
spawns nothing. Read one brief. Then start the real run, which blocks for the whole clock, **out of the
reaper's reach**: detached (`Start-Process`, `nohup`, `setsid`), or from a session started with
`CLAUDE_CODE_DISABLE_BG_SHELL_PRESSURE_REAP=1`. A plain background shell dies with every seat under it
when the machine runs short. `run` exits 3 when memory is short; `--ignore-ram` overrides that.

The brief sets the rule this skill exists for: **baseline by `started + 35%`, running end to end on real
code paths, committed as `baseline:`; then master it; features only when the core feels finished; commit
often, because the hard stop kills the process.** Each entry keeps `HACKLOG.md` (decisions as they
happen) and `DEMO.md` (run it, show me, real vs stubbed). After every session the instrument commits
what is dirty, records the sha and copies both files into the arena.

- **Long (default)** - one session to the deadline, continued or resumed to the same deadline when it
  ends early. It measures a seat's own pacing.
- **`--sprints`** - the host paces: a baseline sprint, then fresh sessions of `sprint_min`. It measures
  discipline under checkpoints.

**While the clock runs**, check `status --id <slug>` every 45-60 minutes on a 5 h run and give the owner
one line per entry. Don't steer the seats: that turns a hackathon into pair programming and voids the
comparison. The exceptions are a seat that has touched the operator's real store, spent money, or is
writing outside its worktree. Stop that entry (kill its seat) and tell the owner.

When an entry shows `interrupted`, `seat-limit`, or done with much of its clock unused, or when the host
itself died, read `<skill>/references/run-recovery.md` before you re-run anything. A seat limit is never
retried in a loop.

## 6. Collect and the judging pack

```
node <skill>/scripts/hackathon.mjs collect --id <slug> [--skip-gates]
```

Per entry: the diff against the base, the gates run on its worktree, DEMO and HACKLOG, the session
table and any screenshots under `<arena>/visual/<entry>-*.png`, all in `judging.html`. It also states
three facts the owner cannot see in a demo: when the `baseline:` commit landed against its deadline, how
much of the clock was used, and **which local files the DEMO needs that no branch carries**. Copy those
files along when an entry is absorbed or built on.

**Then run the demo pass, before the owner looks.** Read `<skill>/references/demo-pass.md` first, or hand
it to a subagent as its brief. Every DEMO step gets PASS, PARTIAL or FAIL from a fresh shell; every
headline claim gets its mechanism named from the code (a model call, a rule table, a fixture). What
fails is a finding the owner must see. It is not something the host repairs.

## 7. Verdict - the owner decides

Check that nothing from the demo pass still holds an entry port. Then present each entry in a few lines:
the project, the builder seat, what runs and what did not, the mechanism behind its headline, gates,
baseline time and clock used, and the two or three things that stand out. Give a recommendation only if
the owner asks. If the owner is away, the run ends here: log it as `parked`, name the pack's path and the
command that records each answer, and stop.

```
node <skill>/scripts/hackathon.mjs verdict --id <slug> --winner e2 [--runner-up e1] --note "<owner words>"
node <skill>/scripts/hackathon.mjs verdict --id <slug> --fuse "e1=base,e2=absorb,e3=defer,e4=drop" \
  [--followup "spark <slug>"] --note "<owner words>"
node <skill>/scripts/hackathon.mjs verdict --id <slug> --close "<reason>" --note "<owner words>"
```

**A fusion is a real outcome**; the first two verdicts were both fusions. Give every entry one
disposition: `base` (the follow-up builds on it; the ledger credits the win), `absorb` (parts of it fold
into the base), `defer` (kept for a later package; its branch is enough) or `drop`. When the owner left
an entry out, ask, or record it as `drop`. Hand the composed scope to `/spark` or the repo's design loop
with the owner's words and the judging pack as its sources; don't start that design inside this run.
Write `--followup "spark <slug>"` without a leading slash, which Git Bash turns into a Windows path.

The verdict writes the vault note, the index and the per-seat ledger of ideas proposed, shortlisted,
built and won. **Record it in the same turn the owner gives it.** A winner named only in conversation
does not exist for the next session.

**The winner is a branch, not a merge.** Landing it goes through the repo's normal review: a PR, or a
pass that reads the diff against the repo's laws. Never merge it inside this run. When a UI winner will
be rebuilt rather than merged, hold the rebuild to /contest's `references/promotion.md` and
`port-quality.md`.

## 8. Wrap

```
node <skill>/scripts/hackathon.mjs wrap --id <slug>            # dry run
node <skill>/scripts/hackathon.mjs wrap --id <slug> --apply [--release-kept]
```

This removes the worktrees no follow-up builds from, without following links (never a bare
`git worktree remove` on Windows: it follows `node_modules` links into the primary checkout). It keeps
the winner's worktree, or a fusion's `base` and `absorb` worktrees, until `--release-kept`. Branches are
never deleted; they are the audit record. It refuses to run before a winner, a fusion or a close is
recorded. When a follow-up still reads an entry's tree, wrap after it has.

## Project overlay

`.claude/hackathon/config.md` in the consuming repo (tracked); the skill runs without it. It holds the
vault, arena, seats, clock and ports, and the sections `## Setup`, `## Gates`, `## Repo law` and
`## Taste`. Read `<skill>/references/overlay.md` before you write or change one: it has every key and
its default.

## Invariants

- The owner's track is kept verbatim. The host frames and scouts but never narrows it into a feature.
- No seat sees another seat's ideas or code during the hackathon. The board is blind until the shortlist.
- Every entry builds in its own worktree from one base commit. Seats never push, never switch branches,
  never touch the operator's store or checkout.
- The clock is measured by the instrument, never by a seat's reckoning, and the deadline is the same for
  every session of an entry.
- The owner's verdict is the only verdict. The host's demo pass is evidence for it.
- The machine is shared. Leave no server running after a step that started it.

---

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill hackathon --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"hackathon","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
