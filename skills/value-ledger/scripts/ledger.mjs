#!/usr/bin/env node
// ledger - the arithmetic of the value ledger: rows in, a normalized ranked table out, plus how firm each rank is.
//
// WHY a script: the model multiplies six numbers per row, sums, normalizes, and then asks what happens to the order
// when a guessed input is wrong by half. Done in prose that is where a run goes wrong unnoticed, and two runs cannot
// be compared. The judgement (which bad outcome, how much it moves) stays with the person or agent who fills the file.
//
//   node ledger.mjs --inputs <inputs.json> [--items <items.json>] [--json]
//     inputs.json: { "period": "month", "reference": "<journey>"?,
//       "assumptions": { "<key>": { "value": <n>, "source": "operator estimate" | "<citation>", "low"?: <n>, "high"?: <n> } },
//       "rows": [ { "journey", "character", "frequency", "reach", "minutes_without", "minutes_with", "rate_per_hour",
//                   "money_without"?, "money_with"?, "risk_reduction"?, "cost_of_bad"?,
//                   "bad_events"?, "abandon_minutes"?, "gate"?, "built"? } ] }
//     `risk_reduction` is P(bad outcome) without the product minus P(bad outcome) with it, 0-1.
//     `bad_events` is how often per period the bad outcome could happen (hires, not interviews); default `frequency`.
//     Rows of one journey are summed: a second bad outcome is a second row with minutes_with = minutes_without.
//     A number may be "$<key>": it is read from `assumptions`, so one estimate used in five rows moves in all five.
//     Every assumption whose source starts with "operator" is tested at its low and high, or at half and double when
//     it declares none.
//     items.json: [ { "id", "moves": [ { "journey", "character"?, "set": { "reach" | "minutes_with" | "risk_reduction": <n> } } ] }
//                 | { "id", "protects": ["<journey>"], "p_regression": <0-1>, "share_of_period_broken": <0-1> } ]
//     A number in an item may be "$<key>" too. Items get the same rank test as journeys, and the first one says how much
//     of its estimated effect has to come true for it to stay first.
//     exit 0 computed; 2 the input could not be read or names something that does not exist.
import { readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const TIME = ['frequency', 'reach', 'minutes_without', 'minutes_with', 'rate_per_hour'];
const RISK = ['risk_reduction', 'cost_of_bad'];
const PROB = new Set(['reach', 'risk_reduction']);
export const UNBUILT_REACH = 0.8; // the most an unwritten surface may claim: a passed read of the code

/** One row's money figures, or `missing` naming the fields nobody supplied. */
export function rowValue(row, assumptions, over = {}) {
  const get = (k) => {
    let v = row[k];
    if (typeof v === 'string' && v.startsWith('$')) {
      const key = v.slice(1);
      if (!(key in assumptions)) throw new Error(`row ${row.journey}/${row.character}: ${k} names assumption "${key}", which is not declared`);
      v = key in over ? over[key] : assumptions[key].value;
    }
    if (v === undefined || v === null) return undefined;
    if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`row ${row.journey}/${row.character}: ${k} is not a number`);
    return PROB.has(k) ? Math.min(1, v) : v;
  };
  const missing = TIME.filter((k) => get(k) === undefined);
  const risky = RISK.filter((k) => get(k) !== undefined);
  if (risky.length && risky.length < RISK.length) missing.push(...RISK.filter((k) => get(k) === undefined));
  if (missing.length) return { missing };
  const abandon = get('abandon_minutes');
  const abandoned = abandon !== undefined && get('minutes_with') > abandon;
  const at = (reach) => {
    if (abandoned) return { time: 0, risk: 0 };
    const times = get('frequency') * reach;
    return {
      time: times * (((get('minutes_without') - get('minutes_with')) / 60) * get('rate_per_hour') + (get('money_without') ?? 0) - (get('money_with') ?? 0)),
      risk: risky.length ? (get('bad_events') ?? get('frequency')) * reach * get('risk_reduction') * get('cost_of_bad') : 0,
    };
  };
  const built = row.built !== false;
  const now = built ? at(get('reach')) : { time: 0, risk: 0 };
  return { ...now, total: now.time + now.risk, abandoned, reach: built ? get('reach') : 0, ifBuilt: built ? undefined : at(UNBUILT_REACH) };
}

