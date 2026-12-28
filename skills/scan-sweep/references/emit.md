# Emit and hand off: what leaves the session, and where it goes

Read when the first round closes, before the session ends, and for `--handoff` and `--ideas-only`.
§9 is the outbox (every round), §9.1 is Approvals (once, last).

## The outbox: one JSON object per line

File: overlay `memoryOutbox`, default `.personas/memory-outbox.jsonl`. Only the app drains it, and it
deletes the file on ingest. Ingest stops at **200 lines, 512 KB and 30 finding lines per pass**.

**Built** (a progress node, so it never lands in the backlog as open work):

```json
{"type":"node","kind":"progress","skill":"scan-<lens-key>","context":"<context>","title":"Fixed: <title>","body":"<sha>; <one-line gist>"}
{"type":"node","kind":"progress","skill":"scan-<lens-key>","context":"<context>","title":"Fixed (A/B): <title>","body":"<merge sha>; before <..> -> after <..>; seeded red; worker <model>"}
```

**Each round** (one coverage node and one round node, not one node per lens: a wave of per-lens nodes is
about 180 lines and fills the file by itself). Render the coverage body from `coverage.jsonl`, never from
memory: lenses that read something with their finding count, clean ones with what they checked, cut to
one line. Lenses with no surface are left out.

```json
{"type":"node","kind":"progress","skill":"scan-sweep","context":"<context>","title":"Sweep coverage: <context>","body":"<k> lenses read; error-handler 2 (src/a.ts, src/b.ts); copy-auditor 0 (checked: 14 strings in src/ui/); ..."}
{"type":"node","kind":"progress","skill":"scan-sweep","context":"<context>","title":"Sweep of <context>","body":"<n> lenses; <built> built, <open> backlogged, <e> escalations, <l> leads"}
```

**Escalation**, at most one per lens, only when that lens found something critical (impact 8 or more) or
3 real findings in this context:

```json
{"type":"escalation","skill":"scan-sweep","lens":"<lens-key>","context":"<context>","reason":"<<=120 chars: what a deep pass should chase>"}
```

**When the file is short of room**, fold the round's `Fixed:` lines into the body of its round node, one
sha and title each. If even that does not fit, stop at the cap and list in the report what did not fit
and that it is unrecorded. A line dropped in silence is worse than a finding never made, because the
ledger will still claim the context was swept.

**Finding lines** go to the outbox only when the hand-off below is off (overlay `handoff: off`), ranked
band first and by score inside it. Otherwise findings wait for §9.1 in the run directory.

## The finding card on the wire

The same object is an outbox finding line and a hand-off card.

```json
{"type":"finding","skill":"scan-sweep","lens":"<lens-key>","context":"<context>","title":"<title>","body":"## Summary\n...\n\n## Description\n...\n\n## Flow\n- ...\n\n## Expected impact\n...\n\n## Evaluation\nClaim: performance - ...\nBefore: ...\nAfter: ...\nMethod: probe - ...\nResult: better\nGate: none","evidence":"<code block or file:line list: the proof, not the prose>","size":"S|M|L","effort":3,"impact":7,"impact_why":"<<=200 chars>","risk":2,"confidence":"low|medium|high","category":"technical|product","score":51.7,"score_parts":{"impact":7,"confidence_w":0.95,"effort_div":1.222,"risk_factor":0.95,"formula":"scan-score/1"},"band":"ranked|reserve","mvp":true,"mvp_rule":"top-score|override","mvp_why":"<only with override>","predicted_verdict":"accept|reject|defer","predicted_why":"<<=300 chars, the precedent quoted>","predicted_by":"scan-sweep@<version>:<model>","proof":{"metric":"...","method":"gate","unit":"...","before":"...","after":"...","verdict":"better|not-better|inconclusive","control":"red|absent","base_sha":"...","head_sha":"..."},"result":"better|not-better|unmeasurable","method":"gate|test-only|probe|experiment|simulation","gate":"none|contract|policy-tighten|policy-loosen|irreversible|architecture|direction","lane":"B|C","disposition":"backlog|carry|reverted","sweep_run_id":"<run id>","subject_key":"symbol:<name>|test:<path>|file:<path>","note":"<run remark, filed into reasoning>","auto_decide":false}
```

- `body` is SKILL.md §4.10's five sections, newline-escaped. Any other shape is rejected at review.
- `result`, `method` and `gate` repeat the Evaluation as fields, so a consumer routes without parsing prose.
- `score`, `score_parts`, `band`, `mvp*` and `auto_decide` are what `rank.mjs` left. Never type them.
- An unknown value is left out. `proof` appears only on something that was built.

## The register row

