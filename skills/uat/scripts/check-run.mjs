#!/usr/bin/env node
/**
 * check-run - is this UAT run's record complete and honest?
 *
 *   node check-run.mjs <run-dir> [--repo <root>] [--assemble] [--json]
 *
 * Reads findings.json and coverage.json (shapes: references/record.md) and prints how much was
 * evaluated, per level, naming every criterion that was not. It fails on what prose hides: a
 * planned journey with no verdict, a pass over unevaluated criteria, evidence that points at
 * nothing, a "resolved" finding with no live evidence or no ceiling.
 *
 *   --assemble  first merge the walkers' *.findings.json and *.coverage.json into the two files,
 *               keeping the plan already in coverage.json. Refuses when findings.json exists:
 *               L2 and recertify write into it.
 *
 * Exit: 0 complete, 1 violations, 2 the record cannot be read.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ENUM = {
  cert_level: ['L1', 'LC', 'L2', 'L1+L2'],
  type: ['missing-feature', 'quality-gap', 'broken-flow', 'confusion', 'trust', 'strength'],
  severity: ['blocker', 'major', 'minor', 'polish'],
  verdict: ['confirmed', 'refuted', 'uncertain'],
  resolution: ['open', 'fixed', 'resolved-verified', 'regressed', 'by-design', 'accepted'],
};
const STATES = ['pass', 'fail', 'not_evaluated', 'not_provoked', 'not_evaluable'];
const judged = (s) => s === 'pass' || s === 'fail';
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);

/** Paths named in one evidence string: `a/b.ts:42`, `shots/x.png`, `shots/x.{png,text.txt}`. */
export function pathsIn(evidence) {
  let s = String(evidence);
  for (let m; (m = /(\S*)\{([^{}\s]+)\}(\S*)/.exec(s));) {
    s = s.replace(m[0], () => m[2].split(',').map((x) => m[1] + x + m[3]).join(' '));
  }
  return [...s.matchAll(/([\w@()[\]./\\-]*[\w)\]]\.\w+)(?::(\d+))?/g)]
    .map((m) => ({ file: m[1], line: m[2] ? Number(m[2]) : null }));
}

export function audit({ findings, coverage }, { exists, lineCount, pruned = false }) {
  const bad = [];
  const say = (where, msg) => bad.push(`${where}: ${msg}`);
  const live = (items) => list(items).flatMap(pathsIn).some((p) => p.line === null && exists(p.file));

  const ids = new Set();
  for (const f of findings) {
    const at = f.id || '(finding with no id)';
    if (!f.id || ids.has(f.id)) say(at, 'id missing or used twice');
    ids.add(f.id);
    for (const k of ['journey', 'character', 'title', 'got']) if (!f[k]) say(at, `no ${k}`);
    for (const [k, allowed] of Object.entries(ENUM)) {
      if (f.type === 'strength' && k !== 'cert_level' && k !== 'type') continue;
      if (!allowed.includes(f[k])) say(at, `${k} is ${JSON.stringify(f[k] ?? null)}, expected ${allowed.join(' | ')}`);
    }
    const ev = list(f.evidence);
    if (!ev.length) say(at, 'no evidence');
    else if (f.cert_level === 'LC') { if (!ev.some((x) => String(x).startsWith('transcript:'))) say(at, 'LC evidence must be transcript:<run>/<conversation>#<turn>'); }
    else if (f.cert_level === 'L1') {
      const refs = ev.flatMap(pathsIn).filter((p) => p.line);
      if (!refs.some((p) => lineCount(p.file) >= p.line)) say(at, 'no file:line that resolves in the repository');
    } else if (!pruned && !live(ev)) say(at, 'live finding with no capture that exists');
    if (['resolved-verified', 'by-design'].includes(f.resolution) && !f.ceiling) say(at, `${f.resolution} with no ceiling`);
    if (f.resolution === 'resolved-verified' && !pruned && !live([...list(f.recertify_evidence), ...ev])) say(at, 'resolved-verified with no live capture; "fixed" is the honest word');
  }

  const key = (r) => `${r.character} x ${r.journey}`;
  const tally = {};
  const open = [];
  for (const c of coverage.criteria) {
    const at = `${key(c)} ${c.level} "${c.criterion}"`;
    if (!STATES.includes(c.state)) { say(at, `state is ${JSON.stringify(c.state ?? null)}`); continue; }
    const t = (tally[c.level] ||= { pass: 0, fail: 0, not_evaluated: 0 });
    t[judged(c.state) ? c.state : 'not_evaluated'] += 1;
    if (judged(c.state)) { if (!list(c.evidence).length) say(at, `${c.state} with no evidence`); }
    else { open.push(`${at} - ${c.state}: ${c.reason || '?'}`); if (!c.reason) say(at, `${c.state} with no reason`); }
  }
  for (const p of coverage.planned) for (const level of list(p.levels)) {
    const at = `${key(p)} ${level}`;
    const v = coverage.verdicts.find((x) => key(x) === key(p) && x.level === level);
    const rows = coverage.criteria.filter((x) => key(x) === key(p) && x.level === level);
    if (!v) { say(at, 'planned, no verdict (use "not-run" with a reason)'); continue; }
    if (v.verdict === 'not-run') { if (!v.reason) say(at, 'not-run with no reason'); open.push(`${at} - whole journey not run: ${v.reason || '?'}`); continue; }
    if (!rows.length) say(at, `${v.verdict} with no criteria recorded`);
    if (v.verdict === `${level}-pass`) {
      if (rows.some((r) => r.state === 'fail')) say(at, 'pass with a failed criterion');
      // At L1 an unjudged criterion is the handoff to L2. At L2 there is nowhere left to defer it.
      if (level === 'L2' && rows.some((r) => !judged(r.state))) say(at, 'L2-pass over criteria nobody evaluated');
    }
  }
  return { bad, tally, open };
}

