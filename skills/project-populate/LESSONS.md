# Lessons - project-populate

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets.

## 1.0.0 - 2026-08-23 - ai-registry (ported from the personas repo)

- **A consumer's security fix is an upstream obligation the moment the skill is shared.**
  The Personas app closed an unauthenticated local-HTTP hole (an RCE chain and a prompt
  injection): the dev-tools bridge this skill drives now gates every request on a shared
  secret plus a Host allowlist, with the port AND token in `~/.personas/local-http.json`.
  The skill's own copy in that repo was updated in the same commit - but three other
  projects consume this skill from the registry, and their copy still told an agent to
  call the bridge bare. A bare call now returns 401, which reads as "Personas is down"
  and sends the run down the wrong branch entirely.
- The lesson is about direction, not content: **the fleet's copy is the one that has to
  move first**, because every consumer inherits from it. A fix applied only in the repo
  where the defect was found leaves every other adopter running the pre-fix method with
  no signal that anything changed. Ported here with a minor bump so the version compare
  tells adopters to update.

## 1.2.2 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.5.2 - 2026-12-28 - ai-registry

Text review against the app source (bridge handlers, scan lane, exporter), the one logged run and four vault sweeps. No field run behind it.

- **Age was the wrong gate.** The logged run got `skip` on a 7-day-old map that covered 167 of 527 files, and an incremental scan cannot reach files no scan ever mapped. Three exported fleet maps, two to five months old, cover 48%, 54% and 62% of today's tracked source. Phase 1 now gates on coverage too, with `scripts/map-coverage.mjs` as the instrument.
- **`dedupe-contexts` was documented as free on a clean map and it loses files.** It deletes same-named rows without merging their paths (still so in the app source). One sweep lost a 12-file module to it. The instrument marks which duplicates are safe.
- **Sweeps end with a set nobody can steer by** (65, 82 and 327 active KPIs), and two of them wrote "tier this" as the next step. The lane now ends with a headline tier of at most 10.
- **The simulation lane had no runner in two sweeps.** `/kpi-sim` is a separate skill; step 1 now checks for it before writing a snapshot.
- **Contradictions fixed:** waves of four against "the five"; "never decide a KPI" against `auto` mode; features "await review" though they land active; a map file that disagrees with the database called the authority; `kpi-sim` against `simulation` as the lane name; a vault root that said "first hit wins" and listed nothing to try.
- Added from the source: a declared map refuses the export, `not_found` means the app restarted, the 409 and 503 meanings. The exported files now have a commit step. A one-project scan plan that had been published in this directory is gone; partitions live in `Sweep.md`.
- The method is split by lane, so a contexts-only run loads that lane alone. The own body went from about 6,400 to 2,500 tokens.
