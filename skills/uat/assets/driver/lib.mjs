// L2 driver core: reach a start state, find a control, wait honestly, keep evidence.
// App-agnostic. Everything this app needs (auth seeds, cookies, locale) goes in app.mjs.
//
// Kept on purpose:
//  - never wait for "networkidle": a dev server's hot-reload socket never goes idle
//  - ariaSnapshot(), because page.accessibility.snapshot() left Playwright in 1.50
//  - a name that matches two controls throws: clicking the first one is a silent false pass
//  - innerText returns text as CSS shows it, so an uppercased heading reads as uppercase
import { chromium } from "@playwright/test";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import * as V from "./verdict.mjs";

const e = process.env;
const app = existsSync(new URL("./app.mjs", import.meta.url)) ? (await import("./app.mjs")).default : {};
export const env = {
  base: (e.BASE_URL || app.baseUrl || "http://localhost:3000").replace(/\/$/, ""),
  shotDir: e.SHOT_DIR || "uat/runs/_adhoc/shots",
  locale: e.LOCALE || "",
  seeds: e.SEEDS !== "0", // SEEDS=0 walks in as a stranger: no auth or convenience seeds
  profile: e.PROFILE_DIR || app.profileDir || "", // set when the app keeps its data in the browser
  cdp: e.CDP_URL || "", // attach to a running app (Electron, WebView2) instead of launching a browser
  settleMs: Number(e.SETTLE_MS) || 1200,
  stepMs: Number(e.STEP_MS) || 15_000,
  aiMs: Number(e.AI_MS) || 140_000, // a dev model call can take 2 minutes; do not lower this to pass
};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function boot() {
  const view = { viewport: { width: 1440, height: 900 }, locale: env.locale ? app.localeTags?.[env.locale] || env.locale : undefined };
  const headless = e.HEADFUL !== "1";
  let browser = null;
  let context;
  if (env.cdp) {
    browser = await chromium.connectOverCDP(env.cdp);
    context = browser.contexts()[0];
  } else if (env.profile) context = await chromium.launchPersistentContext(env.profile, { headless, ...view });
  else {
    browser = await chromium.launch({ headless });
    context = await browser.newContext(view);
  }
  const url = env.base;
  const cookies = env.seeds ? (app.cookies || []).map((c) => ({ url, ...c })) : [];
  if (env.locale && app.localeCookie) cookies.push({ name: app.localeCookie, value: env.locale, url });
  if (cookies.length) await context.addCookies(cookies);
  if (env.seeds && app.storage) {
    await context.addInitScript((s) => { for (const [k, v] of Object.entries(s)) try { localStorage.setItem(k, v); } catch { /* opaque origin */ } }, app.storage);
  }
  const page = context.pages()[0] || (await context.newPage());
  return { context, page, close: () => (browser ? browser.close() : context.close()) };
}

