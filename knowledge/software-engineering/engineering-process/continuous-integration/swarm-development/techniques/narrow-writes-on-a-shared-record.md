---
layer: technique
type: technique
subject: swarm-development
technique: narrow-writes-on-a-shared-record
status: forged
laws: [one-validation-door, gate-sees-target, failure-not-empty-success]
shared_with: []
use_when: [several agents change one store of records at the same time, agents work better on plain files than through the product's tools, a rename reached the linked places and missed the ones in running text, one agent's update undid another's]
---

# Narrow writes on a shared record

Not everything a swarm works on is a tree of files. A design, a catalogue or a knowledge base may live in a
store behind tools. It ought to be the better place for many agents: identities, links, checks, one door for
every write. Yet agents that work on it at the same time can do much worse than on a folder of plain files,
and the cause is the tools, not the agents. A folder comes with three abilities that nobody lists because
they are always there. **A store has to offer them on purpose.**

## Three abilities a folder has for nothing

1. **Search for a word, over everything.** An agent asked to rename a thing looks for its name. Without a
   search it follows links, which reach every record that points to the thing and none that only mentions it
   in running text. Those are missed, and nothing reports it, because the agent does not know there was
   something to find. The answer names the record and the field, says how many places there are in all, and
   says so when it was cut short ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).
2. **Read many at once.** Records fetched whole and one by one turn a survey into thousands of calls. That
   is the larger part of what a store costs an agent. Offer a read of many records by identity or by kind,
   with the choice of fields.
3. **Change only what is meant.** An editor on a file changes a passage. A tool that takes the whole record
   writes back every field, including the ones a colleague has changed since it was read. That is the lost
   update, produced by the interface.

## The write that names its fields

A change is a list of places, each a record, a field and the new value, and it **touches nothing it does not
name**. Many places go in one call, so that a rename across dozens of records is one act that goes in whole or
not at all, through the store's one door
([one-validation-door](../../../../_laws.md#one-validation-door)). Inside a long text the unit is smaller
still: the passage to replace and what replaces it, refused when the passage is not there any more. For the
values a decision was based on, let the caller name what it expects to find, and refuse when it differs.

Check at the size at which it matters. The version of a whole record, compared at each write, protects a
single writer against its own old picture
([write-freshness-gate](../../../../llm-agent/runtime-and-io/mcp-tools/techniques/write-freshness-gate.md)
owns that). With many writers on one record it refuses mostly changes that do not touch each other, and every
refusal costs a new reading. Compare the field, or the passage. Keep the whole-record check for rules that
bind several fields together.

## Prove it with many at once

One agent at a time shows none of this. The faults appear when several work side by side, and they appear as
wrong contents, not as errors. So the test for such a store is a fixed set of real wishes, given to fresh
agents **all at the same time**, with every record compared afterwards against what the wishes should have
left. Run the same wishes on a plain folder of the same data. That is the baseline, and it is a strong one: if
the folder wins, an ability is missing.

Look at each difference before counting it. An examiner written by rule takes a mention of the past, a
person who rightly appears in two places, or a kept history for a fault, and can be wrong more often than the
agents are.

## What the store is then good for

When these abilities are there, the store is as safe as the folder and probably still dearer in tokens. Its
worth has to come from what a folder does not have: an overview for people, rules that are checked, a record
of what is proven, links that say **who** is meant where a text only gives a name. If agents only need a place
to keep a design whole, a capable one does that in plain files.

## When not to use it

One writer, or records so small that a record is a field. And do not offer a general "run this script over
the store" in place of the three abilities. It gives reach without the door.