function totals(input, over) {
  const out = new Map();
  for (const row of input.rows) {
    const v = rowValue(row, input.assumptions ?? {}, over);
    const j = out.get(row.journey) ?? { journey: row.journey, time: 0, risk: 0, total: 0, reach: [], gates: new Set(), unmodeled: [], abandoned: [], ifBuilt: undefined, modeled: 0 };
    if (row.gate) j.gates.add(row.gate);
    if (v.missing) j.unmodeled.push(`${row.character} (${v.missing.join(', ')})`);
    else {
      j.modeled += 1; j.time += v.time; j.risk += v.risk; j.total += v.total; j.reach.push(v.reach);
      if (v.abandoned) j.abandoned.push(row.character);
      if (v.ifBuilt) j.ifBuilt = (j.ifBuilt ?? 0) + v.ifBuilt.time + v.ifBuilt.risk;
    }
    out.set(row.journey, j);
  }
  return out;
}
const isGuess = ([, a]) => /^operator/i.test(a.source ?? '');
const ends = (a) => [a.low ?? a.value / 2, a.high ?? a.value * 2];
const rankOf = (map) => new Map([...map.values()].filter((j) => j.modeled).sort((a, b) => b.total - a.total || a.journey.localeCompare(b.journey)).map((j, i) => [j.journey, i + 1]));

export function compute(input) {
  if (!Array.isArray(input.rows) || !input.rows.length) throw new Error('inputs: rows[] is empty');
  const base = totals(input, {});
  const ranks = rankOf(base);
  const ref = input.reference ?? [...ranks].find(([, r]) => r === 1)?.[0];
  if (!base.has(ref)) throw new Error(`inputs: reference "${ref}" is not a journey in rows[]`);
  const unit = base.get(ref).total;
  if (!(unit > 0)) throw new Error(`inputs: reference "${ref}" has no positive value, so nothing can be normalized to it`);
  const n = (x) => Math.round((x / unit) * 100);
  const guesses = Object.entries(input.assumptions ?? {}).filter(isGuess);
  const swings = new Map();
  for (const [key, a] of guesses) {
    for (const at of ends(a)) {
      const alt = totals(input, { [key]: at });
      const altRank = rankOf(alt);
      for (const [name, j] of alt) {
        if (!j.modeled) continue;
        const s = swings.get(name) ?? [];
        const now = j.ifBuilt !== undefined ? j.ifBuilt : j.total, was = base.get(name).ifBuilt ?? base.get(name).total;
        s.push({ key, value: n(now), move: Math.abs(n(now) - n(was)), rank: altRank.get(name) });
        swings.set(name, s);
      }
    }
  }
  const journeys = [...base.values()].map((j) => {
    const s = (swings.get(j.journey) ?? []).sort((a, b) => b.move - a.move);
    const flips = s.filter((x) => x.rank !== ranks.get(j.journey));
    return Object.fromEntries(Object.entries({
      journey: j.journey, rank: ranks.get(j.journey), value: j.modeled ? n(j.total) : undefined, time: n(j.time), risk: n(j.risk),
      gate: [...j.gates].join(', ') || undefined, reach: j.reach.length ? Math.min(...j.reach) : undefined,
      dominant: !j.modeled || !j.total ? undefined : Math.abs(j.risk) > Math.abs(j.time) ? 'risk' : 'time',
      if_built: j.ifBuilt === undefined ? undefined : n(j.ifBuilt),
      most_sensitive: s[0]?.move ? { assumption: s[0].key, range: [...new Set(s.filter((x) => x.key === s[0].key).map((x) => x.value))].sort((a, b) => a - b) } : undefined,
      rank_holds: s.length ? !flips.length : undefined, flips_on: flips.length ? [...new Set(flips.map((x) => x.key))] : undefined,
      abandoned_by: j.abandoned.length ? j.abandoned : undefined, unmodeled: j.unmodeled.length ? j.unmodeled : undefined,
    }).filter(([, v]) => v !== undefined));
  }).sort((a, b) => (a.rank ?? 1e9) - (b.rank ?? 1e9) || a.journey.localeCompare(b.journey));
  return { period: input.period ?? 'month', reference: ref, journeys, unit };
}

