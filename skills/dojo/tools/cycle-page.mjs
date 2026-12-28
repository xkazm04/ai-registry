#!/usr/bin/env node
/**
 * compare.html for one dojo cycle: every pair side by side in a scrambled order, so a person can
 * look before they know which arm is new. The arms and the judges' picks are folded away under each
 * pair. Reads cycle.json, writes only compare.html, deletes nothing. Builtins only.
 *
 *   node cycle-page.mjs <cycle-dir>
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const url = (p) => String(p).split(/[\\/]/).map(encodeURIComponent).join('/');

/** Is the challenger on the left? Fixed per pair, and unrelated to any judge's pick. */
export const challengerLeft = (cycle, imp, pair) => (createHash('sha256').update(`${cycle}/${imp}/${pair}`).digest()[0] & 1) === 1;

/** `has(file)` says whether a cycle-relative file is on disk; a missing one is named, not left blank. */
export function cyclePage(cycle, has = () => true) {
  const media = (m) => {
    if (!m || m.deleted || !has(m.file)) return `<div class="gone">not on disk: ${esc(m?.file ?? 'never rendered')}</div>`;
    const poster = m.poster ? ` poster="${url(m.poster)}"` : '';
    return m.kind === 'video' ? `<video src="${url(m.file)}"${poster} controls loop muted></video>` : `<img src="${url(m.file)}" alt="">`;
  };
  const pair = (imp) => (p) => {
    const left = challengerLeft(cycle.id, imp.id, p.id);
    const arms = left ? [p.challenger, p.baseline] : [p.baseline, p.challenger];
    const second = p.gemini_pick ? `; second judge: ${esc(p.gemini_pick)}, ${esc(p.gemini_reason)}` : p.gemini_error ? '; second judge did not answer' : '';
    return `<section><h3>${esc(p.scene)}, seed ${esc(p.seed)}</h3><div class="p">${arms.map(media).join('')}</div><details><summary>Which is which, and what the judges said (open after you have looked)</summary><p>Challenger is on the <b>${left ? 'left' : 'right'}</b>. Judge: ${esc(p.judge_pick ?? 'none')}${p.reason ? `, ${esc(p.reason)}` : ''}${second}</p></details></section>`;
  };
  const imp = (i) => `<h2>Improvement ${esc(i.id)}</h2>${(i.pairs ?? []).map(pair(i)).join('')}<details><summary>The claim and both recipes</summary><p>${esc(i.claim)}</p><h4>baseline</h4><pre>${esc(i.baseline_recipe)}</pre><h4>challenger</h4><pre>${esc(i.challenger_recipe)}</pre></details>`;
  return `<!doctype html><meta charset="utf-8"><title>${esc(cycle.id)}</title>
<style>body{font:14px system-ui;margin:24px;background:#16181d;color:#eee}.p{display:grid;grid-template-columns:1fr 1fr;gap:12px}img,video{width:100%}.gone{padding:24px;border:1px dashed #888}pre{white-space:pre-wrap}</style>
<h1>${esc(cycle.id)}</h1><p>${esc(cycle.dimension)} / ${esc(cycle.subject)}, status ${esc(cycle.status)}. For each pair, decide which image you prefer before opening the note.</p>
${(cycle.improvements ?? []).map(imp).join('')}
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2];
  if (!dir || !existsSync(path.join(dir, 'cycle.json'))) {
    console.error('usage: cycle-page.mjs <cycle-dir> (a directory that holds cycle.json)');
    process.exit(2);
  }
  const cycle = JSON.parse(readFileSync(path.join(dir, 'cycle.json'), 'utf8').replace(/^\uFEFF/, ''));
  const out = path.resolve(dir, 'compare.html');
  writeFileSync(out, cyclePage(cycle, (f) => existsSync(path.join(dir, f))));
  console.log(out);
}
