---
layer: technique
type: technique
subject: tool-result-economy
technique: the-way-back-is-a-reader
status: forged
laws: [failure-not-empty-success, count-carries-predicate]
shared_with: []
use_when: [a large result is stored and replaced by a stub, the only route to a stored result is a ranked search, a recovery rate is low and nobody has tested the recovery, stored output must survive a compaction or be reached by a subagent, writing the marker that ends a truncated reply]
---

# The way back is a reader

Replacing a large result with a stub is a bet that the consumer will not need the
whole. The bet is acceptable because it can be undone, so the undo is part of the
transform and needs its own test.
[escape-hatch-usage-as-the-safety-metric](./escape-hatch-usage-as-the-safety-metric.md)
counts how often the way back is taken and asks that it be named in the result.
Neither shows that it **delivers**.

## A named path that did not deliver

One vendor tested its own output-replacing tool on facts that lived only in a
large output from before a compaction:

| Arm | Correct | Called the store | Any attempt to recover |
| --- | --- | --- | --- |
| no tool; the host kept the output in a file and named its path | 26 of 36 | - | 36 of 36 |
| with the tool | 2 of 36 | 10 of 36 | 36 of 36 |

None of the 26 runs that skipped the store was right. The rate at which the path
was taken said 28%, the loss was 94%, and the broad count of recovery attempts was
the same in both arms. The path was advertised. Its transcripts gave three reasons:

- The stub had been chosen by the command's words, so the model never learned that
  the value existed and had nothing to look for.
- The pointer left after the compaction was a search call with an empty query. It
  said how to ask and gave no reason to.
- Half the calls to the store, 8 of 16, came back empty, because the writer filed
  the output under one session identity and the reader searched another.

The vendor reports full recovery after fixing these. The raw data for that later
run is not published, so take the failure as measured and the repair as reported.

## What the reader must do

- **Return the exact text, in order, to the end.** Ranked search finds a fact. It
  cannot count, filter or join, because it returns the best pieces and stops. The
  same vendor reports a store whose only route was search: 113 calls to give back
  a 24 KB document, and a 17 KB single-line one that ended early without saying so.
  An in-order read by position returned each in two.
- **Start where the consumer stopped.** A second tool's store, when it cannot hold
  everything, keeps the part the agent did not see and not the prefix it did, so
  that the hint never promises more than the recall returns.
- **Work from where the consumer stands.** Test it from the main session, from a
  subagent with a reduced tool set, and after a compaction. A third project sent
  markers on turns whose request did not carry the retrieval tool, and the data was
  silently lost. A caller with no route to the store gets the output whole.
- **Stay outside the transform.** That third project also compressed the output of
  its own retrieval tool, and the model retrieved in a loop.
- **Treat an empty reply for a known handle as a fault.** The stub proves that the
  content was stored, so "no hits" means a wrong scope or lost data, never absence
  ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).

The stub, or the marker that ends a cut reply, says what kind of thing is missing,
how much, and the exact call that reads it. It names the parts **not** shown. A list
of everything in the document leaves the reader to work out which parts it lacks.

## Count delivery beside election

Per producer class, record the share of replaced results later wanted whole, the
calls each recovery took, and the share of recoveries that ended with the whole
content ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).
Beside them, record correctness on tasks that need the hidden part. Without that, a
consumer that gave up looks the same as one that had enough.

Calls per recovery is the first number to drive down. Each call is another pass over
the whole conversation, whatever it returns.

## Decision rules

- Ship no stub before its reader passes a round trip: store, read to the end,
  compare bytes, from every place a consumer can stand.
- Offer search for finding and an in-order read for having. Never only search.
- Do not widen a replacement policy on a low recovery rate until correctness on
  tasks that need the hidden part has been checked.
- When a replaced result is paged back in, consider leaving that source whole for the
  rest of the session. The bet on it has been lost once already.

## When not to use it

When the original is cheap to get again and unchanged, such as a file on disk the
consumer can read by range, the existing reader is the way back: name it and build no
store. In the table above, that arm won. When nothing was removed, only reformatted,
there is nothing to recover.
