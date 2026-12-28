#!/usr/bin/env node

/**
 * A comparison page a person can open: every image of a run next to each other, with its caption,
 * on a dark, a light and a checkered ground (an asset that vanishes on one of them is not done).
 * Builtins only, no network, no key.
 *
 *   node compare-sheet.mjs --output path/compare.html --image a.png [--image b.png ...]
 *     [--caption "first" --caption "second" ...] [--title "..."] [--pick 2]
 *
 * Captions pair with images by position; without one the file name is used. --pick marks the image the
 * run recommends (counted from 1). Images are linked relative to the page, never copied or moved, so
 * keep the page beside them.
 */

import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { basename, dirname, relative, resolve } from 'path';
import { pathToFileURL } from 'url';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** items: [{ src, caption, pick }] where src is a URL relative to the page. */
export function buildCompareHtml({ title = 'compare', items }) {
  const fig = (i) => `<figure${i.pick ? ' class="pick"' : ''}><div class="im"><img src="${esc(i.src)}" alt=""></div><figcaption>${i.pick ? '<b>recommended</b> ' : ''}${esc(i.caption)}</figcaption></figure>`;
  return `<!doctype html><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font:14px system-ui;margin:24px;background:#ddd;color:#222}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
figure{margin:0;background:#fff;padding:8px;border-radius:8px}figure.pick{outline:3px solid #0a7}.im{display:flex;justify-content:center;padding:12px}img{max-width:100%;max-height:420px}
body.dark .im{background:#0b0d12}body.light .im{background:#fff}body.check .im{background:repeating-conic-gradient(#bbb 0 25%,#eee 0 50%) 0 0/20px 20px}figcaption{margin-top:8px}</style>
<body class="dark"><h1>${esc(title)}</h1><p>Ground: ${['dark', 'light', 'check'].map((c) => `<button onclick="document.body.className='${c}'">${c}</button>`).join(' ')}</p><div class="g">${items.map(fig).join('')}</div></body>
`;
}

/** Write the page. images: [{ path, caption, pick }]; a missing image throws, so a page never shows a hole. */
export function writeCompareSheet(output, { title, images }) {
  const abs = resolve(output);
  const items = images.map((i) => {
    const p = resolve(i.path);
    if (!existsSync(p)) throw new Error(`no such image: ${p}`);
    return { src: relative(dirname(abs), p).split(/[\\/]/).map(encodeURIComponent).join('/'), caption: i.caption || basename(p), pick: Boolean(i.pick) };
  });
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, buildCompareHtml({ title, items }));
  return abs;
}

function main(argv) {
  const a = { image: [], caption: [] };
  for (let i = 0; i < argv.length; i += 2) {
    const k = argv[i]?.replace(/^--/, '');
    if (!argv[i]?.startsWith('--') || argv[i + 1] === undefined) throw new Error(`bad argument: ${argv[i]}`);
    if (k === 'image' || k === 'caption') a[k].push(argv[i + 1]); else a[k] = argv[i + 1];
  }
  if (!a.output || !a.image.length) throw new Error('Usage: compare-sheet.mjs --output compare.html --image a.png [--image b.png] [--caption "..."] [--title "..."] [--pick n]');
  const output = writeCompareSheet(a.output, { title: a.title, images: a.image.map((p, i) => ({ path: p, caption: a.caption[i], pick: Number(a.pick) === i + 1 })) });
  console.log(JSON.stringify({ success: true, output, images: a.image.length }, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); } catch (e) { console.error(JSON.stringify({ error: e.message })); process.exit(1); }
}
