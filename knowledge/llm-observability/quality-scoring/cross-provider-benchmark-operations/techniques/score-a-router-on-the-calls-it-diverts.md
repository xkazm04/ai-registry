---
layer: technique
type: technique
subject: cross-provider-benchmark-operations
technique: score-a-router-on-the-calls-it-diverts
status: forged
laws: [statistical-verdicts-or-no-verdict, never-present-absence-as-an-answer]
shared_with: []
use_when: [comparing a cheap-first or escalating router with always using the strong model, a routing change reports a saving and nobody knows which calls produced it, deciding whether a cheaper first attempt pays for its retries, a role-by-role model mix is compared with a uniform one]
---

# Score a router on the calls it diverts

A routing policy is not a target. It is a mixture: some calls go where the baseline
would have sent them, some go to a cheaper model and stay there, and some go to the
cheaper model, fail a check and are paid for twice. One average over the three can
report a saving the policy did not make.

## Split every paired difference three ways

Run the policy and the always-strong baseline on the same cases, record the model and
settings of every attempt, and assign each pair to one group:

- **Same route.** Both arms used the same model, settings and input. The policy changed
  nothing here.
- **Held.** The call was diverted and the cheap answer was accepted.
- **Escalated.** The call was diverted, rejected and repeated on the strong model.

Report each group's count, its contribution to the total in points of baseline cost, and
its pass rate in both arms. The contributions sum to the headline; if they do not, a pair
was lost or an attempt was not priced.

**Held plus escalated is the policy's effect. Neither half is an effect alone.** Which of
the two a call lands in is known only after the cheap attempt, so the held group is
selected for having gone well. Quote the diverted total, and use the halves to explain it.

## The same-route group is a check, not a saving

Nothing in that group can be credited to the policy. If its contribution is comparable to
the claimed saving, there is no routing result yet. In one published study a 10.3% saving
split into +13.3 points from same-route pairs, +3.6 from held and -6.5 from escalated. One
baseline timeout had produced it, and on the calls the router changed it cost more.

The group has two limits:

- **Its expected difference is zero only if the arms share no state.** A router that
  switches models can evict the strong model from memory, cool a prompt cache or use up a
  rate limit, and its same-route calls then pay for that. Isolate the arms, or treat a
  steady same-route cost as part of the policy and say so.
- **It does not measure the noise of the diverted calls.** Routers send the hard cases to
  the strong model, so the two groups hold different work. A quiet same-route group does
  not clear the diverted total, which needs its own paired test.

So also **recompute the headline without its single largest pair.** In a sister study the
same-route group was quiet (-1.7 points) and the headline was a 53.9% loss, of which 63.6
points came from one diverted pair whose two attempts both stalled. Without that pair the
router saved 10.8%. This is a test of whether a result exists, not a way to obtain one: do
not delete the awkward pair and quote what remains. Report both numbers, find the cause
and rerun.

## Break-even on the diverted calls

Measure three quantities over the diverted calls, all as ratios of cost:

- `r`: what the cheap attempts cost, divided by what the baseline paid for the same calls.
- `h`: the held calls' share of that baseline cost. A share of call counts is a different
  number whenever escalated calls are the long ones.
- `q`: what the strong retries cost, divided by what the baseline paid for those same calls.

The saving on diverted calls is `h - r - (1 - h)(q - 1)`. When a retry costs what the
first strong call would have, `q` is 1 and this is `h - r`: the policy pays when the hold
share exceeds the price ratio. Check `q` before using the short form. It rises when the
retry carries the failed answer in its prompt, or loses a warm cache.

- Small and large models on the same hardware have a high `r`, measured between 0.60 and
  0.92 in four studies. A modest escalation rate removes the saving.
- A local or much cheaper model in front of an expensive one has `r` near zero. Most hold
  rates save money, so latency and wrong accepted answers become the question.

To project onto real traffic, multiply by the share of baseline **cost** that would be
diverted there, not the share of calls, and not the share in the test set.

Report latency with the same split. Escalated calls wait for both attempts: one study
saved 28.4% of cost and added 61.4% to wall time, 53.5 points of it on escalated pairs.

## Held is not the same as right

A benchmark may let its own grader trigger the escalation, and then every held call is
correct by construction. The check that accepts a cheap answer in production is usually a
parser or a schema. It sees malformed output, not a wrong answer. Run the benchmark with
the production check deciding and the grader scoring. A high hold rate under a weak check
is a quality loss recorded as a saving.

## The baseline must be able to do the work

Set an absolute pass floor for the strong arm, overall and per stratum, before the run.
Where the strong model fails nearly everything, a cheaper way to fail is not a saving.

## In production, count the calls that did not escalate

A log line written only on escalation has no denominator, and silence then reads as a
policy that holds
([never-present-absence-as-an-answer](../../../_laws.md#never-present-absence-as-an-answer)).
Emit one outcome per routed call (held, escalated and accepted, rejected twice, failed for
another reason) with its call class, at the one function that makes the routing decision
rather than at each call site.

## Boundaries

- Choosing one model for a workload is
  [cheapest-sufficient-configuration](./cheapest-sufficient-configuration.md). A router is
  a candidate there only after its own result has been split here.
- When the model under test decides for itself whether to use an offered tool, the group
  is the model's choice and can depend on the case in ways nobody controls. Here the
  policy decides, and the route is on record for every call.
- Whether a difference is real is a
  [statistical verdict](../../../_laws.md#statistical-verdicts-or-no-verdict). The split
  says which difference to test. Repetitions of one case are not independent cases.

## When not to use this

- The router never sends a call where the baseline would. There is no same-route group, so
  run the baseline twice to see its noise.
- The policy changes later inputs, as in a multi-step agent. A same-route step may then
  have received different context; split by whole run.
