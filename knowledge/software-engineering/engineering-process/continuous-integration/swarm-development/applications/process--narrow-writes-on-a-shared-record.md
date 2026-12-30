---
layer: application
type: application
subject: swarm-development
technique: narrow-writes-on-a-shared-record
stack: process
verified_on: 2026-12-30
---

# Ten wishes at once, on a folder and on a store with tools

Source: the exercises of `athena-muse` in the night to 30 December 2026. The subject was `pof`, a web application that keeps a game's
design as linked records behind tools for agents. The same design lay once in a folder of JSON files and once in that store. An owner's
wishes were given to fresh agents that knew nothing of each other: a name that changes everywhere, a price that follows a rule, a figure
taken out, a new quest that has to fit. A rule-based examiner then compared every record. **One run of each kind.**

| | Plain files | The store |
|---|---|---|
| 372 records, 16 wishes one by one | 0 faults, 5.4 M tokens, 26 min | 0 faults, 13.7 M, 33 min, 12,058 calls |
| 4,972 records, 16 wishes one by one | 0 faults, 7.8 M, 33 min | 0 faults, 31.9 M, 52 min |
| 4,972 records, ten wishes **at once** | 0 faults, 4.7 M, 2.5 min | **64 wrong places**, 51.0 M, 15 min |
| the same, after the store was mended | not run again | 0 faults, 13.0 M, 3.6 min |
| the same, a copy each joined by version control | 0 faults, 8.3 M, 14.5 min, 12 of them joining | |

- **One by one showed nothing.** Both sides were without fault at both sizes. Only the store's price was visible.
- **Most of the 64 were places that are only mentioned in running text.** The store had no search over words, so the agents followed links.
  It also gave whole records only, one by one.
- **The mending was three abilities**: a search over words, a read of many records at once, and a change of many places in one call that touches
  only what it names. One agent built them in 40 minutes for 14.5 M tokens.
- **The mended store was better by all three measures and still not cheaper than the folder.**

## The examiner was wrong more often than the agents

The same world was also laid out as a game that grew: 65 files of code, tables, scenes and texts, with many facts said twice. The examiner's
first count there was 149 faults. Looked at one by one, none was a clear fault: a text that tells what used to be, people who rightly stand
in a place before the fire and in its ruins, lines about a quest that had been dropped.

One thing the folder could not settle, and the agents said so in every report: a name that stands in 55 places and fits three people. In linked
records that is written down.

## Limits

One model family, one design. The ten wishes were the same before and after
it, so the repair was made with knowledge of them.