/** What each item is worth in the ledger's units, zeros included, and whether its place survives the guesses. */
export function score(input, items) {
  const { unit, journeys } = compute(input);
  const known = new Set(journeys.map((j) => j.journey));
  const check = (id, j) => { if (!known.has(j)) throw new Error(`item ${id}: journey "${j}" is not in rows[]`); };
  const assumptions = input.assumptions ?? {};
  const num = (id, v, over) => {
    if (typeof v !== 'string') return v ?? 0;
    const key = v.replace(/^\$/, '');
    if (!(key in assumptions)) throw new Error(`item ${id}: names assumption "${key}", which is not declared`);
    return over[key] ?? assumptions[key].value;
  };
  const worthOf = (it, base, over) => {
    let worth = 0; const touched = new Set();
    for (const p of it.protects ?? []) { check(it.id, p); touched.add(p); worth += base.get(p).total * num(it.id, it.p_regression, over) * num(it.id, it.share_of_period_broken, over); }
    if (it.moves?.length) {
      const rows = input.rows.map((r) => ({ ...r }));
      for (const m of it.moves) {
        check(it.id, m.journey); touched.add(m.journey);
        for (const r of rows) if (r.journey === m.journey && (!m.character || r.character === m.character)) Object.assign(r, m.set);
      }
      const after = totals({ ...input, rows }, over);
      for (const [name, j] of after) worth += j.total - base.get(name).total;
    }
    return { id: it.id, worth: Math.round((worth / unit) * 1e6) / 1e4, journeys: [...touched] }; // rounded, so that a tie stays a tie
  };
  const order = (over) => { const base = totals(input, over); return items.map((it) => worthOf(it, base, over)).sort((a, b) => b.worth - a.worth || String(a.id).localeCompare(String(b.id))); };
  const placeOf = (list) => new Map(list.map((i) => [i.id, list.filter((o) => o.worth > i.worth).length])); // equal worth, equal place
  const now = order({}), place = placeOf(now);
  const flips = new Map(now.map((i) => [i.id, new Set()]));
  const tests = Object.entries(assumptions).filter(isGuess).flatMap(([key, a]) => ends(a).map((at) => [key, at]));
  for (const [key, at] of tests) for (const [id, p] of placeOf(order({ [key]: at }))) if (p !== place.get(id)) flips.get(id).add(key);
  const [first, second] = now;
  return now.map(({ worth, ...i }) => ({ ...i, value: Math.round(worth),
    ...(tests.length && worth > 0 && { rank_holds: !flips.get(i.id).size, ...(flips.get(i.id).size && { flips_on: [...flips.get(i.id)] }) }),
    ...(i.id === first.id && second?.worth > 0 && { leads_above: Math.round((second.worth / worth) * 100) / 100 }) }));
}

const cell = (v) => (v === undefined ? '-' : String(v));
export const ledgerTable = (r) => ['| # | journey | value | time | risk | gate | reach | dominant | if built | most sensitive to | rank holds |', '|---|---|---|---|---|---|---|---|---|---|---|',
  ...r.journeys.map((j) => `| ${cell(j.rank)} | ${j.journey} | ${j.value === undefined ? 'unmodeled' : j.value} | ${j.value === undefined ? '-' : j.time} | ${j.value === undefined ? '-' : j.risk} | ${cell(j.gate)} | ${cell(j.reach)} | ${cell(j.dominant)} | ${cell(j.if_built)} | ${j.most_sensitive ? `${j.most_sensitive.assumption} (${j.most_sensitive.range.join(' to ')})` : '-'} | ${j.rank_holds === undefined ? '-' : j.rank_holds ? 'yes' : `no: ${j.flips_on.join(', ')}`} |`)].join('\n');

function isEntry(argv1, url) {
  try { return realpathSync(resolve(argv1)) === realpathSync(fileURLToPath(url)); } catch { return resolve(argv1) === fileURLToPath(url); }
}
if (process.argv[1] && isEntry(process.argv[1], import.meta.url)) {
  const argv = process.argv.slice(2);
  const flag = (k) => { const i = argv.indexOf(k); return i === -1 ? undefined : argv[i + 1]; };
  try {
    if (!flag('--inputs')) throw new Error('usage: ledger.mjs --inputs <inputs.json> [--items <items.json>] [--json]');
    const input = JSON.parse(readFileSync(flag('--inputs'), 'utf8'));
    const { unit, ...ledger } = compute(input); // `unit` is money: it stays out of every output
    const items = flag('--items') ? score(input, JSON.parse(readFileSync(flag('--items'), 'utf8'))) : undefined;
    if (argv.includes('--json')) process.stdout.write(`${JSON.stringify({ ...ledger, ...(items && { items }) }, null, 2)}\n`);
    else {
      const notes = ledger.journeys.flatMap((j) => [...(j.abandoned_by ? [`${j.journey}: worth 0 to ${j.abandoned_by.join(', ')}, past the point where they give up`] : []), ...(j.unmodeled ? [`${j.journey}: unmodeled for ${j.unmodeled.join('; ')}`] : [])]);
      process.stdout.write(`${ledgerTable(ledger)}\n\n${ledger.reference} = 100, per ${ledger.period}\n${notes.map((x) => `- ${x}\n`).join('')}`);
      if (items) {
        const holds = (i) => (i.rank_holds === undefined ? '-' : i.rank_holds ? 'yes' : `no: ${i.flips_on.join(', ')}`);
        process.stdout.write(`\n| item | value | rank holds | journeys |\n|---|---|---|---|\n${items.map((i) => `| ${i.id} | ${i.value} | ${holds(i)} | ${i.journeys.join(', ') || 'none'} |`).join('\n')}\n`);
        if (items[0]?.leads_above) process.stdout.write(`\n${items[0].id} stays first while at least ${Math.round(items[0].leads_above * 100)}% of its estimated effect comes true.\n`);
      }
    }
  } catch (e) { process.stderr.write(`ledger: ${e.message}\n`); process.exit(2); }
}
