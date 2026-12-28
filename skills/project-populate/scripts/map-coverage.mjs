#!/usr/bin/env node
// map-coverage.mjs - how much of a repository its context map owns. Builtins only.
//
//   node map-coverage.mjs <contexts.json> [--root <repo>] [--json]
//
// <contexts.json> is the saved body of GET /dev-tools/contexts/<project_id>. The file list is
// `git ls-files` at --root (default: the current directory). Prints coverage, unmapped
// directories, same-named contexts that hold different files, and contexts whose every file
// another context also owns. Reads only. Exit 0; 2 when it could not measure.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

// What the app's ingest filter lets a context own. Keep both lists in step with it.
export const CODE = new Set('rs ts tsx js jsx mjs cjs py go java kt swift c cpp cc h hpp cs rb php scala lua ex exs vue svelte sql css scss'.split(' '));
export const DOCS = new Set('md mdx yaml yml sh toml json'.split(' '));
export const SKIP_DIRS = new Set('node_modules target dist build bindings section-locales locales coverage __pycache__ venv site-packages'.split(' '));
/** Below this many code files the app counts documents as evidence too. */
export const DOC_FLOOR = 20;

const norm = (p) => p.replace(/\\/g, '/').replace(/^\.\//, '');
const ext = (p) => { const m = /\.([^./]+)$/.exec(p); return m ? m[1].toLowerCase() : ''; };
const inSkippedDir = (p) => p.split('/').slice(0, -1).some((d) => d.startsWith('.') || SKIP_DIRS.has(d));

/** The files a context may own: { files, docsFirst }. */
export function mappable(tracked) {
  const kept = tracked.map(norm).filter((p) => !inSkippedDir(p));
  const code = kept.filter((p) => CODE.has(ext(p)));
  if (code.length >= DOC_FLOOR) return { files: code, docsFirst: false };
  return { files: kept.filter((p) => CODE.has(ext(p)) || DOCS.has(ext(p))), docsFirst: true };
}

/** `file_paths` arrives as a JSON string; an exported map holds an array. */
function pathsOf(ctx) {
  const raw = ctx.file_paths ?? ctx.filePaths ?? [];
  const list = typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
  return [...new Set(list.map(norm))];
}

export function measure(contexts, tracked) {
  const { files, docsFirst } = mappable(tracked);
  const ctx = contexts.map((c) => ({ id: c.id ?? null, name: c.name, pinned: !!c.pinned, paths: pathsOf(c) }));
  const owners = new Map();
  for (const c of ctx) for (const p of c.paths) owners.set(p, (owners.get(p) ?? 0) + 1);

  const unmapped = files.filter((p) => !owners.has(p));
  const byDir = new Map();
  for (const p of unmapped) {
    const dir = p.split('/').slice(0, -1).slice(0, 3).join('/') || '(root)';
    byDir.set(dir, (byDir.get(dir) ?? 0) + 1);
  }

  const byName = new Map();
  for (const c of ctx) byName.set(c.name, [...(byName.get(c.name) ?? []), c]);
  const twins = [];
  for (const [name, rows] of byName) {
    if (rows.length < 2) continue;
    const all = new Set(rows.flatMap((r) => r.paths));
    twins.push({ name, rows: rows.length, differ: rows.some((r) => r.paths.length !== all.size), ids: rows.map((r) => r.id) });
  }

  const husks = ctx
    .filter((c) => !c.pinned && c.paths.length && c.paths.every((p) => owners.get(p) > 1))
    .map((c) => ({ id: c.id, name: c.name, files: c.paths.length }));

  const known = new Set(tracked.map(norm));
  const mapped = files.length - unmapped.length;
  return {
    contexts: ctx.length, files: files.length, mapped, docsFirst,
    percent: files.length ? Math.round((mapped / files.length) * 1000) / 10 : null,
    claimedNotTracked: [...owners.keys()].filter((p) => !known.has(p)).length,
    unmappedDirs: [...byDir.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([dir, n]) => ({ dir, files: n })),
    twins, husks,
  };
}

function print(r) {
  const out = [`mapped ${r.mapped} of ${r.files} tracked source files (${r.percent === null ? 'n/a' : `${r.percent}%`}) in ${r.contexts} contexts${r.docsFirst ? ` - documentation-first repo (under ${DOC_FLOOR} code files), documents counted` : ''}`];
  if (r.claimedNotTracked) out.push(`claimed but not tracked by git: ${r.claimedNotTracked} path(s)`);
  if (r.unmappedDirs.length) {
    out.push(`unmapped, by directory (${r.unmappedDirs.length}):`);
    for (const d of r.unmappedDirs.slice(0, 20)) out.push(`  ${String(d.files).padStart(5)}  ${d.dir}`);
    if (r.unmappedDirs.length > 20) out.push(`  ... ${r.unmappedDirs.length - 20} more (--json lists all)`);
  }
  for (const t of r.twins) out.push(`same name x${t.rows}: ${t.name} - ${t.differ ? 'DIFFERENT files, dedupe would drop paths' : 'identical files, safe to dedupe'}`);
  if (r.husks.length) {
    out.push(`every file also owned elsewhere (${r.husks.length}) - retire candidates, one at a time, re-measuring between:`);
    for (const h of r.husks) out.push(`  ${h.id ?? '-'}  ${h.name} (${h.files} files)`);
  }
  return out.join('\n');
}

function main(argv) {
  const fail = (m) => { console.error(`map-coverage: ${m}`); process.exit(2); };
  let file = null; let root = process.cwd(); let json = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') json = true;
    else if (argv[i] === '--root') { root = argv[++i]; if (!root) fail('--root needs a directory'); }
    else if (argv[i].startsWith('--')) fail(`unknown argument ${argv[i]}`);
    else if (file) fail('one contexts file only');
    else file = argv[i];
  }
  if (!file) fail('usage: map-coverage.mjs <contexts.json> [--root <repo>] [--json]');
  let contexts;
  try { contexts = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail(`cannot read ${file}: ${e.message}`); }
  if (!Array.isArray(contexts)) contexts = contexts?.contexts;
  if (!Array.isArray(contexts)) fail(`${file} holds no context list (an error body from the bridge?)`);
  let tracked;
  try {
    tracked = execFileSync('git', ['ls-files', '-z'], { cwd: path.resolve(root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }).split('\0').filter(Boolean);
  } catch (e) { fail(`git ls-files failed at ${root}: ${e.message.split('\n')[0]}`); }
  let result;
  try { result = measure(contexts, tracked); } catch (e) { fail(`unreadable file_paths in ${file}: ${e.message}`); }
  if (!result.files) fail(`no mappable source file is tracked at ${root}`);
  console.log(json ? JSON.stringify(result, null, 2) : print(result));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main(process.argv.slice(2));