function helpers({ page, context }, journal, run) {
  const file = (name, ext) => path.join(env.shotDir, `${run}-${String(name).replace(/[^\w-]/g, "_")}.${ext}`);
  const log = (step, data = {}) => { journal.steps.push({ step, ...data }); process.stderr.write(`[${run}] ${step} ${JSON.stringify(data).slice(0, 300)}\n`); };

  /** A target is a Locator, an object ({role,name} {label} {placeholder} {testId} {css} {text}, plus
   *  exact, hasText, nth), or a string: the one control, field or text with that name. */
  const locate = (t) => {
    const { exact = false } = t;
    let l = t.css ? page.locator(t.css) : t.testId ? page.getByTestId(t.testId)
      : t.label ? page.getByLabel(t.label, { exact }) : t.placeholder ? page.getByPlaceholder(t.placeholder, { exact })
      : t.role ? page.getByRole(t.role, t.name ? { name: t.name, exact } : {}) : page.getByText(t.text, { exact });
    for (const h of [].concat(t.hasText || [])) l = l.filter({ hasText: h });
    return typeof t.nth === "number" ? l.nth(t.nth) : l;
  };
  async function find(t) {
    if (typeof t?.click === "function") return t;
    if (typeof t === "object") return only(locate(t), JSON.stringify(t));
    for (const exact of [true, false]) {
      const roles = ["button", "link", "tab", "menuitem", "option", "checkbox", "radio"].map((r) => page.getByRole(r, { name: t, exact }));
      for (const l of [roles.reduce((a, b) => a.or(b)), page.getByLabel(t, { exact }), page.getByPlaceholder(t, { exact }), page.getByText(t, { exact })]) {
        if (await l.count()) return only(l, JSON.stringify(t));
      }
    }
    return page.getByText(t, { exact: true });
  }
  async function only(l, label) {
    const n = await l.count();
    if (n < 2) return l;
    const seen = [];
    for (let i = 0; i < Math.min(n, 6); i += 1) seen.push((await l.nth(i).innerText().catch(() => "?")).trim().slice(0, 50));
    throw new Error(`${label} matches ${n}: ${JSON.stringify(seen)}. Use an object target, hasText or nth`);
  }

  const text = (sel = "body") => page.locator(sel).first().innerText();
  const aria = (sel = "body") => page.locator(sel).first().ariaSnapshot();
  const visible = async (t) => { const l = await find(t); return (await l.count()) > 0 && l.first().isVisible(); };

  /** Interactive elements only: a cheap look before deciding what to touch. */
  const probe = (limit = 150) => page.evaluate((max) => {
    const out = [];
    for (const el of document.querySelectorAll('button,a[href],input,select,textarea,summary,[role="button"],[role="tab"],[role="combobox"],[role="switch"],[role="option"],[role="menuitem"]')) {
      const r = el.getBoundingClientRect();
      if (out.length >= max || (!r.width && !r.height)) continue;
      const name = (el.getAttribute("aria-label") || el.labels?.[0]?.textContent || el.getAttribute("placeholder") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
      out.push({ role: el.getAttribute("role") || el.type || el.tagName.toLowerCase(), name, disabled: el.disabled === true || el.getAttribute("aria-disabled") === "true", href: el.getAttribute("href") || undefined });
    }
    return out;
  }, limit);

  /** Evidence for a person: screenshot, accessibility tree and text, never overwritten. */
  async function snap(name) {
    const shot = file(name, "png");
    await page.screenshot({ path: shot, fullPage: true });
    const got = { shot, aria: await aria(), text: await text() };
    writeFileSync(file(name, "aria.txt"), got.aria);
    writeFileSync(file(name, "text.txt"), got.text);
    journal.artifacts.push(shot, file(name, "aria.txt"), file(name, "text.txt"));
    return got;
  }

  async function waitUntil(fn, { ms = env.aiMs, every = 500, label = "condition" } = {}) {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const v = await Promise.resolve(fn()).catch(() => false);
      if (v) return { ms: Date.now() - t0, value: v };
      await sleep(every);
    }
    throw new Error(`waited ${ms} ms and it never happened: ${label}`);
  }
  const enabled = async (t) => { const l = await find(t); return (await l.count()) > 0 && l.first().isEnabled(); };
  const waitEnabled = (t, o) => waitUntil(() => enabled(t), { label: `enabled ${JSON.stringify(t)}`, ...o });
  const waitForText = (n, o) => waitUntil(async () => { const s = await text(); return n instanceof RegExp ? n.test(s) : s.includes(n); }, { label: `text ${n}`, ...o });

  /** One-shot generation: the text grows, then holds. Never throws: "never settled" is a finding. */
  async function waitSettled(before, { ms = env.aiMs, hold = 6000, growBy = 40 } = {}) {
    const t0 = Date.now();
    let last = before;
    let changed = t0;
    while (Date.now() - t0 < ms) {
      await sleep(1500);
      const now = await text();
      if (now !== last) { last = now; changed = Date.now(); }
      if (last.length > before.length + growBy && Date.now() - changed >= hold) return { settled: true, ms: Date.now() - t0, text: last };
    }
    return { settled: false, ms: Date.now() - t0, text: last };
  }
  /** Chat: the composer goes busy and comes back. A text-growth wait is fooled by the user's own bubble. */
  async function waitReply(send, { composer = { css: "textarea" }, ms = env.aiMs } = {}) {
    await waitEnabled(composer, { ms: env.stepMs });
    const t0 = Date.now();
    await send();
    const busy = await waitUntil(async () => !(await enabled(composer)), { ms: 5000, every: 100, label: "composer busy" }).then(() => true, () => false);
    const settled = await waitEnabled(composer, { ms }).then(() => true, () => false);
    return { settled, busy, ms: Date.now() - t0, text: await text() }; // busy:false = wrong signal for this surface
  }

  const act = (verb) => async (t, ...args) => { log(verb, { t: String(t?.name || t?.css || t?.label || t) }); await (await find(t))[verb](...args, { timeout: env.stepMs }); };
  const call = (method) => async (route, data, { allow = [] } = {}) => {
    const r = await context.request[method](env.base + route, { timeout: 180_000, ...(data === undefined ? {} : { data }) });
    V.assertStatus(r.status(), `${method} ${route}`, allow);
    if (method !== "get") journal.writes.push({ via: "api", method, route });
    return { status: r.status(), json: await r.json().catch(() => null) };
  };

  return {
    page, context, env, journal, log, sleep,
    goto: async (route) => { const r = await page.goto(route.startsWith("http") ? route : env.base + route, { waitUntil: "domcontentloaded", timeout: 45_000 }); await sleep(env.settleMs); log("goto", { route, status: r?.status() }); return r?.status(); },
    url: () => page.url(), text, aria, probe, snap, visible, find,
    count: (t) => (typeof t === "string" ? page.getByText(t) : locate(t)).count(), // never throws on many
    evaluate: (fn, arg) => page.evaluate(fn, arg),
    click: act("click"), fill: act("fill"), check: act("check"), uncheck: act("uncheck"),
    press: (k) => page.keyboard.press(k), type: (s) => page.keyboard.type(s),
    waitUntil, waitEnabled, waitForText, waitSettled, waitReply,
    api: { get: (r, o) => call("get")(r, undefined, o), post: call("post"), patch: call("patch"), del: (r, o) => call("delete")(r, undefined, o) },
    /** Record what a UI step wrote, so a later run can tell residue from product data. */
    wrote: (what) => journal.writes.push({ via: "ui", what }),
    precondition: (n, v, d) => V.precondition(journal, n, v, d),
    expect: (n, v, d) => { const ok = V.expect(journal, n, v, d); process.stderr.write(`[${run}] ${ok ? "PASS" : "FAIL"} ${n}\n`); return ok; },
  };
}

