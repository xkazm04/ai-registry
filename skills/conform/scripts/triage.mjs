#!/usr/bin/env node
/**
 * triage - which recorded conform verdicts still stand, and which pairs need a judge.
 *
 *   node triage.mjs [--subject <slug>] [--context <id, name or path>] [--stale]
 *                   [--project <dir>] [--registry <dir>] [--limit <n>] [--json]
 *
 * READ-ONLY. It writes nothing in the project or the registry.
 *
 * A verdict is a claim about two documents: the subject's rules and the context's code. It
 * can be left alone only when neither has moved, and both questions are answerable from git
 * without a model. So each pair lands in one bucket:
 *
 *   rejudge        the golden path or a technique changed since the verdict (or history is unreadable)
 *   recheck        the rules hold, but a cited file changed, an anchor broke, or the verdict leans on
 *                  another context's verdict that is itself in question
 *   unjudged       no verdict yet, on a governed context
 *   context-moved  rules and cited files hold; other files of the context changed
 *   restamp        the digest moved but the golden path and every technique are identical, and the
 *                  context's code is unchanged: only the stamp is out of date
 *   settled        nothing moved
 *   weak           no verdict, on a context the declared domains barely cover
 *   no-code        the context lists no file that exists
 *
 * Limit: "since the verdict" is read from commit dates on the first-parent line. A commit older than
 * the verdict that reached this checkout later (a pull from another machine) reads as already seen, so
 * a restamp still needs its printed anchors read.
 *
 * Every uncertainty falls towards `rejudge` or `recheck`: a failed git call counts as a change.
 * The map's own `stale` and `revisionsBehind` are ignored, because they were computed when the
 * map was built and the registry has moved since.
 *
 * Exit 0 = ran (work or no work); 2 = could not run.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const OK = 0, FATAL = 2;
export const BUCKETS = ['rejudge', 'recheck', 'unjudged', 'context-moved', 'restamp', 'settled', 'weak', 'no-code'];
export const WORK = new Set(['rejudge', 'recheck', 'unjudged']);

class Fatal extends Error {}
const posix = (p) => String(p).replace(/\\/g, '/');
const dirOf = (p) => path.posix.dirname(posix(p));

/** Every `path:line` in an evidence string, once each. */
export function anchorsIn(evidence) {
  const out = new Map();
  for (const m of String(evidence ?? '').matchAll(/([A-Za-z0-9_.@$+~()[\]/-]*[A-Za-z0-9_$\])-]\.[A-Za-z0-9]+):(\d+)/g)) {
    const file = m[1].replace(/^[([]+(?=[^)\]]*$)/, '');
    out.set(`${file}:${m[2]}`, { path: file, line: Number(m[2]) });
  }
  return [...out.values()];
}

/** Where the anchored line went, given the file's lines at the verdict and now. */
export function relocate(line, before, now) {
  const text = before?.[line - 1]?.trim();
  if (!text) return { status: 'unknown' };
  if (now[line - 1]?.trim() === text) return { status: 'same' };
  // A brace or a bare keyword sits on many lines and identifies none of them.
  if ((text.match(/[A-Za-z0-9]/g) ?? []).length < 6) return { status: 'unknown' };
  const was = text.slice(0, 110);
  const hits = now.flatMap((l, i) => (l.trim() === text ? [i + 1] : []));
  if (hits.length === 1) return { status: 'moved', line: hits[0], was };
  return hits.length ? { status: 'ambiguous', lines: hits.slice(0, 5), was } : { status: 'gone', was };
}

/** The bucket, from facts already established. Order is the policy. */
export function bucketOf(f) {
  if (!f.hasCode) return 'no-code';
  if (!f.state || f.state === 'unknown') return f.weak ? 'weak' : 'unjudged';
  if (f.rules !== 'same') return 'rejudge';
  if (f.anchorBroken || f.citedChanged || f.historyUnreadable) return 'recheck';
  if (f.contextChanged) return f.sameDigest ? 'context-moved' : 'recheck';
  return f.sameDigest ? 'settled' : 'restamp';
}

