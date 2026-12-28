# Cycle contract — the wire shapes

The loop writes these shapes and the app reads them. They were compared with the consuming app's
own types on 2026-12-28; four fields here had drifted (`media`, `log`, `lease`, `judge_agreement`)
and were corrected to what the app reads. **Before writing a manifest, open the app's type file
and compare again**: a field that differs makes the gate render `undefined`. Neither side renames a
field alone. The manifest is the only state; everything on disk is addressed from it.

## Types

```ts
type CycleStatus =
  | "planning"       // Phase 3 in progress; recipes and roster being written
  | "generating"     // Phase 4; the runner is producing pairs
  | "judging"        // Phase 5; picks being collected
  | "awaiting-gate"  // Phase 6; parked for the human in the app
  | "committed"      // the human gated it and the tab's commit ran (destructive)
  | "failed";        // the runner did not deliver a judgeable set; the log says why

interface MediaRef {
  file: string;            // path relative to the cycle directory
  poster?: string;         // videos ALWAYS carry one; judges and the tab read stills
  kind: "image" | "video";
  deleted?: boolean;       // true after a destructive commit removed the bytes
}

interface PairResult {
  id: string;
  scene: string;           // roster scene id (reused from pipeline/foundry/plans/)
  seed: number;            // the SAME seed produced both arms - the control
  baseline: MediaRef;
  challenger: MediaRef;
  judge_pick: "baseline" | "challenger" | "tie";  // the chokepoint judge
  reason: string;          // ONE reason, one sentence - never a score
                           // the app requires both: when the declared judge is missing, a fresh
                           // subagent that sees both images makes this pick, and the log says so
  gemini_pick?: "baseline" | "challenger" | "tie"; // the joint judge, while both run
  gemini_model?: string;   // the model that made the pick; a retry can change it per pair
  gemini_reason?: string;
  gemini_error?: string;   // the call failed: an outage, never a pick and never a tie
}

interface Improvement {
  id: string;
  technique: string;       // the injected technique, by name
  subject: string;         // registry subject slug (media-generation bundle)
  claim: string;           // falsifiable: "when X, do Y, because Z"
  standard: string;        // "<subject>/<technique>" or "none"
  pairs: PairResult[];
  challenger_recipe: string;
  baseline_recipe: string; // the incumbent, read from the live prompt surface
  thumbnail?: string;      // the pair image the tab shows; survives commit if approved
}

interface CycleManifest {
  version: 1;
  id: string;              // <cycle-id>, the directory name
  at: string;              // ISO timestamp of creation
  dimension: string;       // the ONE dimension this cycle trains
  subject: string;
  status: CycleStatus;
  media: "image" | "video";
  stack?: string;          // which declared stack rendered it; never two stacks in one cycle
  improvements: Improvement[];   // 1-2 per cycle
  judge_agreement?: { chokepoint_vs_human?: number; gemini_vs_human?: number };  // written after the gate
  lease?: { owner: "app" | "cli"; at: string };  // who is driving; not yours if held
  fail_streak: number;     // consecutive runner failures; breaker at 3 -> "failed"
  costUsd?: number;
  log: { at: string; msg: string }[];   // append-only, human-readable cycle history
}

type TrainingVerdicts = Record<string /* improvementId */, "approve" | "reject" | null>;

interface TrainingLedgerRow {
  cycle: string;           // cycle id
  dimension: string;
  subject: string;
  technique: string;
  human: "approve" | "reject";
  verdict: "better" | "not-better" | "unmeasurable";  // closed vocabulary
  judge_pick_rate: number; // challenger picks / pairs, chokepoint judge
  gemini_agreement?: number;
  thumb?: string;          // pipeline/foundry/training/thumbs/<cycle>--<improvement>.<ext>
  judge_agreement?: { chokepoint_vs_human: number; gemini_vs_human?: number };
  human_pick_rate?: number;  // share of blind-picked pairs where the human chose the challenger
  pairs_n?: number;          // pairs picked blind; under 4 the app records "unmeasurable"
  basis?: "blind" | "anchored";  // anchored: decided with the judges' picks in view
  reflected: false | string; // false until Phase 0 lands the edit; then the sha
  at: string;              // ISO timestamp of the human verdict
}
```

A newer ledger row (`schema: 2`) replaces `reflected` with `reflection?: { sha, branch }` and adds
`pins: { surface, pattern }[]`: the prompt file and the text that must still be in it. Read both
shapes; write the one the app's writer uses. A row without a human verdict is never written.

## Directory tree

```
foundry-out/training/<cycle-id>/
  cycle.json        the manifest (the only state)
  verdicts.json     TrainingVerdicts, written by the app tab as the human gates
  blind.json        the human's blind A/B picks, written by the app; never read it before judging
  compare.html      the page tools/cycle-page.mjs writes
  pairs/**          generated media, both arms, seed-matched; posters beside videos
```

`foundry-out/` is untracked run output. The two tracked artifacts live under
`pipeline/foundry/`: `training-ledger.json` (the cross-machine sync channel)
and `training/thumbs/` (one image per approved improvement).

## Commit semantics (the tab's commit is destructive)

When the human commits a gated cycle in the app:

- the approved improvement's `thumbnail` is copied to
  `pipeline/foundry/training/thumbs/<cycle>--<improvement>.<ext>` — that one
  tracked file is ALL the media that survives;
- the pairs of every **decided** improvement, approved or rejected, are deleted
  (`MediaRef.deleted: true`). Only a person's commit does this, never the loop and never a score;
- **undecided media is preserved** — `null` in `TrainingVerdicts` means nobody
  decided, and nobody's media is destroyed by indecision;
- one `TrainingLedgerRow` per decided improvement is appended to
  `training-ledger.json` with `reflected: false`;
- the cycle's `status` moves to `"committed"`.

Phase 0 of a later cycle — on any machine that pulls the ledger — is what turns
`reflected: false` into `reflected: <sha>`.