Whenever findings end up anywhere but Approvals or the outbox (an `--ideas-only` file, a wave that stopped
early, a hand-off still owed), append or update one line in the register (overlay `openBacklogs`):

```json
{"id":"<strategy>-<date>","at":"<ISO-8601>","strategy":"stabilize|develop|optimize","path":"<repo-relative path>","total":<n>,"emitted":<n>,"built":<n>,"declined":<n>,"descoped":<n>,"open":<n>,"status":"open|closed","note":"<<=160 chars: what is left and who it waits on>"}
```

`open` at zero, or the operator declining the rest, sets `status: "closed"` with the reason in `note`. Rows
are never deleted.

## 9.1 Hand-off to Approvals: the session's last act

Personas Approvals is the one place the operator decides. A finding left in a repo file has been saved, not
decided, so every open item goes there before the session reports done.

**What goes.** Lane C cards. Lane B items the run did not drain, including `unmeasurable` ones (name the
instrument the worker could not build). Carries the run did not reach. Every `band: reserve` finding. While
the run can still drain a Lane B item, it stays out.

**What does not go.** Built items and `not-better` rejections.

**Three cases with their own shape:**

| Case | How it is written |
| --- | --- |
| A carry the run did not reach | As it stands, `disposition: "carry"`. The script converts it to Lane B and counts it under `converted`. Never convert by hand. |
| A Lane B item found AND built inside this wave (it never had an idea id) | With its `proof` and `ab_result`: the worker return plus the director's `merge` (and `superseded_by`, `commit` or `remainder` where the verdict needs them). The script files it, then posts the outcome. Copy the result row's `outcome_posted` into the ab ledger; `n` keeps the exit at 1. An in-run `not-better` is not filed; its ledger row says `outcome_posted: "n/a"`. |
| Built, then reverted | `disposition: "reverted"` with its `proof` (`head_sha` = the reverted commit), `result` as measured, and the revert sha plus the reason in Description, so the next round can cherry-pick. Without a proof the script refuses it. |

**Steps.**

1. Write the cards, one object per line with `lane` and `"source":"<register id>"`, to
   `.claude/scan-sweep/handoff-<run id>.jsonl`. Convert cards from another shape (a follow-up table, a
   `lanes.jsonl` row) first: keep `title`, put the rest in `body`, and leave an unknown scale out rather
   than invent one. An item without a scale files unscored.
2. Run it. Use `--dry-run` first when the operator is present and there are more than 50 cards, and
   `--register` only when the repo is not yet a Personas project and the operator agreed to it.

   ```
   node ${CLAUDE_SKILL_DIR}/scripts/approvals.mjs --file <that file> --repo <repo root> \
     --run-id <run id> --out <that file>.results.jsonl
   ```

3. Read each card's answer: `created`, `deduped`, `rated`, `near_duplicate` or `invalid`.
   - `deduped` onto a **rejected** row is a human "no" that already exists. Report it; never `--force` it.
   - **`near_duplicate` is not filed.** The door returned another item (`duplicateOf`) it found similar. Read
     the pair. Same finding: drop the card. Different: re-run with `--force <fp|id|slug,...>` for exactly
     those cards. Matches at 0.5 to 0.7 similarity are usually unrelated.
   - `invalid` (a value off its scale) stays owed.
4. Act on the exit code:

   | Exit | Meaning | Do |
   | --- | --- | --- |
   | 0 | Every card landed. This includes **the app being down**: the cards were queued durably and the row outcome is `queued`. | Delete the hand-off file and every source file all of whose cards landed. A source that is also a ledger is kept, and its handed rows get `"status":"handed_off"`. Set the register row `closed` (`handed to Approvals <date>: <n> created, <m> deduped`, or `<n> queued`). Commit deletions of tracked files. |
   | 1 | Some cards are owed. | Delete only the sources whose cards all landed. Name the rest; their row stays open. |
   | 3 | No app and no durable queue (the registry's `personas-door.mjs` was not found, or `--no-spool`). | Delete nothing. Row stays `open`, `note: "hand-off owed: <reason>"`. |
   | 4 | The repo is not registered. | As 3. |

   Queued cards are filed by `node <registry>/scripts/personas-door.mjs sync` once the app runs; one that turns out to be a
   near-duplicate then stays in the queue as held. Say in the report how many are queued: they are safe, and nobody
   has seen them yet.
5. The closing report leads with this line:
   `Approvals: <n> filed (<c> created, <d> deduped, <r> already rejected, <m> machine-decided at L<level> - 24 h veto, <v> carry -> Lane B, <o> outcomes posted, <s> queued) - <k> owed (<q> near-duplicate)`.

`--handoff` runs this section alone over every open backlog §0 found, oldest first, and scans nothing.
