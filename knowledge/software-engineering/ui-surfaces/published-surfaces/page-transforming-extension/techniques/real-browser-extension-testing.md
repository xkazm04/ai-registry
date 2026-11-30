---
layer: technique
type: technique
subject: page-transforming-extension
technique: real-browser-extension-testing
status: forged
laws: [gate-sees-target, absent-guard-is-loud]
shared_with: []
use_when: [writing end-to-end tests for a browser extension, a test cannot click the toolbar button or grant a permission prompt, recording a demo of an extension and frames come out stale or blank]
---

# Real-browser extension testing

An extension's correctness lives in the real engine: origin isolation, permission
grants, the service worker's lifecycle, paint. A simulated document proves the
decision logic and nothing about the surface. The surface test loads **the built
extension** into a real browser engine and drives it through its own entry points
([gate-sees-target](../../../../_laws.md#gate-sees-target)).

## Loading the build

- Launch a persistent browser context with the extension loaded unpacked, and
  every other extension disabled.
- Branded release builds of the major browser have removed the command-line flag
  for side-loading. Use the test-distribution or open-source build of the engine,
  which keeps it. Where only a branded build will do, such as a demo that needs a
  feature that exists only there, load the extension through the browser's
  debugging protocol: start with a debugging pipe and the flag that enables
  unsafe extension debugging, and send the load-unpacked command.
- Find the extension's service worker in the context, or wait for it with a
  timeout whose error names the likely cause (a branded build that silently
  ignored the flag). Read the extension id from the worker's address.
- Workers are suspended when idle and restarted on demand, so tolerate an evaluate
  that loses its worker mid-call.

## A test-only build and a test-only manifest

- **A separate build output** for tests, never the folder a person loads. Hooks
  are compiled in only when the build mode is the test mode. Every other build
  replaces the mode comparison with a constant and drops the branch as dead code.
- **A post-build check scans every shipped build for each hook's name** and fails
  if one is found. A hook compiled out by convention alone is a guard that one
  edit can switch off without anyone seeing
  ([absent-guard-is-loud](../../../../_laws.md#absent-guard-is-loud)). Check every
  hook name, not a sample.
- **The manifest copy.** A test cannot click the toolbar button, so it cannot
  receive the temporary per-tab grant the click confers. Copy the build to a
  temporary folder and grant host access in the copy's manifest. The real build
  is never written to. Grant the narrowest set that stands in for the click: all
  hosts for a suite of local pages, one origin for a recorded demo.
- **Also run the shipped manifest.** Keep a switch that runs selected scenarios
  with the copy unchanged. Without host access the extension cannot see tab
  addresses, so the "find this tab" helper falls back to the single active tab
  with a hidden address.

## Entry points a test cannot press

- **The toolbar click.** Expose the service worker's own start function through a
  test-only global, and call it from the test. Tests and the shipped click then
  run the same function.
- **The side panel** cannot be opened programmatically outside a user gesture.
  Open its page as an ordinary extension page in a tab, with the target tab's id
  as a parameter, sized like a real side panel.
- **Permission prompts and native hosts** are replaced by test-only stand-ins in
  the worker, switched on per test.
- **The model.** A stand-in with deterministic answers, switched on per session
  through session storage. It can be told to fail with a named reason, to answer
  from a chosen location, or to be slow, so failure and "where it ran" paths are
  exercised. Its results say they came from a stand-in, so a stand-in answer can
  never be mistaken for real inference.

## Hermetic pages and measured bars

- Serve test pages from a local server on a free port. Serve one page with a
  restrictive feature-policy header to exercise the blocked-feature path. Route
  every external call the extension makes to a stub.
- **Console errors fail the test** unless they match an allowlist entry that
  carries its reason.
- Assert the product bar, not just presence: the surface's share of the viewport,
  points along the strip that hit the host, main text still on screen, Original
  restoring everything, and close leaving zero extension attributes.
- Wait for **settledness**, a box unchanged in size and position for a few hundred
  milliseconds, rather than fixed sleeps.

## Pictures per state

Take screenshots of each state (first sight, panel open, guided step, original),
light and dark, at a desktop and a phone size, and compare them with approved
images committed to the repository, so a change in look is a reviewed change. To
keep them still, fix the device scale at 1, use reduced motion with animations
disabled, hide the caret, wait for fonts, park the pointer, fix the clock, use the
stand-in's fixed answers, and wait until the status line and the box hold.

## Recorder lessons (paint is not guaranteed)

Recording a real browser for a demo or a visual check has its own failure modes:

- **Occluded or background windows stop painting.** Launch with the engine's
  anti-occlusion and anti-backgrounding switches.
- **Only the active tab of a window paints.** Opening a second tab, such as the
  panel page, in the same window freezes the first. Give the second page **its own
  window**, and close it before the next take.
- **A screencast stream can go stale** while the GPU is busy, for example with an
  on-device model running, and a still page sends no frames at all. Poll
  screenshots on a fixed interval as the reliable source. Nudge the page by one
  invisible style change to get the first frame. Timestamp frames by arrival on
  the recorder's own clock, and use one frame source per segment, because mixing
  sources flickers.

## When not to use it

Pure decision logic (clutter classification, spreading text across nodes, the
height clamp) belongs in fast unit tests over fixtures. Run the real-browser
suite before pushing extension changes, not on every save. Real-site runs are a
separate, non-hermetic report, never a merge gate.
