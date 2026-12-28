# Lessons - onboarding

## 0.2.0 - 2026-08-25 - kp
- Promoted from kp's project-local skill (v0.2.0) to the registry lane as generic v0.3.0. The engine that survived unchanged: the mode question (developer laptop / team self-host / just evaluating), the probe-and-report-as-a-table discipline (including the Claude CLI presence + logged-in smoke `claude -p "say ok"`), the env-file hard rules (merged never overwritten, secrets written but never echoed, "not configured" is a real outcome, any group answerable "later"), boot-verify with read-the-real-port discipline, and the closing capability matrix that must never out-promise the app's own UI.
- Everything project-specific moved to a per-repo overlay at `.claude/onboarding/config.md`: kp's python/jobfit probe and `schemas:gen` toolchain proof, the Gemini/CV-extraction group, both voice planes (ElevenLabs conversation provider + the TTS engines with their language limits), the `setup-eleven-agent.mjs` helper, comms/calendar/observability/security/billing groups, KP_* variable names, the team-mode absolute-DB-path rule, verify URLs, and the matrix row list. The overlay contract distilled kp's group table into typed fields: unlocks / keys / options / verify / without / helper.
- The three-state honesty vocabulary was made explicit in the contract: each group's `without` field must declare exactly one of `fallback:` (degraded, still runs), `hidden:` (removes itself by design), or `hard-required:` (fails loudly naming the variable). In kp v0.2.0 this was implicit per group (comms degraded, voice hid, CV analysis hard-failed) and easy to get wrong when adapting.
- kp's own "Portability note" had proposed a JSON manifest (`onboarding.capabilities.json`); the lane's existing overlay convention (markdown `config.md` with YAML scalars + `##` sections, as `perfect` and `ship-loop` use) won instead, so overlay authors write one format across skills.
- Added a rule kp never needed but the lane demands: no machine-absolute paths in anything the skill writes; overlay-declared absolute-path variables are derived from the repo's location at run time, with the reason stated.

## 0.4.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 0.6.2 - 2026-12-28 - ai-registry

- Text review for 0.7.0. No onboarding was run; the evidence is the text and three overlays in consumer repos.
- Nothing checked that git ignores the env file before a secret was written to it. Step 3 now stops when the file is tracked or not ignored.
- Nothing said what to do when the app does not boot, or whether to leave the server running. Step 4 now covers both.
- Two of the three consumer repos have their own doctor or preflight script. Its verdict now wins over the skill's probes.
- The overlay section table moved to references/overlay.md; it is needed only to draft an overlay or to find a missing default.
