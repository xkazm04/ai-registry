---
layer: technique
type: technique
subject: gameplay-runtime-patterns
technique: one-result-per-playable-attempt
status: forged
laws: [one-authority-per-quantity, structural-proof-is-never-sufficient]
shared_with: []
use_when: [embedding a minigame or boss encounter in a campaign, a retry pays twice or brings back the old result screen, a callback can cancel a mission during its final tick, switching playable modes in one process]
---

# One result per playable attempt

A race awards a win on the tick the player leaves. A score listener returns
to the campaign, which starts a rematch. The original update then resumes
and pauses the new race to show the old win. This can happen on a single
thread. Every listener ran once and both races have the same mission name.

## Choose the boundary

Share the lifecycle as soon as two modes need the same rules for entry,
pause, retry and exit. Leave steering, card costs and combat timing with
the modes. A useful test of the split is whether adding a puzzle to a
racing game forces a new branch in the host's update loop.

1. Give each accepted start its own identity. The mission key selects
   content. The attempt identifies this particular play of that content.
   Validate the scenario before mounting a scene or capturing input.
2. Let one owner advance the attempt. A callback that requests another
   advance while a tick is open must either return or enqueue a later
   command. Never count that request as a second tick inside the first.
3. Choose the point at which a result becomes final. If reporting can
   invoke listeners, recheck after both the update and the report. An
   abandonment before that point cancels the pending score. A close after
   that point leaves the played result intact. Keep abandonment distinct
   from a defeat that the player actually played.
4. Save a snapshot of the result and mark it final before notifying
   observers. Subsequent reads return the same facts. Give observers
   copies of mutable collections. Keep scene references out of the result.
5. On return from a callback, compare the current attempt with the one
   that issued the call. Only the current owner may open a result screen
   or pause play. Resolve deferred focus against controls still mounted
   on the current screen.

## Try to break it

| Intervention | Observable result |
| --- | --- |
| Cancel from the scoring listener, then let the update announce victory | One cancellation, no reward, no victory screen |
| Cancel from inside the report builder | The partial report never reaches the caller |
| Request another tick from the scoring listener | One update and one increment of elapsed simulation time |
| Retry the same mission inside the completion listener | The first result survives and the new attempt remains playable |
| Change a nested list in a received result | A later read of the stored result is unchanged |

Then enter two different modes without restarting the process. Exercise
focus loss, resume and retry in the first. Check the pointer, viewport,
sound and input bindings on the second. A fresh process hides leaked state.

## Where the guarantee ends

A one-shot signal prevents a second notification to one listener. It cannot
stop the producer from replacing its saved result. Likewise, an in-memory
guard cannot tell whether an earlier process already paid a reward. When
payout crosses a save or network boundary, persist the attempt identity
and the award decision together so a retry of the transaction can return
the prior decision. A new play still gets its own identity.
