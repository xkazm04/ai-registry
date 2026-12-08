#!/usr/bin/env node
/**
 * merge-ledger - the git merge driver for this registry's shared ledgers.
 *
 * Why it exists. The shift door (scripts/shift-land.mjs) applies a lander's ledger lines as
 * fragments to HEAD's copy, so two landers on one checkout never conflict. Two MACHINES do:
 * on 2026-11-08 a door push rebased nine local commits onto seventeen from another session,
 * and git's text merge stopped on .claude/skills/intake/SCORECARD.md, librarian/sources/index.md
 * and librarian/harvest/backlog.jsonl, because both sides had appended rows at the same place.
 * Every one of those conflicts was two independent appends, which no line merge can order.
 *
 * So this driver merges the way the door lands: it reads what the incoming side (%B) did to the
 * base (%O) as a fragment, and applies that fragment to the current side (%A) with the door's own
 * `applyFragment`, so each ledger keeps its insertion rule (sources index under the `## Mined`
 * delimiter, newest first; tables and SCORECARD rows at the end; a LESSONS `## ` block at the end;
 * backlog rows by id).
 *
 * What it reads as a side's change:
 *   - backlog.jsonl, per id over all three versions: equal lines stay, the only side that changed a
 *     row wins (an add and a removal are changes), and two different changes conflict. A version
 *     that holds one id twice, or a line that is not a row with an id, conflicts.
 *   - LESSONS.md: %B must be %O plus appended text; that text is the fragment.
 *   - the table ledgers: one side must be %O plus new entries where the door would put them. Those
 *     entries go onto the other side, which may hold any edit. %B is tried first, then %A. An entry
 *     is a row; in a SCORECARD it is the row and every line up to the next row, kept whole. In the
 *     sources index a new row counts if it is under `## Mined` or opens with a date, so a "Source
 *     classes" row is never taken for a mined one. An entry both sides added lands once.
 * Anything else exits 1, which git reports as a conflict. Nothing is guessed.
 *
 * Contract with git: no bytes on stdout. Exit 0 with the merged text written to %A, or exit 1 with
 * %A as it was. So a conflicted ledger holds OUR side and NO conflict markers: staging it unread
 * drops the incoming side. Read that with `git show :3:<path>`.
 *
 * Installed by scripts/install-merge-driver.mjs as
 *   merge.registry-ledger.driver = node scripts/merge-ledger.mjs %O %A %B %P
 * and named in .gitattributes for exactly the paths `ledgerRule` knows.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyFragment, ledgerRule, FragmentRefusal } from './shift-land.mjs';

export class LedgerConflict extends Error {}

const lf = (t) => t.replace(/\r\n/g, '\n');
const lines = (t) => lf(t).split('\n');
const idOf = (line) => { try { return JSON.parse(line).id ?? null; } catch { return null; } };
const isRow = (l) => l.startsWith('|') && l.trimEnd().endsWith('|');

function byId(target, text) {
  const m = new Map();
  for (const l of lines(text)) {
    if (!l.trim()) continue;
    const id = idOf(l);
    if (!id) throw new LedgerConflict(`${target}: a line is not a row with an id: ${l.slice(0, 80)}`);
    if (m.has(id)) throw new LedgerConflict(`${target}: one version holds row ${id} twice`);
    m.set(id, l);
  }
  return m;
}

function apply(target, current, fragment) {
  try { return applyFragment(target, current, fragment); } catch (e) {
    throw new LedgerConflict(e instanceof FragmentRefusal ? e.message : String(e));
  }
}

/** The text `side` appended to `base`, or null when it did anything else. */
function appendedText(base, side) {
  const head = base.replace(/\n+$/, '');
  if (!side.startsWith(head)) return null;
  const rest = side.slice(head.length);
  return rest === '' || rest.startsWith('\n') ? rest.replace(/^\n+/, '') : null;
}

const rowsIn = (text) => lines(text).filter((l) => l.trim());
const dense = (text) => `\n${rowsIn(text).join('\n')}\n`;
/** Whole lines only. Blank lines do not count: copies merged before 2026-12-08 lost theirs. */
const holds = (text, block) => dense(text).includes(dense(block));