/** One row per context, from either context-map shape: key -> declared files. */
export function contextFiles(doc) {
  const out = new Map();
  const push = (c, group) => {
    const files = (c.file_paths ?? c.filePaths ?? []).map(posix);
    const g = c.group ?? group;
    for (const key of [c.id, g ? `${g}/${c.name}` : c.name]) if (key) out.set(key, files);
  };
  for (const c of doc?.contexts ?? []) push(c, null);
  for (const g of doc?.groups ?? []) for (const c of g.contexts ?? []) if (c && typeof c === 'object') push(c, g.name);
  for (const c of doc?.ungrouped ?? []) if (c && typeof c === 'object') push(c, null);
  return out;
}

const git = (cwd, args) => {
  try {
    return execFileSync('git', ['-C', cwd, ...args], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024, windowsHide: true,
      env: { ...process.env, GIT_OPTIONAL_LOCKS: '0' },
    });
  } catch { return null; }
};
const lines = (s) => (s ?? '').split(/\r?\n/).filter(Boolean);
/** Mainline (first-parent) commits, newest first, each with what it changed; null when git cannot say. */
const mainline = (cwd, args) => {
  const out = git(cwd, ['log', '--first-parent', '-m', '--name-status', '--no-renames', '--relative', '--format=@%H %ct', 'HEAD', ...args]);
  if (out === null) return null;
  const commits = [];
  for (const l of lines(out)) {
    if (l[0] === '@' && /^@[0-9a-f]{40,64} \d+$/.test(l)) { const [sha, ct] = l.slice(1).split(' '); commits.push({ sha, ct: Number(ct), files: [] }); }
    else { const [st, f] = l.split('\t'); if (f) commits.at(-1)?.files.push([posix(f), st]); }
  }
  return commits;
};
const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '')); } catch { return null; } };

