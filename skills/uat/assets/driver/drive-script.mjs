#!/usr/bin/env node
// The L2 driver: the journey is the argument. Steps run in one process with one browser.
//
//   BASE_URL=http://localhost:3000 SHOT_DIR=uat/runs/<id>/shots \
//     node uat/driver/drive-script.mjs <name> --file steps.mjs      (or pipe the steps on stdin)
//
// Exit: 0 every expect() passed; 1 the driver broke; 2 an expect() failed, which is a finding;
// 3 nothing was evaluated (a precondition did not hold, or the script asserted nothing).
// stdout is one JSON journal, also saved as <SHOT_DIR>/<name>-journal.json. Helpers: see lib.mjs.
import { readFileSync } from "node:fs";
import { run } from "./lib.mjs";

const argv = process.argv.slice(2);
const at = argv.indexOf("--file");
const source = readFileSync(at >= 0 ? argv[at + 1] : 0, "utf8");
const name = (argv.find((a, i) => !a.startsWith("--") && (at < 0 || i !== at + 1)) || "script").replace(/[^\w-]/g, "_");
if (!source.trim()) { console.error("drive-script: no steps given"); process.exit(1); }

const AsyncFunction = (async () => {}).constructor;
await run(name, (h) => new AsyncFunction(...Object.keys(h), source)(...Object.values(h)));