function main() {
  const argv = process.argv.slice(2);
  const opt = (n) => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; };
  const repo = path.resolve(opt('--repo') || process.cwd());
  const dir = argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--repo');
  const quit = (msg) => { console.error(`check-run: ${msg}`); process.exit(2); };
  if (!dir || !fs.existsSync(dir)) quit('usage: check-run.mjs <run-dir> [--repo <root>] [--assemble] [--json]');
  const read = (f) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { return quit(`${f}: ${e.message}`); } };
  const rows = (j, f) => (Array.isArray(j) ? j : Array.isArray(j?.findings) ? j.findings : quit(`${f} holds no findings array`));

  if (argv.includes('--assemble')) {
    if (fs.existsSync(path.join(dir, 'findings.json'))) quit('findings.json already exists; edit it, or move it aside to assemble again');
    const parts = (suffix) => fs.readdirSync(dir).filter((f) => f.endsWith(suffix)).sort();
    // The plan was written first. Keep it: it is how a walker that never reported shows up.
    const cov = { planned: [], criteria: [], verdicts: [], ...(fs.existsSync(path.join(dir, 'coverage.json')) ? read('coverage.json') : {}) };
    const had = new Set(cov.planned.map((p) => `${p.character} ${p.journey}`));
    for (const f of parts('.coverage.json')) {
      const c = read(f);
      cov.planned.push(...list(c.planned).filter((p) => !had.has(`${p.character} ${p.journey}`)));
      for (const k of ['criteria', 'verdicts']) cov[k].push(...list(c[k]));
    }
    if (!parts('.findings.json').length) quit('no *.findings.json from any walker');
    fs.writeFileSync(path.join(dir, 'findings.json'), `${JSON.stringify(parts('.findings.json').flatMap((f) => rows(read(f), f)), null, 2)}\n`);
    fs.writeFileSync(path.join(dir, 'coverage.json'), `${JSON.stringify(cov, null, 2)}\n`);
  }
  const findings = rows(read('findings.json'), 'findings.json');
  const coverage = { planned: [], criteria: [], verdicts: [], ...read('coverage.json') };
  if (!coverage.planned.length) quit('coverage.json plans nothing, so nothing can be counted as missing');
  const at = (f) => [path.join(dir, f), path.join(repo, f)].find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
  // A bare capture name counts when the run directory holds it somewhere below.
  const captured = new Set(fs.readdirSync(dir, { recursive: true }).map((f) => path.basename(String(f))));
  const { bad, tally, open } = audit({ findings, coverage }, {
    exists: (f) => !!at(f) || (path.basename(f) === f && captured.has(f)),
    lineCount: (f) => (at(f) ? fs.readFileSync(at(f), 'utf8').split('\n').length : 0),
    pruned: fs.existsSync(path.join(dir, 'PRUNED.md')),
  });
  if (argv.includes('--json')) console.log(JSON.stringify({ findings: findings.length, tally, open, bad }, null, 2));
  else {
    for (const [level, t] of Object.entries(tally)) {
      const n = t.pass + t.fail + t.not_evaluated;
      console.log(`${level}: ${t.pass + t.fail} of ${n} criteria evaluated (${t.pass} pass, ${t.fail} fail, ${t.not_evaluated} not evaluated)`);
    }
    for (const o of open) console.log(`  not evaluated: ${o}`);
    const count = (v) => findings.filter((f) => f.type !== 'strength' && f.verdict === v).length;
    console.log(`findings: ${count('confirmed')} confirmed, ${count('uncertain')} uncertain, ${count('refuted')} refuted; ${findings.filter((f) => f.type === 'strength').length} strengths`);
    for (const b of bad) console.log(`VIOLATION ${b}`);
  }
  process.exit(bad.length ? 1 : 0);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