/** Run body(helpers) in one browser. Always prints and saves the journal; the exit code is the verdict. */
export async function run(name, body) {
  mkdirSync(env.shotDir, { recursive: true });
  const taken = new Set(readdirSync(env.shotDir).filter((f) => f.endsWith("-journal.json")).map((f) => f.slice(0, -"-journal.json".length)));
  const id = V.freeRunName(taken, name);
  const journal = V.newJournal(id, { at: new Date().toISOString(), base: env.base, locale: env.locale || null, seeds: env.seeds, mode: env.cdp ? "attached" : env.profile ? "profile" : "fresh" });
  // A step that was not awaited fails later, outside this try. It must not pass or vanish.
  process.on("unhandledRejection", (x) => { journal.error ||= `not awaited: ${x?.message || x}`; });
  let app_;
  try {
    app_ = await boot();
    app_.page.on("pageerror", (x) => journal.pageErrors.push(x.message));
    app_.page.on("console", (m) => m.type() === "error" && journal.consoleErrors.push(m.text().slice(0, 300)));
    await body(helpers(app_, journal, id));
  } catch (x) {
    if (x instanceof V.NotEvaluated) journal.notEvaluated = x.message;
    else journal.error = String(x?.stack || x);
  } finally {
    await app_?.close().catch(() => {});
  }
  const { verdict, exit } = V.verdictOf(journal);
  journal.verdict = verdict;
  writeFileSync(path.join(env.shotDir, `${id}-journal.json`), JSON.stringify(journal, null, 2));
  console.log(JSON.stringify(journal, null, 2));
  process.exitCode = exit;
}
