#!/usr/bin/env node
/*
 * capture-variants - screenshot every illustration variant of one section, at two
 * widths, with motion allowed and with reduced motion emulated, and flag the
 * captures a reviewer must not trust.
 *
 *   node capture-variants.mjs --url http://localhost:3000/ --section use-cases \
 *     --tabs current,console,relay,switchboard --out ./illustrate-run
 *
 * Output: <out>/<section>-<tab>-<width>-<motion>.png, report.json, contact.html (a side-by-side row
 * at the widest width first, each with a "cold read" line to fill in, then every capture per tab).
 * The tab buttons are invisible in the captures: their one-line hints would tell a cold reader the idea.
 * Exit 0 = captured, 2 = instrument failure (no browser library, page unreachable,
 * section or tab not found; a failure mid-run still writes report.json with the rows
 * captured so far plus `error` and `at` {tab,width,motion}, and no contact sheet), 3 = a
 * finding to read in contact.html: NOTHING captured (the section is hidden at every width), or captured but at least one capture is BLANK, a
 * variant runs an infinite animation under reduced motion, or a variant's art is
 * TEXT-HEAVY (more words than a label layer, a sentence-length run, or text covering
 * too much of the picture; limits via --max-words --max-run --max-ratio), or the section
 * is UNBALANCED the other way: SPARSE art (mostly empty; --max-empty), TINY-LABELS
 * (--min-label) or TEXT-THIN (too few words in the whole section; --min-section-words).
 *
 * No dependencies of its own: it resolves the browser automation library (playwright,
 * @playwright/test or playwright-core) from the consuming project (the current working
 * directory), because that project already pins it and has its browsers installed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { parseArgs, blankScore, captureName, buildTextProbe, textVerdict, TEXT_LIMITS, balanceVerdict, emptyRatio, BALANCE_LIMITS } from './lib/capture-core.mjs';

const args = parseArgs(process.argv.slice(2));
if (args.error) { console.error(args.error); process.exit(2); }
const limits = { ...TEXT_LIMITS, ...args.limits };
const balance = { ...BALANCE_LIMITS, ...args.balance };

// Three names for one library: a project that only has the test runner cannot resolve `playwright`
// under a strict package layout, but the runner exports the same launcher.
let chromium;
const fromProject = createRequire(path.join(process.cwd(), 'package.json'));
for (const name of ['playwright', '@playwright/test', 'playwright-core']) {
  try { chromium = fromProject(name).chromium; } catch { /* try the next name */ }
  if (chromium) break;
}
if (!chromium) {
  console.error('capture-variants: no browser automation library (playwright, @playwright/test, playwright-core) resolvable from ' + process.cwd() +
    ' - run from a directory where one is installed.');
  process.exit(2);
}

