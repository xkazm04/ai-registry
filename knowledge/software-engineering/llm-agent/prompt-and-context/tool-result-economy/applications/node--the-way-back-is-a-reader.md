---
layer: application
type: application
subject: tool-result-economy
technique: the-way-back-is-a-reader
stack: node
verified_on: 2026-12-08
verified_against: node@24
applied: code
ab_verdict: unmeasurable
proof: before-after
---

# The marker at the end of a cut document

This registry serves its own documents to agents under a token cap. `readDoc` in
`scripts/lib/registry-query.mjs` cuts on a line boundary and ends the reply with a marker.
The way back is the same tool with a `section`. The Node version is the runtime the tests
and the counts ran on.

## The reader passes its round trip

Every `##` heading in the 7,721 knowledge documents was passed back as a section: 39,998 of
40,000 returned their own text. The two failures are documents that use one heading twice,
where the second cannot be reached by name.

## The marker named the wrong end

It listed the document's sections from the first one and dropped names from the end when
it ran out of room. The end is the part the reader had not seen. It now lists only the
sections not shown to their end, and says to pass one as `section`. A cut inside a single
section says to raise the cap, because no other call reads on.

| Cap | Cut documents | Marker omits an unread section, before | After | Over the cap |
| --- | --- | --- | --- | --- |
| 1,000 | 6,886 | 413 | 259 | 0 |
| 1,500 | 4,225 | 402 | 140 | 0 |
| 2,000, the default | 2,059 | 370 | 71 | 0 |

The rest have more long headings left than the marker's 400 characters hold.

## Why the verdict is `unmeasurable`

**The reply as a whole never hid a section.** Both the server and the command line also print
the full list of headings, so what changed is which names stand where the text stops, and
not what can be reached. Whether readers then go back is the question, and the old rate was
low with the full list in view: in local transcripts, 43 of 63 reads were cut, and the same
document was touched again after at most 6 of them. Some of those readers had enough. The
instrument is that follow-up rate over the next 40 cut reads, and the floor is that the mean
size of a first read does not rise.

## What it cannot do

It cannot say whether a decision was worse for the unread part. That needs tasks whose
answer sits in a section the first read leaves out.
