# Catalog buckets (Phases 5, 6 and 8)

Only for a repository whose overlay `## Buckets` declares a catalog. Without one, every idea is Code
or it is dropped.

**Bucket B - a new catalog entry** (a workflow, template or recipe the product ships). It has a
trigger, a sequence of actions and an outcome, usually across external services, and replaces
something people do by hand. State: entry name, services, trigger, and the closest existing entries
with why this is not one of them.

**Bucket C - a new integration or credential.** A named external service the connector catalog does
not hold, which would unlock something. State: service, authentication type if known, why the
product needs it.

**Combo.** An entry that needs a missing connector is presented once with both buckets flagged. The
connector comes first.

## Evidence

- Check the loaded inventory before the file system. A similar id, scope or set of services means
  drop it and note `duplicate of <id>`. If unsure, read the ONE closest entry.
- Rank an idea higher when the inventory marks its category as sparse.
- For C, confirm the product supports that authentication type.

## After the user accepts (never before)

Run the command the overlay names for that bucket and pass the details as its first message: title,
summary and services for B, the service name for C. For a combo, run C and then B, confirming with
the user before chaining. If a command fails, name it, save its description in the research note as
`deferred`, and continue.
