# L2: empirical, in the running product

For `L1-pass` and `L1-conditional` journeys, and with `--l2`. An `L1-fail` journey cannot be certified,
but a short live pass on its blockers is still worth the time: it confirms, widens or refutes them.
Serial: one live session at a time.

## 1. Preflight, written to `_L2-PREFLIGHT.md` before driving

- **Is the server newer than the code?** Compare its start time with the last commit under test and
  restart it if older. Cached catalogues and modules survive hot reload, and only some locales go stale.
- **Every `l2_priority`'s environment: build it first.** Most need one variable and a restart: bypass
  off, key absent, another provider, a flag, a locale. Only when it cannot be built here (a paid tier,
  real third-party data) does the question become `uncertain`, with `not_evaluated` in the coverage and
  the fixture that would close it. **Never a silent pass, and never `refuted`.**
- **Do the overlay's convenience seeds invalidate this Character?** A bypass or an opened dashboard puts
  everyone in a state no real prospect or free user is in. Drive those people with `SEEDS=0`, and check
  the page for signed-in chrome before trusting it.
- **Fixtures are distinct and real.** One project of every type the cast uses, a share link for
  client-facing surfaces, stores that are not empty and not identical across tenants, and the ids the
  journey names actually exist. "Every client shows the same numbers" is only visible with two different
  clients. A surface with no fixture is untested, not passing.
- **Suspect lone rows and round numbers.** Earlier runs typed into this database. Trace `updated_at`
  before a finding cites a figure as product fact, and record what this run writes (`wrote()`).

## 2. Drive

Start from the L1 handoff: its `l2_priority` questions and carried majors. Confirm the happy path holds,
then spend the time on those questions.

- **Stay in character and in their language.** There is no script; getting lost is a finding. Keep a
  first-person journal.
- **Look before you assert.** The first pass describes the screen; L1's picture of it came from code.
- **On an AI surface, take the grounded path**: fill the real context, and check the output *uses* it
  (names the competitor, reflects the costs).
- **Run the control arm.** For "the output used X", run it again without X. One extra call turns a guess
  into a demonstration, and often widens the finding. Do the same for your own scares before filing them:
  your payload may be the defect.
- When the deliverable is a file (PDF, export, email), open that file. Do not infer it from the screen.
- **After several Characters share one account, open the lists and count.** Duplicates and leftovers show
  up only there.

## 3. Turn it into findings

1. **Check the code behind every "missing" or "broken"**: `confirmed-absent`, `present-but-missed`
   (then it is confusion), `present-broken`, or `by-design`.
2. **Refute each one.** A separate pass tries to break the finding, and its default is `refuted` or
   `uncertain` unless the evidence holds ("a timeout, or just slow?"). Only `confirmed` reaches the
   headline.
3. Record as `record.md` says: re-score what widened, mark what L1 missed as a gap in the surface model,
   and give **every** criterion a row, including the ones you never got to.
4. Append the Character's live verdict below the L1 one. **Never replace it**: the change between the two
   is evidence.

## The driver

`uat/driver/drive-script.mjs` runs a whole journey in one process from steps you write. Do not write a new
driver script per run.

```bash
MSYS_NO_PATHCONV=1 BASE_URL=http://localhost:3000 LOCALE=cs SHOT_DIR=uat/runs/<id>/shots \
  node uat/driver/drive-script.mjs petra-arm1 <<'EOF'
await goto("/library");
precondition("signed in", await visible({ css: "[data-user]" }));
await click("New role");
const r = await waitReply(async () => {
  await fill({ css: "textarea" }, "Java developer for the payments team");
  await click({ role: "button", name: "Send" });
});
const { text } = await snap("brief");
expect("the brief names the team", /payments/i.test(text), { ms: r.ms });
EOF
```

- **The exit code is the verdict.** 0: every `expect()` passed. 1: the driver broke. **2: an `expect()`
  failed, which is a finding.** Never loosen a check or a timeout to turn a 2 into a 0. **3: nothing was
  evaluated**, because a `precondition()` did not hold or the script asserted nothing.
- State the arm with `precondition()`: signed out, rows exist, key absent.
- Captures carry the run name you pass, and a repeated name gets a suffix, so an earlier arm is never
  overwritten.
- **Wait for a condition, never for a time.** Chat settles when the composer comes back (`waitReply`).
  One-shot generation settles when the text grows and holds (`waitSettled(before)`). The wrong one
  passes silently.
- `probe()` lists the controls cheaply before you decide. `snap()` captures evidence for a reader.
- `api.*` shares the page's cookies: build state through it, then **read the verdict off the screen**. It
  throws on an error status unless you pass `{ allow: [401] }`.
- A name that matches two controls throws. Pass an object with `role`, `hasText` or `nth`.
- Development AI calls take 30-130 seconds. An early client timeout is itself a finding.
- `CDP_URL` attaches to a running Electron or WebView2 app. For real pixels outside the page, an
  operating-system capture can include other windows: crop it and check it.
- An overlay with an older driver keeps working. Copy `<skill>/assets/driver/` over it when
  you next change it, and move its seeds into `app.mjs`.

**Server.** Reuse one that is running; never start a second. Otherwise start it in the background and poll
for 200. If it hangs or its bundler cache is corrupt, often after a checkout swapped files: stop it,
delete the build cache, start again.
