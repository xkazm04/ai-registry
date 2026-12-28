// The page a person opens to choose between balances: every cut rendered into one folder, side by side,
// each with what the render measured. Built from the <film>.mp4.json reports render writes, so a cut
// that failed a gate is on the page too, marked, and nothing is removed. Builtins only.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ORDER = ['overlay', 'sandwich', 'led'];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** cuts: [{ file, balance, durationS, loudnessLUFS, truePeakDbtp, gates }], `file` a name beside the page. */
export function compareHtml(cuts) {
  const fig = (c) => `<figure><video src="${encodeURIComponent(c.file)}" controls preload="metadata"></video><figcaption><b>${esc(c.balance)}</b> ${esc(c.file)}<br>${esc(c.durationS)} s, ${esc(c.loudnessLUFS)} LUFS, ${esc(c.truePeakDbtp)} dBTP<br>${c.gates === 'pass' ? 'gates pass' : `<b class="bad">gate failed: ${esc([].concat(c.gates).join('; '))}</b>`}</figcaption></figure>`;
  return `<!doctype html><meta charset="utf-8"><title>film cuts</title>
<style>body{font:14px system-ui;margin:24px;background:#16181d;color:#eee}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:16px}figure{margin:0}video{width:100%}.bad{color:#f77}</style>
<h1>${cuts.length} cut(s)</h1><p>Watch each once, with sound, from the start.</p><div class="g">${cuts.map(fig).join('')}</div>
`;
}

/** Rewrite <dir>/compare.html from every report whose film is still there. Returns its path. */
export function writeCompare(dir) {
  const cuts = readdirSync(dir)
    .filter((f) => f.endsWith('.mp4.json') && existsSync(path.join(dir, f.slice(0, -5))))
    .map((f) => ({ ...JSON.parse(readFileSync(path.join(dir, f), 'utf8')), file: f.slice(0, -5) }))
    .sort((a, b) => ORDER.indexOf(a.balance) - ORDER.indexOf(b.balance) || a.file.localeCompare(b.file));
  const out = path.join(dir, 'compare.html');
  writeFileSync(out, compareHtml(cuts));
  return out;
}
