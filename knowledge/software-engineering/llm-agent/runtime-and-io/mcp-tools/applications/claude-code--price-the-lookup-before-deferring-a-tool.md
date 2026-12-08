---
layer: application
type: application
subject: mcp-tools
technique: price-the-lookup-before-deferring-a-tool
stack: claude-code
verified_on: 2026-12-08
verified_against: claude-code@2.1.339
applied: experiment
ab_verdict: unmeasurable
proof: structural-only
---

# One query tool, deferred on purpose

This registry's server offers `registry_query`, which agents are told to call before a
design decision. The host defers it like any other server tool, so the first call needs a
lookup. The tempting change is to exempt it. The version above is the installed host; the
settings below come from the vendor's MCP page, read the same day.

## What the host allows

- Tool search is on by default, so tools from a server are deferred.
- `"alwaysLoad": true` on a server loads all its tools. The page advises it for "a small
  number of tools that Claude needs on every turn", and startup then waits for the server,
  capped at the 5-second connect timeout.
- `"anthropic/alwaysLoad": true` in one tool's `_meta` loads that tool. The person who adds
  the server can override it: `"alwaysLoad": false` on the server keeps even marked tools
  deferred, from 2.1.287.
- Leaving `ToolSearch` out of `--tools` loads server tools upfront.

## The price, replayed

Recorded sessions from seven weeks, in base input units, with cache reads at 0.1 and writes
at 2:

| | Deferred, as now | Loaded everywhere |
| --- | --- | --- |
| `registry_query`, about 380 tokens | 0.40M: 0.17M for lookup passes, 0.23M for the schema after them | 4.79M |

27 of 1,588 transcripts that could see the tool looked it up. At a write price of 1.25 the
ratio is 11 instead of 12. **The tool stays deferred, and no code changed.**

## Why the verdict is `unmeasurable`

The replay prices a second arm and does not run it. Deferral itself may keep the use rate
low, and this tool exists for quality and not for cost. The instrument is a paired run with
the tool loaded, counting queries per task and the quality of the decisions.

## Limits

Schema tokens are characters divided by 4. A transcript counts as able to see the tool when
its name occurs anywhere in it, which overstates the loaded cost. The counts are one
installation's.
