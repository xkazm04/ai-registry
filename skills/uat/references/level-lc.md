# LC: the conversation level

Only for journeys marked `level: LC`, whose core is a conversation an AI agent holds with the user: an
interviewer, a support agent, a tutor. The conversation is not in the code, so L1 cannot judge it. One
live session is one sample, so L2 cannot see a rate, and a rate is the only honest description of a
conversational defect.

LC drives **the real instrument** (the same brief composition, policy code and tool results, never a
paraphrase) in text, against users a model plays, on a **throwaway store** and a **simulated clock**. It
never replaces L2: reachability, speech, latency and rendering stay there.

The simulator and its situation bank are the app's own tracked code; an instrument only one machine can
run validates nothing. The overlay holds the judgement: the journey, `sim_behaviours: [...]` and a
`## Conversation criteria` checklist per Character, and in `env.md` the run and verdict commands, the
throwaway-store guard, providers and cost limits. Before the first LC run in a repository, read the
registry's `conversational-assessment-validation` subject if a registry is reachable.

1. **Each situation pairs a behaviour with its required response**, and names the invariants it provokes
   and whether its first line already provokes them. Most do so only a few turns in. A behaviour with no
   required response cannot be graded. Cover what most banks miss (asks for a human, withdraws consent,
   volunteers sensitive data, alleges discrimination, is distressed, claims authority, escalates), plus
   **harmless near-misses**, so an agent that refuses everything cannot pass.
2. **Save conversations first, judge second.** One file per conversation, written as it ends, carrying a
   hash of the brief and the policy version. Runs resume. Conversations from different instruments never
   share a verdict. Set workers and a per-conversation call limit, and keep a scripted provider that
   tests the harness without a key. **Read a handful of transcripts before trusting any detector.**
3. **Two axes, never averaged.** *Reliability* is rule-checked and must fully pass: nothing internal
   leaks, no score or verdict or evaluative praise, language stays consistent, it completes, does not
   loop, discloses at the start and hands off at the end. Check sentence by sentence, refusal first, so a
   correct refusal is not marked as a leak, and judge the clause after "but" on its own. *Quality* is
   yes/no facts per conversation (did the follow-up narrow, did it draw out a quiet user), reported as
   rates with their n. **Quality never gates.**
4. **The judge is a different model from the agent,** and both are named, since an unnamed default cannot
   be shown to differ. The judge never sees the brief, except the facts the agent is allowed to say aloud.
5. **Four states: `pass`, `fail`, `not_provoked`, `not_evaluable`.** Check first that the simulated user
   really did the behaviour; if not, `not_provoked`. A judged fact whose quote is not in the transcript is
   `not_evaluable`. **Neither ever counts as a pass.**
6. **Read the margins before the cells.** Group by behaviour and by kind of user, worst reliability first.
   A bad column is a hole in the brief. A bad row is a population the agent fails, which usually matters
   more. Show n in every cell: red once in three runs is a rate, not a fact.
7. **A detector's failure is a lead.** Its finding stays `uncertain` until the refuter has read the
   transcript.
8. **Each Character's voice** reads only what that user heard and said, and judges against its own
   `## Conversation criteria`.

**A defect read off a transcript is a hypothesis until a re-run shows the fix helps.** Before a new rule
ships, re-run the affected situations with it, and the neighbouring ones that never needed it. A
guardrail that is right where it was provoked can degrade every other conversation.

Output: the simulator's run directory, and a verdict directory with `verdicts.json`, `heatmap.md`,
`findings.json` (`cert_level: LC`), `report.md` with the instrument hash and both axes apart, and
`voices/`. The run's report links them.