/** The entries `side` added to `base` where the door adds them, or null when it did anything else. */
function newEntries(rule, base, side) {
  if (rule !== 'sources-index') {
    const text = appendedText(base, side);
    if (text === null) return null;
    const rows = rowsIn(text);
    if (rule === 'table-rows') return rows.every(isRow) ? rows : null;
    if (!rows.length) return [];
    return isRow(rows[0]) ? [text] : null;
  }
  const old = rowsIn(base);
  const rows = [];
  let at = 0;
  let mined = false;
  for (const l of rowsIn(side)) {
    if (l.startsWith('## ')) mined = l === '## Mined';
    if (l === old[at]) { at += 1; continue; }
    if (!isRow(l) || !(mined || /^\| \d{4}-\d{2}-\d{2} \|/.test(l))) return null;
    rows.push(l);
  }
  return at === old.length ? rows : null;
}

/** `added` less what `onto` added too. A SCORECARD text that `onto` holds only in part conflicts. */
function notYetIn(target, rule, base, onto, added) {
  const left = added.filter((e) => holds(base, e) || !holds(onto, e));
  if (rule === 'scorecard') {
    const old = new Set(lines(base));
    const held = new Set(lines(onto).filter((l) => isRow(l) && /[^|\s:-]/.test(l) && !old.has(l)));
    const twin = left.flatMap(lines).find((l) => held.has(l));
    if (twin) throw new LedgerConflict(`${target}: both sides added this row, with different text around it: ${twin.slice(0, 80)}`);
  }
  return left;
}

/** Pure. The merged ledger text for `target`, or a LedgerConflict. */
export function mergeLedger(target, base, ours, theirs) {
  const rule = ledgerRule(target);
  if (!rule) throw new LedgerConflict(`${target} is not a shared ledger`);
  base = lf(base); ours = lf(ours); theirs = lf(theirs);
  if (theirs === base || theirs === ours) return ours;
  if (ours === base) return theirs;

  if (rule === 'backlog') {
    const [O, A, B] = [base, ours, theirs].map((t) => byId(target, t));
    const changed = [];
    for (const [id, line] of B) {
      if (O.get(id) === line) continue;
      const a = A.get(id);
      if (a === line) continue; // both sides made the same change
      if (a !== O.get(id)) throw new LedgerConflict(`${target}: both sides changed row ${id}`);
      changed.push(line);
    }
    let out = changed.length ? apply(target, ours, changed.join('\n')) : ours;
    const gone = [...O.keys()].filter((id) => !B.has(id));
    if (gone.length) {
      const keep = [];
      for (const l of lines(out)) {
        const id = idOf(l);
        if (id && gone.includes(id)) {
          if (l !== O.get(id)) throw new LedgerConflict(`${target}: one side removed row ${id}, the other changed it`);
          continue;
        }
        keep.push(l);
      }
      out = keep.join('\n');
    }
    return out;
  }

  if (rule === 'lessons') {
    const added = appendedText(base, theirs);
    if (added === null) throw new LedgerConflict(`${target}: the incoming side did more than append`);
    if (!added.trim() || (holds(ours, added) && !holds(base, added))) return ours;
    return apply(target, ours, added);
  }

  // Table ledgers: sources index, applied.md, SCORECARD.
  let onto = ours;
  let added = newEntries(rule, base, theirs);
  if (!added) { onto = theirs; added = newEntries(rule, base, ours); }
  if (!added) throw new LedgerConflict(`${target}: both sides did more than add entries`);
  added = notYetIn(target, rule, base, onto, added);
  return added.length ? apply(target, onto, added.join('\n')) : onto;
}

export function main(argv) {
  const [O, A, B, P] = argv;
  try {
    const target = String(P ?? '').split(path.sep).join('/');
    const merged = mergeLedger(target, fs.readFileSync(O, 'utf8'), fs.readFileSync(A, 'utf8'), fs.readFileSync(B, 'utf8'));
    fs.writeFileSync(A, merged);
    return 0;
  } catch (e) {
    process.stderr.write(`merge-ledger: ${e.message}\n`);
    return 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