fs.mkdirSync(args.out, { recursive: true });
const browser = await chromium.launch();
// Decoding happens on a blank page so the app's content security policy cannot block it.
const decoder = await (await browser.newContext()).newPage();
async function pixels(buf) {
  return decoder.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); const w = 96; const h = Math.max(1, Math.round(96 * img.height / img.width));
    c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
    return { w, h, data: Array.from(g.getImageData(0, 0, w, h).data) };
  }, buf.toString('base64'));
}
// Sections below the fold often mount only when the reader approaches: walk down to it.
async function reach(page, sel) {
  for (let i = 0; i < 40; i++) {
    if (await page.locator(sel).count()) return page.locator(sel).first();
    const atEnd = await page.evaluate(() => { window.scrollBy(0, window.innerHeight * 0.8); return window.innerHeight + window.scrollY >= document.body.scrollHeight - 2; });
    await page.waitForTimeout(250);
    if (atEnd && !(await page.locator(sel).count())) break;
  }
  if (await page.locator(sel).count()) return page.locator(sel).first();
  throw new Error(`section ${sel} not found`);
}
// Built once: the words are counted by capture-core's own countWords, shipped into the page.
const textProbe = buildTextProbe();
// Applied only while a screenshot is taken, so the buttons stay clickable between captures.
const HIDE_TABS = '[data-illustrate-tab]{visibility:hidden!important}';
const rows = [];
let failed = false;
// Where the run is, so a mid-run error can say where it stopped.
let at = null;
try {
  for (const motion of ['no-preference', 'reduce']) {
    for (const width of args.widths) {
      at = { tab: null, width, motion };
      const ctx = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(args.url, { waitUntil: 'networkidle', timeout: 180000 });
      const root = await reach(page, `[data-illustrate="${args.section}"]`);
      await root.scrollIntoViewIfNeeded().catch(() => {});
      // A section the layout hides at this width (a desktop-only column) is a fact about
      // the design, not an instrument failure: record it and move on.
      if (!(await root.isVisible())) {
        for (const tab of args.tabs) rows.push({ tab, width, motion, file: null, hidden: true });
        await ctx.close();
        continue;
      }
      for (const tab of args.tabs) {
        at = { tab, width, motion };
        const btn = root.locator(`[data-illustrate-tab="${tab}"]`);
        if (!(await btn.count())) throw new Error(`tab [data-illustrate-tab="${tab}"] not found in ${args.section}`);
        if (args.hide.length) await page.addStyleTag({ content: args.hide.join(',') + '{visibility:hidden!important}' }).catch(() => {});
        await btn.click();
        await root.scrollIntoViewIfNeeded();
        await page.waitForTimeout(args.settle);
        const file = captureName(args.section, tab, width, motion);
        const buf = await root.screenshot({ path: path.join(args.out, file), style: HIDE_TABS });
        const blank = blankScore((await pixels(buf)).data);
        const infinite = await page.evaluate((sel) => {
          const r = document.querySelector(sel);
          return document.getAnimations().filter((a) => a.effect?.getComputedTiming?.().iterations === Infinity &&
            r?.contains(a.effect.target)).length;
        }, `[data-illustrate="${args.section}"]`);
        const smil = await root.locator('animate, animateTransform, animateMotion').count();
        // Text inside the illustration: variants mark their art root with data-illustrate-art,
        // so the section's own heading and copy are not counted against the picture.
        const text = await root.evaluate(textProbe);
        // Emptiness is measured on the art alone, so a roomy section around a dense
        // picture is not penalised - only a picture that is mostly background.
        let empty = null;
        if (text.scoped) {
          const art = root.locator('[data-illustrate-art]:visible').first();
          const p = await pixels(await art.screenshot());
          empty = emptyRatio(p.data, p.w, p.h);
        }
        const tv = textVerdict(text, limits);
        const bv = balanceVerdict({ empty, minLabelPx: text.minLabelPx, sectionWords: text.sectionWords, width }, balance);
        const row = { tab, width, motion, file, blank: blank.blank, spread: blank.spread, infinite, smil,
          artScoped: text.scoped, words: text.words, longestRun: text.longestRun, textRatio: +text.textRatio.toFixed(3),
          textHeavy: tv.heavy, textReasons: tv.reasons,
          empty: empty === null ? null : +empty.toFixed(2), minLabelPx: text.minLabelPx, sectionWords: text.sectionWords,
          unbalanced: bv.failed, balanceReasons: bv.reasons };
        if (blank.blank || (motion === 'reduce' && (infinite > 0 || smil > 0)) || (tab !== 'current' && (tv.heavy || bv.failed))) failed = true;
        rows.push(row);
      }
      await ctx.close();
    }
  }
} catch (e) {
  console.error('capture-variants: ' + e.message);
  // The rows captured before the failure are evidence a rerun would have to redo: keep them,
  // with the error and where it hit. No contact sheet - a partial run is not a finished one.
  try {
    fs.writeFileSync(path.join(args.out, 'report.json'), JSON.stringify({ url: args.url, section: args.section, rows, error: e.message, at }, null, 2));
  } catch (w) { console.error('capture-variants: could not write the partial report: ' + w.message); }
  await browser.close().catch(() => {});
  process.exit(2);
}
await browser.close();

