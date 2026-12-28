# `init` and `update`: the overlay

`<skill>` is this skill's own directory, the parent of `references/`.

## `init`

**0. Look first: `ls uat/characters uat/journeys uat/runs`.** If an overlay exists, this is `update`,
however the run was commissioned. Say so and pick from the existing cast. A second parallel cast makes
every earlier score incomparable. Put the corrected framing at the top of the run's brief.

**1. Map the app.** Use `context-map.json` if present, else the router (route files, router config,
server route table). Separate public surfaces from signed-in ones.

**2. Write `env.md`.** Start command and port, framework, interface language, authentication and any
development bypass, how to load data, API keys, and the grounding and unit tables if they do not fit
the rubric. **An offline way to sign in with local data unlocks more coverage than anything else**: if
there is none, recommend one or wire it. List open questions at the end.

**3. Work out who this app is for, then research them.** Derive the segments, the jobs and the actual
buyer from the product: positioning, pricing, features, onboarding, "for <audience>" copy. Then search
for each role's real workflow and measures, what comparable products do, what good looks like in that
field, and **how many minutes the job takes without the product**. Keep the deciding URLs. Offline,
use what you know and mark it. If this cast would fit a different app, the step was not done.

**4. Ask how many Characters**: 1 (smoke), 5 (standard, the default) or 10 (thorough). Always include
at least one **external prospect or buyer**, because insiders cannot see credibility gaps, and one
person the defaults were not built for, because that is where default bias shows.

**5. Write them** from `<skill>/assets/overlay/character.md`. Every scored criterion has a
yes or no answer that someone else could check.

**6. Write the journeys** from `<skill>/assets/overlay/journey.md`: a goal and a definition of done, never a
click script. All start as `promotion: discovery`.

**7. Scaffold the rest.** Copy `<skill>/assets/overlay/rubric.md` to `uat/rubric.md` and fill its two tables.
Copy `<skill>/assets/driver/` to `uat/driver/` and write `uat/driver/app.mjs`, the only app-specific driver
file:

```js
export default {
  baseUrl: "http://localhost:3000",
  storage: { demo_auth: "1" },                  // localStorage seeds, set before any page script
  cookies: [{ name: "entered", value: "1" }],
  localeCookie: "LOCALE", localeTags: { cs: "cs-CZ" },
  profileDir: "",                               // set when the app keeps its data in the browser
};
```

It needs `@playwright/test` in the repository. Create `accepted-gaps.md` (empty), `.gitignore`
(`runs/*/shots/*.png` and the profile directory; text captures and journals stay in git), and `README.md` with the cast, the journeys and a
`## Drain homes` section naming where the analysis document, the backlog and concept documents live.

Finish with a short summary and the open environment questions. `init` runs no journey.

## `update`

Read the diff since the overlay last changed. For the surfaces it touched: add or adjust journeys,
refresh expectations and scored criteria, and research again only for a genuinely new capability. Mark
the journey of a removed surface `retired`; **never drop one silently**. Report what changed and why.
