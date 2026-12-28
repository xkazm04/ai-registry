---
layer: application
type: application
subject: agent-built-browser-game
technique: opens-from-disk-with-no-server
stack: node
status: forged
verified_on: 2026-12-28
---

# One bundling call with esbuild

Used by two finished three.js games, one of them with the Rapier physics engine. Both open in Edge from a `file:` address.

```js
const inline = ["jpg", "webp", "png", "mp3", "bin", "glb"];
await build({
  entryPoints: ["src/main.js"], outfile: "game/game.js",
  bundle: true, format: "iife", minify: true, target: "es2022",
  loader: Object.fromEntries(inline.map((e) => ["." + e, "dataurl"])),
});
copyFileSync("src/index.html", "game/index.html");
```

- **`format: "iife"`** makes a classic script. The page ends with `<script src="game.js"></script>`; no `type="module"`.
- **`dataurl`** turns `import sky from "./sky.webp"` into the picture itself. `bin` carries packed meshes and height data.
- **Physics.** `@dimforge/rapier3d-compat` carries its WebAssembly inside the script. The plain `rapier3d` package loads it as a separate
  file, which a disk page may refuse.
- **Result.** Two files, 24 MB and 42 MB of script.

The test loads the disk address, counts `page.on("request")` events that are neither `file:` nor `data:`, and expects none. Both
games were then played to the ending from that same folder.

## Limits

Only Edge on Windows was tried. Loading time was not measured. The test browser ran with `--allow-file-access-from-files`, which is
more permissive than a double click. Both games ship an opener that starts a normal Edge window on the same file; no scripted check
was made without the flag.