fs.writeFileSync(path.join(args.out, 'report.json'), JSON.stringify({ url: args.url, section: args.section, rows }, null, 2));
const cell = (r) => r.hidden ? `<figure><figcaption>${r.tab} · ${r.width}px · ${r.motion} · hidden at this width by the layout</figcaption></figure>` : `<figure><img src="${r.file}" loading="lazy"><figcaption>${r.tab} · ${r.width}px · ${r.motion}` +
  `${r.blank ? ' · <b>BLANK</b>' : ''}${r.textHeavy ? ` · <b>TEXT-HEAVY: ${r.textReasons.join('; ')}</b>` : ` · ${r.words} words in art, ${r.sectionWords} in section`}` +
  `${r.empty === null ? '' : ` · ${Math.round(r.empty * 100)}% empty`}${r.minLabelPx ? ` · labels ≥${r.minLabelPx}px` : ''}` +
  `${r.unbalanced ? ` · <b>${r.balanceReasons.join('; ')}</b>` : ''}${r.motion === 'reduce' && (r.infinite || r.smil) ? ` · <b>moving under reduce (${r.infinite}+${r.smil})</b>` : ''}</figcaption></figure>`;
// The comparison a person opens: every tab once, same width, same motion setting, next to each other.
const widest = Math.max(...args.widths);
const side = args.tabs.map((t) => rows.find((r) => r.tab === t && r.width === widest && r.motion === 'no-preference')).filter(Boolean)
  .map((r) => cell(r).replace('</figure>', `<p class="read" data-cold-read="${r.tab}"><b>Cold read:</b> not run</p></figure>`)).join('');
const byTab = args.tabs.map((t) => `<section><h2>${t}</h2><div class="g">${rows.filter((r) => r.tab === t).map(cell).join('')}</div></section>`).join('');
fs.writeFileSync(path.join(args.out, 'contact.html'), `<!doctype html><meta charset="utf-8"><title>${args.section} variants</title>
<style>body{font:14px system-ui;margin:24px;background:#f4f5f7}h2{margin:24px 0 8px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:12px}
figure{margin:0;background:#fff;padding:8px;border-radius:8px}img{width:100%;display:block}figcaption{font:12px ui-monospace,monospace;margin-top:6px;color:#444}b{color:#b00}.read{font:14px system-ui;margin:8px 0 0}</style>
<h1>${args.section}</h1><h2>side by side at ${widest}px</h2><div class="g">${side}</div>${byTab}`);

for (const r of rows) if (r.hidden) console.log(`${r.tab.padEnd(14)} ${String(r.width).padEnd(5)} ${r.motion.padEnd(14)} hidden-by-layout`); else console.log(`${r.tab.padEnd(14)} ${String(r.width).padEnd(5)} ${r.motion.padEnd(14)} ${r.blank ? 'BLANK ' : 'ok    '} infinite=${r.infinite} smil=${r.smil} words=${r.words}${r.artScoped ? '' : '(section)'} run=${r.longestRun} text=${Math.round(r.textRatio * 100)}% section=${r.sectionWords} empty=${r.empty === null ? '-' : Math.round(r.empty * 100) + '%'} label=${r.minLabelPx ?? '-'}px${r.textHeavy ? ' TEXT-HEAVY' : ''}${r.unbalanced ? ' ' + r.balanceReasons.map((x) => x.split(':')[0]).join(' ') : ''}`);
console.log(`contact sheet: ${path.join(args.out, 'contact.html')}`);
// Hidden at every width is not "captured": no image exists to have been judged, so a 0
// would read as a pass. It is a finding about the section (the layout never shows it),
// not an instrument failure - the section was found - so it shares the findings code 3.
const nothingCaptured = !rows.some((r) => r.file);
if (nothingCaptured) console.error('capture-variants: nothing captured: hidden at every width');
process.exit(failed || nothingCaptured ? 3 : 0);