function resolveRegistry(explicit, project) {
  const fromManifest = () => {
    try {
      const m = /^\s*local:\s*["']?([^"'#\r\n]+)/m.exec(fs.readFileSync(path.join(project, '.ai', 'manifest.yaml'), 'utf8'));
      return m ? path.resolve(project, m[1].trim()) : null;
    } catch { return null; }
  };
  const own = path.resolve(path.dirname(fs.realpathSync(fileURLToPath(import.meta.url))), '..', '..', '..');
  if (explicit) {
    if (!fs.existsSync(path.join(explicit, 'knowledge'))) throw new Fatal(`no knowledge/ under --registry ${explicit}`);
    return path.resolve(explicit);
  }
  const found = [process.env.AI_REGISTRY_DIR, fromManifest(), own].filter(Boolean).find((d) => fs.existsSync(path.join(d, 'knowledge')));
  if (!found) throw new Fatal('no registry checkout found (AI_REGISTRY_DIR, manifest registry.local)');
  return path.resolve(found);
}

export function triage({ project, registry, subject = null, context = null, stale = false, limit = Infinity }) {
  const mapPath = path.join(project, '.ai', 'registry-map.json');
  if (!fs.existsSync(mapPath)) throw new Fatal(`no registry map at ${mapPath}`);
  const map = readJson(mapPath);
  if (!Array.isArray(map?.contexts)) throw new Fatal(`${mapPath} is not a registry map`);
  const detail = readJson(path.join(project, '.ai', 'conform-detail.json'))?.pairs ?? {};
  const declared = contextFiles(readJson(path.join(project, 'context-map.json')));
  const notes = [];

  const indexes = {};
  const indexOf = (bundle) => {
    if (!(bundle in indexes)) {
      indexes[bundle] = readJson(path.join(registry, 'knowledge', bundle, 'index.json'))?.subjects ?? {};
      // Digests from another session's uncommitted regeneration name a document no commit holds.
      const dirty = git(registry, ['status', '--porcelain', '--', `knowledge/${bundle}/index.json`]);
      if (dirty?.trim()) notes.push(`${bundle}/index.json is uncommitted in the registry checkout: its digests may not be in history yet`);
    }
    return indexes[bundle];
  };

  // ---- axis 1: did the rules move? Applications and evidence do not bind, so they do not count.
  let touches = null;                       // subject folder -> mainline commits that touched it, newest first
  const touchesOf = (dir) => {
    if (!touches) {
      touches = new Map();
      for (const c of mainline(registry, ['--', 'knowledge']) ?? []) {
        for (const [f] of c.files) {
          const d = f.replace(/\/(techniques|applications)\/.*$/, '').replace(/\/[^/]+\.[a-z]+$/, '');
          const list = touches.get(d) ?? touches.set(d, []).get(d);
          if (list.at(-1)?.sha !== c.sha) list.push({ sha: c.sha, ct: c.ct, files: [] });
          list.at(-1).files.push(f);
        }
      }
    }
    return touches.get(dir) ?? [];
  };
  const rulesCache = new Map();
  const rulesSince = (s, entry, ts) => {
    if (!entry) return { rules: 'unreadable', why: 'the subject is not in the registry index' };
    if (s.evaluatedAgainst && s.evaluatedAgainst === entry.digest) return { rules: 'same', sameDigest: true };
    const key = `${entry.file}|${s.evaluatedRevision}|${ts}`;
    if (!rulesCache.has(key)) rulesCache.set(key, rulesDiff(s, entry, ts));
    return rulesCache.get(key);
  };
  const rulesDiff = (s, entry, ts) => {
    const dir = dirOf(entry.file);
    const isRule = (f) => f === entry.file || f.startsWith(`${dir}/techniques/`);
    const moved = (names, base) => ({
      rules: 'moved', why: `rules changed: ${names.join(', ')}`,
      read: `git -C ${posix(registry)} diff ${base} -- ${entry.file} ${dir}/techniques`,
    });
    // The log answers "moved" cheaply when commits after the verdict edit a rule. "Same" is only ever
    // proved by the diff below, because a digest can also differ through a change of digest format.
    const all = touchesOf(dir);
    const behind = Number.isInteger(s.evaluatedRevision) && Number.isInteger(entry.revision) ? entry.revision - s.evaluatedRevision : 0;
    const since = all.slice(0, Math.max(0, behind, all.filter((c) => c.ct > Date.parse(ts) / 1000).length));
    if (since[0]?.files.some(isRule)) {
      return moved([...new Set(since.flatMap((c) => c.files).filter(isRule))].map((f) => f.slice(dir.length + 1)), `${since.at(-1).sha.slice(0, 10)}~1`);
    }
    let base = null;
    if (Number.isInteger(s.evaluatedRevision) && s.evaluatedRevision > 0) {
      // revision = the count of commits that touched the folder, so the verdict's commit is that many from the root.
      const revs = lines(git(registry, ['rev-list', 'HEAD', '--', dir]));
      const at = revs[revs.length - s.evaluatedRevision];
      if (at && Number(git(registry, ['rev-list', '--count', at, '--', dir])) === s.evaluatedRevision) base = at;
    } else if (s.evaluatedAt) base = lines(git(registry, ['rev-list', '-1', `--before=${ts}`, 'HEAD']))[0] ?? null;
    if (!base) return { rules: 'unreadable', why: 'the version it was judged against cannot be found in registry history' };
    const diff = git(registry, ['diff', '--name-only', '--no-renames', base, '--', dir]);
    if (diff === null) return { rules: 'unreadable', why: 'git diff failed in the registry' };
    const names = lines(diff).filter(isRule).map((f) => f.slice(dir.length + 1));
    return names.length ? moved(names, base.slice(0, 10)) : { rules: 'same', sameDigest: false };
  };

  // ---- axis 2: did the code move? Mainline order, so a branch merged late counts from its merge.
  const log = mainline(project, []);
  const touched = new Map();                // file -> index of the newest mainline commit that touched it
  const addedIn = new Map();                // folder -> [file, index] of additions
  (log ?? []).forEach((c, i) => c.files.forEach(([f, st]) => {
    if (!touched.has(f)) touched.set(f, i);
    if (st === 'A') (addedIn.get(dirOf(f)) ?? addedIn.set(dirOf(f), []).get(dirOf(f))).push([f, i]);
  }));
  const work = git(project, ['diff', '--name-status', '--no-renames', '--relative', 'HEAD']);
  for (const l of lines(work)) touched.set(posix(l.split('\t')[1]), -1);
  for (const f of lines(git(project, ['ls-files', '--others', '--exclude-standard'])).map(posix)) {
    touched.set(f, -1);
    (addedIn.get(dirOf(f)) ?? addedIn.set(dirOf(f), []).get(dirOf(f))).push([f, -1]);
  }
  const baseIndex = new Map();
  const codeSince = (ts) => {
    if (!log || work === null) return null;
    if (!baseIndex.has(ts)) baseIndex.set(ts, log.findIndex((c) => c.ct <= Date.parse(ts) / 1000));
    const at = baseIndex.get(ts);
    return at < 0 ? null : { base: log[at].sha, changed: (f) => (touched.get(f) ?? Infinity) < at, added: (dir) => (addedIn.get(dir) ?? []).filter(([, i]) => i < at).map(([f]) => f) };
  };

  const fileCache = new Map();
  const exists = (rel) => { try { return fs.statSync(path.join(project, rel)).isFile(); } catch { return false; } };
  const linesNow = (rel) => {
    if (!fileCache.has(rel)) fileCache.set(rel, exists(rel) ? fs.readFileSync(path.join(project, rel), 'utf8').split(/\r?\n/) : null);
    return fileCache.get(rel);
  };

  const wanted = context && posix(context).replace(/\/+$/, '');
  const inContext = (c, files) => !wanted || [c.context, c.name, `${c.group}/${c.name}`].includes(wanted)
    || files.some((f) => f === wanted || f.startsWith(`${wanted}/`));

  const rows = [];
  for (const c of map.contexts) {
    const files = [...new Set([...(declared.get(c.context) ?? declared.get(`${c.group}/${c.name}`) ?? []), ...(c.paths ?? []).map(posix)])];
    if (!inContext(c, files)) continue;
    const live = files.filter((f) => exists(f));
    const dirs = new Set(live.map(dirOf));
    for (const s of c.subjects ?? []) {
      if (subject && s.subject !== subject) continue;
      const entry = indexOf(s.bundle)[s.subject];
      const judged = Boolean(s.state) && s.state !== 'unknown';
      const anchors = judged ? anchorsIn(s.evidence) : [];
      const row = {
        context: c.context, name: c.name, subject: s.subject, bundle: s.bundle, state: s.state ?? 'unknown', confidence: s.confidence ?? null,
        weak: c.governance === 'weak', arrived: Boolean(c.arrived), priorNotApplicable: s.priorNotApplicable ?? 0, why: [], files: live.length,
      };
      const facts = { state: s.state, weak: row.weak, hasCode: live.length > 0 || anchors.some((a) => exists(a.path)) };
      if (judged && facts.hasCode) {
        Object.assign(row, { evidence: s.evidence ?? null, evaluatedAt: s.evaluatedAt ?? null, evaluatedRevision: s.evaluatedRevision ?? null, revision: entry?.revision ?? null });
        const d = detail[`${c.context}/${s.subject}`];
        const ts = d && d.state === s.state && d.evaluatedAt === s.evaluatedAt && d.evaluatedTs ? d.evaluatedTs : `${String(s.evaluatedAt ?? '').slice(0, 10)}T00:00:00Z`;
        const r = rulesSince(s, entry, ts);
        Object.assign(facts, { rules: r.rules, sameDigest: Boolean(r.sameDigest) });
        if (r.why) row.why.push(r.why);
        if (r.read) row.read = r.read;
        const code = s.evaluatedAt ? codeSince(ts) : null;
        if (!code) { facts.historyUnreadable = true; row.why.push('no readable code history since the verdict'); }
        else {
          const cited = [...new Set(anchors.map((a) => a.path))];
          const citedChanged = cited.filter(code.changed);
          // A fix can land in a new file beside the cited one, so additions in the context's folders count.
          const others = [...new Set([...files.filter(code.changed), ...[...dirs].flatMap(code.added)])].filter((f) => !cited.includes(f));
          Object.assign(facts, { citedChanged: citedChanged.length > 0, contextChanged: others.length > 0 });
          if (citedChanged.length) { row.why.push(`cited file changed: ${citedChanged.join(', ')}`); row.readCode = `git diff ${code.base.slice(0, 10)} -- ${citedChanged.join(' ')}`; }
          if (others.length) row.why.push(`${others.length} other file(s) of the context changed: ${others.slice(0, 3).join(', ')}`);
          Object.assign(row, { codeBase: code.base, citedChanged });
        }
        row.anchors = anchors.map((a) => {
          const now = linesNow(a.path);
          const text = now?.[a.line - 1];
          const status = !now ? 'missing file' : text === undefined ? 'past end of file' : !text.trim() ? 'blank line' : 'present';
          return { ...a, status, text: status === 'present' ? text.trim().slice(0, 110) : null };
        });
        const broken = row.anchors.filter((a) => a.status !== 'present');
        facts.anchorBroken = broken.length > 0 || anchors.length === 0;
        if (broken.length) row.why.push(`anchor broken: ${broken.map((a) => `${a.path}:${a.line} (${a.status})`).join(', ')}`);
        if (!anchors.length) row.why.push('the evidence carries no path:line anchor');
      } else if (!facts.hasCode) row.why.push(files.length ? 'none of the listed files exists' : 'the context lists no files');
      row.bucket = bucketOf(facts);
      row.sameDigest = Boolean(facts.sameDigest);
      if (stale && (!judged || row.sameDigest)) continue;
      rows.push(row);
    }
  }

  // A verdict that cites a sibling context's verdict is only as settled as that one.
  for (const r of rows) {
    if (!['settled', 'restamp', 'context-moved'].includes(r.bucket)) continue;
    const lean = rows.find((o) => o !== r && o.subject === r.subject && ['rejudge', 'recheck'].includes(o.bucket) && o.name?.length > 5 && String(r.evidence).includes(o.name));
    if (lean) { r.bucket = 'recheck'; r.why.push(`leans on ${lean.name}, which needs a judge`); }
  }

  const density = new Map();
  for (const r of rows) if (r.bucket === 'unjudged') density.set(r.context, (density.get(r.context) ?? 0) + 1);
  const rank = (r) => [
    BUCKETS.indexOf(r.bucket),
    r.bucket === 'unjudged' ? (r.priorNotApplicable ? 1 : 0) : ['deviation', 'conformant', 'not-applicable'].indexOf(r.state),
    r.arrived ? 0 : 1, r.confidence === 'strong' ? 0 : 1, -(density.get(r.context) ?? 0),
  ];
  rows.sort((a, b) => { const x = rank(a), y = rank(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return String(a.name).localeCompare(String(b.name)); });

  // Follow a moved line for the rows that will be read: one git call per cited file, so only those.
  const shown = Object.fromEntries(BUCKETS.map((b) => [b, 0]));
  const oldCache = new Map();
  for (const r of rows) {
    if (++shown[r.bucket] > limit || !['rejudge', 'recheck'].includes(r.bucket) || !r.codeBase) continue;
    for (const a of r.anchors.filter((x) => r.citedChanged.includes(x.path))) {
      const now = linesNow(a.path);
      const key = `${r.codeBase}:./${a.path}`;
      if (now && !oldCache.has(key)) oldCache.set(key, git(project, ['show', key])?.split(/\r?\n/) ?? null);
      if (now && oldCache.get(key)) a.since = relocate(a.line, oldCache.get(key), now);
    }
  }

  const counts = Object.fromEntries(BUCKETS.map((b) => [b, rows.filter((r) => r.bucket === b).length]));
  const states = {};
  for (const r of rows) states[r.state] = (states[r.state] ?? 0) + 1;
  const orphans = (map.orphans ?? []).filter((o) => !subject || o.subjects?.some((s) => s.subject === subject)).map((o) => o.name ?? o.context);
  if (orphans.length) notes.push(`${orphans.length} orphaned context(s) hold verdicts${subject ? ' on this subject' : ''}: ${orphans.slice(0, 5).join(', ')}`);
  if (subject && !rows.length && !stale) {
    const home = (map.domains ?? Object.keys(map.bundleDigests ?? {})).find((b) => indexOf(b)[subject]);
    notes.push(home ? `the registry has ${home}/${subject}, but this map pairs it with no context${context ? ' in the selection' : ''}` : `no bundle this repo declares has a subject "${subject}"`);
  }
  return {
    project: map.project ?? path.basename(project), mapBuilt: map.generatedAt ?? null, contexts: map.contexts.length,
    selection: { subject, context, stale }, pairs: rows.length, work: rows.filter((r) => WORK.has(r.bucket)).length, counts, states, notes, rows,
  };
}

function print(r, limit) {
  const pick = [r.selection.subject && `--subject ${r.selection.subject}`, r.selection.context && `--context ${r.selection.context}`, r.selection.stale && '--stale'].filter(Boolean).join(' ') || 'whole map';
  console.log(`conform triage: ${r.project} (map built ${r.mapBuilt}), ${pick}: ${r.pairs} pair(s)`);
  console.log(`  ${BUCKETS.map((b) => `${b} ${r.counts[b]}`).join(' | ')}`);
  console.log(`  states: ${Object.entries(r.states).map(([k, n]) => `${k} ${n}`).join(' | ') || 'none'}`);
  for (const n of r.notes) console.log(`  note: ${n}`);
  console.log(r.work ? `WORK: ${r.work} pair(s) need a judge` : 'NO WORK: no pair in this selection needs a judge');
  for (const b of BUCKETS) {
    const all = r.rows.filter((x) => x.bucket === b);
    if (!all.length) continue;
    const quiet = !['rejudge', 'recheck', 'restamp', 'context-moved'].includes(b);
    console.log(`\n${b} (${all.length})`);
    for (const x of all.slice(0, limit)) {
      const tags = [x.state, x.confidence, x.weak && 'weak context', x.arrived && 'arrived', x.priorNotApplicable && `not-applicable in ${x.priorNotApplicable} other contexts`].filter(Boolean).join(', ');
      console.log(`- ${x.name} x ${x.subject} [${tags}]${x.evaluatedAt ? ` judged ${x.evaluatedAt}${x.evaluatedRevision ? ` at r${x.evaluatedRevision}` : ''}${x.revision ? `, now r${x.revision}` : ''}` : ''}`);
      for (const w of x.why) console.log(`    ${w}`);
      if (quiet) continue;
      if (x.read) console.log(`    read: ${x.read}`);
      if (x.readCode) console.log(`    read: ${x.readCode}`);
      for (const a of x.anchors ?? []) {
        const s = a.since;
        const went = { moved: () => ` -> now :${s.line}`, ambiguous: () => ` -> one of ${s.lines.map((n) => `:${n}`).join(' ')}`, gone: () => ' -> GONE, it was' }[s?.status]?.() ?? '';
        console.log(`    ${a.path}:${a.line}${went} | ${went ? s.was : a.text ?? a.status}`);
      }
    }
    if (all.length > limit) console.log(`  ... ${all.length - limit} more (raise --limit, or --json)`);
  }
}

function main(argv) {
  const usage = 'usage: triage.mjs [--subject <slug>] [--context <id, name or path>] [--stale] [--project <dir>] [--registry <dir>] [--limit <n>] [--json]';
  const o = { stale: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') { console.log(usage); return OK; }
    if (a === '--stale' || a === '--json') { o[a.slice(2)] = true; continue; }
    if (['--subject', '--context', '--project', '--registry', '--limit'].includes(a) && argv[i + 1] && !argv[i + 1].startsWith('--')) { o[a.slice(2)] = argv[++i]; continue; }
    console.error(`triage: bad argument ${a}\n${usage}`);
    return FATAL;
  }
  try {
    const project = path.resolve(o.project ?? (git(process.cwd(), ['rev-parse', '--show-toplevel'])?.trim() || process.cwd()));
    const limit = Number(o.limit) > 0 ? Number(o.limit) : o.subject || o.context ? 40 : 8;
    const r = triage({ project, registry: resolveRegistry(o.registry, project), subject: o.subject, context: o.context, stale: o.stale, limit });
    if (o.json) console.log(JSON.stringify(r, null, 2)); else print(r, limit);
    return OK;
  } catch (e) {
    console.error(`triage: ${e.message}`);
    return FATAL;
  }
}

const self = fs.realpathSync(fileURLToPath(import.meta.url));
const invoked = process.argv[1] ? (() => { try { return fs.realpathSync(path.resolve(process.argv[1])); } catch { return null; } })() : null;
if (invoked === self) process.exitCode = main(process.argv.slice(2));
