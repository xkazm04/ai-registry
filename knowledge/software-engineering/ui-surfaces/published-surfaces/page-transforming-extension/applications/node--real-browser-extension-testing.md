---
layer: application
type: application
subject: page-transforming-extension
technique: real-browser-extension-testing
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@22
---

# A manifest-v3 extension under a real-browser test runner, and a demo recorder

Read at commit `52dd621` of the source repository. The extension's end-to-end
suite runs on a browser automation library (version 1.65) in the open-source
engine build, in `apps/extension/e2e/`. A separate demo-film recorder
(`film/capture/take.mjs`) drives the branded browser through its debugging
protocol.

## A separate build, hooks compiled out

- The suite loads `dist-e2e`, never the folder a person loads:
  `apps/extension/e2e/harness.ts:17 "never the dist a person loads"`. It is built
  with `vite build --mode e2e`
  (`apps/extension/package.json:14 "vite build --mode e2e"`).
- The toolbar click's own function is exposed only in the e2e and film builds:
  `apps/extension/src/background.ts:51 "if (import.meta.env.MODE === "`. The quote
  stops at the quote mark before the mode name. The same mode comparison appears
  at `:54 "__distillCaption = { start: startCaption }"`. The test calls the
  shipped `startCaption`, the same function the click runs
  (`apps/extension/e2e/caption.ts:26 "return hook.start(id);"`).
- The stand-in model is read only in the e2e build:
  `apps/extension/src/caption/frame/Translate.tsx:159 "if (import.meta.env.MODE !== "`.
  Its answers name themselves:
  `apps/extension/src/caption/frame/Translate.tsx:185 "Fake AI (e2e build only)"`.

## The manifest copy

`apps/extension/e2e/harness.ts:59 "if (grantHosts) manifest.host_permissions = ["`
grants every host in a temporary copy, standing in for the click's per-tab grant
(the reason is in the docblock at `:45`). The default can be switched off per
spec to run the shipped manifest (`:265 "grantHosts: [true, { option: true }]"`).
Under the shipped manifest, tab addresses are hidden, and the tab-id lookup falls
back to the single active tab with no address:
`apps/extension/e2e/harness.ts:185 "const hidden = tabs.filter((t) => t.active && t.url === undefined);"`.

The recorder grants only the demo site, the narrowest stand-in:
`film/capture/take.mjs:69 "mf.host_permissions = ["`.

## Loading, two ways

- The suite uses the side-loading flags in the open-source build, and its timeout
  error names the branded-build cause:
  `apps/extension/e2e/harness.ts:282 "Branded Google Chrome ignores"`.
- The recorder needs the branded build for its on-device model, so it starts with
  a debugging pipe and the unsafe-extension-debugging switch
  (`film/capture/take.mjs:57 "--enable-unsafe-extension-debugging"`) and loads
  the copy through the protocol:
  `film/capture/take.mjs:72 "Extensions.loadUnpacked"`.

## Entry points a test cannot press

The side panel opens as an extension page pinned to a tab, at side-panel size:
`apps/extension/e2e/harness.ts:209 "sidepanel.html"` and
`apps/extension/e2e/harness.ts:22 "PANEL_SIZE = { width: 420, height: 800 }"`.

## Hermetic pages and measured bars

- One demo page is served with a policy forbidding the on-device model, to
  exercise the offscreen route:
  `apps/extension/e2e/harness.ts:96 "language-model=()"`.
- Console errors fail every test unless allowlisted with a reason:
  `apps/extension/e2e/harness.ts:294 "console errors (see e2e/out/*-console.json)"`.
- The strip-on-top check hits five points along the host:
  `apps/extension/e2e/caption.ts:142 "if (hit !== host) { onTop = false;"`.
  Settledness is a box unchanged for 300 ms (`apps/extension/e2e/caption.ts:50 "export async function settled"`).
- Pictures per state are taken under a fixed clock and reduced motion
  (`apps/extension/e2e/caption-visual.spec.ts:37 "clock.setFixedTime(NOW)"`,
  `:45 "emulateMedia"`), with a tight diff threshold
  (`:23 "maxDiffPixelRatio: 0.002"`).

## Recorder lessons

- Anti-occlusion and anti-backgrounding switches:
  `film/capture/take.mjs:58 "--disable-backgrounding-occluded-windows"`.
- The panel gets its own window, because a second tab stops the first painting:
  `film/capture/take.mjs:314 "a second tab in the same window would stop the form's tab from painting"`.
  The window is closed afterwards (`:365 "a second window left open stops the next beats' window from painting"`).
- The screencast stalls while the model holds the GPU, so screenshots are polled:
  `film/capture/take.mjs:132 "The screencast stalls while the on-device model holds the GPU"`.
  A still page needs a nudge (`:128 "A still page sends no frames"`), frames are
  stamped on arrival (`:122 "arrival time"`), and one source is used per beat
  (`:113 "One source per beat"`).

## Deviations

- **The shipped-build scan checks one hook of three.**
  `scripts/check-dist.mjs:26 "__distillFakeHelper"` is the only test-hook name
  the post-build check rejects. The caption-start hook, the site-permission
  stand-in (`apps/extension/src/background.ts:59 "__distillRemember"`) and the
  stand-in model's session key are not scanned. At this commit they are absent
  from `dist` and `dist-public` (checked by search), but only by the mode
  comparison, which one edit could weaken without anyone noticing. The technique
  asks for every hook name.
