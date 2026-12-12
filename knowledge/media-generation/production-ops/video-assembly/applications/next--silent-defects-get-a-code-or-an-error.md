---
layer: application
type: application
subject: video-assembly
technique: silent-defects-get-a-code-or-an-error
stack: next
status: forged
verified_on: 2026-10-14
verified_against: next@16
applied: code
ab_verdict: better
proof: ab-paired
---

# An ad renderer whose text fit counted lines and never width

The witness for the stack is the project's framework dependency, read in its lockfile on the day of the run (16.3.3). The project renders a short ad from adopted clips, drawn supers and an end card, with the overlay text drawn on a canvas in a headless browser page.

The pipeline already followed the technique's first move. A clip, or the music take, missing from the store is a typed refusal that names the shot, returned before anything renders, never black frames. The second move found a live instance in the overlay drawing: the function that fits text shrank the font only while the wrapped line *count* exceeded its limit. The request validator bounded characters (a super up to 120, a call to action up to 80), which has no relation to width.

## What was measured

The seam was chosen to falsify the technique's third section: could the character cap plus a line-count fit still let drawn text escape the safe zone? The real overlay script was run in a headless browser at three aspects against seven copies, ordinary and awkward (a web address, a social handle, a long compound word), and the drawn pixels were read.

**Arm A** was the script as shipped. **Arm B** added one condition to the shrink loop: also shrink while the widest line is wider than the box. The target was the count of aspect-by-copy cases whose drawn extent left the safe box. The floor was that ordinary copy must keep its font size.

| Arm | Cases outside the safe box | Cases cut off at the frame edge | Ordinary copy font size |
| --- | --- | --- | --- |
| A, as shipped | 11 of 21 | 10 of 21 | 63, 46, 54 |
| B, width-aware fit | 0 of 21 | 0 of 21 | 63, 46, 54 (identical) |

The cases that failed were exactly those holding one unbreakable word wider than the box, and they stayed at the full 73 or 63 pixel size, because a single long word is one line and the line count never rose. The seam could have refuted the technique had the validator's cap been enough; it was not.

The change shipped as one loop condition and a regression probe that reads the drawn pixels, on the project's active branch, not pushed.

## What this realization cannot do

The copies were constructed to include awkward tokens, not drawn from the project's stored ads, so the 11 of 21 is a measure of the fit function's behaviour on such input, not of how often real ads contain it. How often a call to action is a web address is a question for the stored requests, which this run did not read.

## 2026-12-12: the checks after the render, given the defects they name

The same project measures its assembled films after the render with checks each written after a defect was first seen by eye: a freeze scan at the cuts, written after a held last frame of 0.1 to 0.27 s came back from the reviewer as "lag"; a black-segment scan named in its music-video procedure; and, at the door that lands a cut for review, a probe of the file's duration. Its framework witness is unchanged (major version 16 in the manifest, read on the day). This run applied the technique's own question to those checks, mode `experiment`: does each report the defect it names?

The instrument was a real finished film, not a fixture: a 46.3 s dialogue short of 12 generated clips and 11 cuts, approved by its reviewer, rebuilt exactly as its own mix builds the picture, including a grade with temporal noise after the join, so a hold planted before the grade carries fresh noise as a real one would. Defects were planted at known places, the same film unplanted was the control, and the checks ran as written.

| Check as written | Planted | Reported | On the approved control |
| --- | --- | --- | --- |
| freeze scan at cuts (noise 0.001, minimum 0.1 s) | a held last frame of 2 to 6 frames at three cuts inside motion (9 cases) | 9 of 9 | nothing at those cuts |
| the same | a held last frame of 3 frames at the cut out of a near-still shot | 0 of 1 | already reports there: the shot's own still tail, 0.46 s, ending on the cut |
| black scan with the tool's defaults | black for 1.0 s and for 0.5 s | 0 of 2 | nothing |
| black scan with a 0.1 s minimum | the same | 2 of 2 | nothing |
| duration probe at the review door | any of the above | 0 | n/a |

Two findings, neither visible from reading the checks:

- **Naming a filter is not specifying a check.** The black scan, written without parameters, inherits a minimum duration of two seconds, longer than either black insert planted here.
- **A check whose control already fires cannot carry its defect.** At a cut out of a calm shot the freeze scan reports on the approved film (2 of its 11 cuts), so a real held frame there is indistinguishable from the shot's own stillness. The report needs the outgoing clip's stillness beside it to mean anything.

Arm A, the checks as written, reported 9 of 12 planted defects; arm B, the same checks with the black scan's minimum at 0.1 s, reported 11 of 12. The floor, the reports on the unplanted approved film, did not move. The verdict is `better`, and the change (the parameters, a cut-door measure with the three planted cases as its unit test) is the project's next change, not shipped by this run. The seam was chosen to falsify: had every check fired on its planted defect, the technique's concern would have had no instance here.

What this cannot do: one film, one encoder and one grade; the calm-shot false report is this film's opening, not a rate. The holds were planted at cuts the motion measure picked, and a hold of one frame was not tried.
