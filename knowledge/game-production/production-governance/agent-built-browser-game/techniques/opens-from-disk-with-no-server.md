---
layer: technique
type: technique
subject: agent-built-browser-game
technique: opens-from-disk-with-no-server
status: forged
laws: [grade-against-what-ships-not-on-a-curve, compiling-is-not-wiring]
shared_with: []
use_when: [handing a small browser game to someone who will double-click it, a browser game works from the development server and shows a blank page from disk, packaging a 3D game with textures sounds and a physics module, choosing between a hosted page and a folder]
---

# The game opens from a plain file

The concern: the game runs from the builder's local server and is a blank page for the person who double-clicks it.
A page opened from disk has no origin that permits loading its neighbours, so two ordinary habits break: script modules
split over files, and any asset fetched at run time. The builder never sees it, because the server hides both.

## Procedure

1. **Bundle everything into one classic script.** Not a module. The page loads it with a plain script tag placed after the
   elements it needs.
2. **Put every asset inside that script** as embedded data: pictures, sound, meshes, height data, the physics module.
   Import each asset from code, so a missing file breaks the build and not the game.
3. **Keep decoding away from fetching.** Read embedded bytes directly. A loader that fetches an embedded address may be
   refused under the same rule.
4. **Start sound on the first click,** since browsers refuse it earlier. The title screen's button is that click, and
   loading can finish behind the title.
5. **Test the delivered file by its disk address,** with a fresh browser profile. Assert that the title appears, that a
   run finishes, that the console is empty, and that the number of network requests is **zero**.
6. **Ship the folder with nothing else in it** than the page, the script and, if useful, a small opener.

## What it costs

Embedding text-encodes the data and adds about a third to its size. Two finished games came to 24 MB and 42 MB. That is fine from
a disk and poor over a slow line, where nothing can start until all of it has arrived. A game meant for a
website should load its assets separately and ship a second, embedded build for handing over.

Shrink before embedding: compress textures and sound, share one texture across kinds, and generate what a short rule can
generate. Trees, rocks, grass and ground colour in these games were largely made by code.

## Decision rules

- **When a check needs a server to pass,** it is not a check of what ships.
- **When a debug hook helps testing,** leave it in the shipped file and test that file. A separate test build is a different
  game.
- **When the page is blank from disk,** read the console first: a blocked module or a blocked fetch both name themselves.
- **When a library insists on fetching its own part,** look for its variant with the binary embedded before writing a
  workaround.

## Evidence

Two games, both played from title to ending by a script on the disk address, with no page errors; one also asserted zero network
requests. One browser on one machine. No other browser was tried, and rules for disk pages differ between browsers.

## When not to use it

A game that saves to a server, loads levels on demand or is larger than about a hundred megabytes needs hosting. If the
receiver will only ever open a link, host it.
