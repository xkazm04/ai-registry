// Pure renderers for the Obsidian vault: one note per contest, an index, and the
// pattern ledger that turns winners into the next brief's bar. No filesystem here.

const yamlList = (xs) => (xs.length ? `[${xs.map((x) => JSON.stringify(String(x))).join(', ')}]` : '[]');

/** contests/<id>.md */
export function renderContestNote(c) {
  const { id, title, date, project, brief, participants, scoreboard, winner, runnerUp, judges, patterns, antiPatterns, decision, costs } = c;
  const shortlist = c.shortlist ?? [];
  const fm = [
    '---',
    `contest: ${JSON.stringify(id)}`,
    `title: ${JSON.stringify(title)}`,
    `date: ${date}`,
    `project: ${JSON.stringify(project)}`,
    `participants: ${yamlList(participants.map((p) => p.spec))}`,
    `judges: ${yamlList(judges)}`,
    `winner: ${JSON.stringify(winner?.label ?? '')}`,
    `winner_seat: ${JSON.stringify(winner?.spec ?? '')}`,
    `runner_up: ${JSON.stringify(runnerUp?.label ?? '')}`,
    `shortlist: ${yamlList(shortlist.map((x) => x.label))}`,
    `patterns: ${yamlList(patterns.map((p) => p.slug))}`,
    'tags: [contest]',
    '---',
  ].join('\n');
  const body = [
    `# ${title}`,
    '',
    `**Winner:** ${winner ? `${winner.label} - ${winner.spec} - "${winner.concept}"` : (c.closed ? 'none - the owner closed it' : shortlist.length ? 'not declared - the owner sent a shortlist into another round' : 'not declared')}`,
    ...shortlist.map((x) => `**Shortlisted:** ${x.label} - ${x.spec} - "${x.concept}"`),
    runnerUp ? `**Runner-up:** ${runnerUp.label} - ${runnerUp.spec} - "${runnerUp.concept}"` : '',
    '',
    '## The idea',
    '',
    brief.trim(),
    '',
    '## Scoreboard',
    '',
    scoreboard,
    '',
    costs ? `## Seats\n\n${costs}\n` : '',
    winner ? '## Why the winner won' : '## The owner\'s review',
    '',
    decision.trim() || '_(no decision note)_',
    '',
    '## Patterns this contest surfaced',
    '',
    ...(patterns.length ? patterns.map((p) => `- [[Patterns#${p.slug}|${p.slug}]] - ${p.statement}${p.from ? ` _(${p.from})_` : ''}`) : ['_(none recorded)_']),
    '',
    ...(c.panelPatterns?.length ? ['## What the panel also named', '', ...c.panelPatterns.map((p) => `- ${p}`), ''] : []),
    ...(c.earlier ? ['## Earlier record', '', c.earlier, ''] : []),
    '## Anti-patterns',
    '',
    ...(antiPatterns.length ? antiPatterns.map((p) => `- ${p}`) : ['_(none recorded)_']),
    '',
  ].filter((l) => l !== null).join('\n');
  return `${fm}\n\n${body}`;
}

/** The Contests.md index: one row per contest, newest first. Idempotent on the row's id. */
export function upsertIndex(existing, row) {
  const header = '# Contests\n\nOne row per contest, newest first. Each links its note; the winner column names the seat that produced it.\n\n| Date | Contest | Project | Winner | Seat | Participants |\n|---|---|---|---|---|--:|\n';
  const line = `| ${row.date} | [[contests/${row.id}\\|${row.title}]] | ${row.project} | ${row.winner} | ${row.winnerSeat} | ${row.participants} |`;
  let text = existing && existing.includes('| Date |') ? existing : header;
  const lines = text.split('\n').filter((l) => !l.includes(`[[contests/${row.id}\\|`));
  const at = lines.findIndex((l) => l.startsWith('|---'));
  if (at === -1) return `${header}${line}\n`;
  lines.splice(at + 1, 0, line);
  return `${lines.join('\n').replace(/\n*$/, '')}\n`;
}

/**
 * Patterns.md: a ledger of design philosophies with a win count. A pattern is a `## slug`
 * section with a statement, evidence lines and a count. Winner-attributed patterns gain a
 * win; others gain a sighting. Existing sections are updated in place; new ones appended.
 */
export function upsertPatterns(existing, contestId, patterns) {
  const header = '# Patterns\n\nDesign philosophies that recur across contests. `wins` counts contests a pattern helped win; `seen` counts contests where a judge named it. The brief of every new contest quotes the top of this ledger as the bar to surpass - not to copy.\n';
  let text = existing && existing.trim() ? existing.replace(/\r\n/g, '\n') : header;
  for (const p of patterns) {
    const re = new RegExp(`\\n## ${p.slug.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&')}\\n([\\s\\S]*?)(?=\\n## |$)`);
    const m = text.match(re);
    const inc = (block, key, by) => block.replace(new RegExp(`^${key}: (\\d+)$`, 'm'), (_, n) => `${key}: ${Number(n) + by}`);
    const evidence = `- ${contestId}: ${p.evidence ?? p.statement}${p.winner ? ' (winner)' : ''}`;
    if (m) {
      let block = m[1];
      if (!block.includes(`- ${contestId}:`)) {
        block = inc(block, 'seen', 1);
        if (p.winner) block = inc(block, 'wins', 1);
        block = `${block.replace(/\n*$/, '')}\n${evidence}\n`;
      }
      text = text.replace(re, `\n## ${p.slug}\n${block}`);
    } else {
      text = `${text.replace(/\n*$/, '')}\n\n## ${p.slug}\n\n${p.statement}\n\nwins: ${p.winner ? 1 : 0}\nseen: 1\n\n${evidence}\n`;
    }
  }
  return text.replace(/\n*$/, '\n');
}

/**
 * Take one contest's evidence back out of the ledger, so a corrected verdict (`--force`) replaces it.
 * upsertPatterns is idempotent per contest: without this, the evidence of a mistaken winner stayed
 * credited and was hand-edited twice. A pattern only this contest had seen leaves with it.
 */
export function retractPatterns(existing, contestId) {
  if (!existing) return existing;
  return existing.replace(/\r\n/g, '\n').replace(/\n## [^\n]+\n[\s\S]*?(?=\n## |$)/g, (block) => {
    const mine = block.split('\n').filter((l) => l.startsWith(`- ${contestId}:`));
    if (!mine.length) return block;
    const won = mine.some((l) => l.endsWith(' (winner)'));
    const dec = (b, key) => b.replace(new RegExp(`^${key}: (\\d+)$`, 'm'), (_, n) => `${key}: ${Math.max(0, Number(n) - 1)}`);
    let out = dec(block.split('\n').filter((l) => !mine.includes(l)).join('\n'), 'seen');
    if (won) out = dec(out, 'wins');
    return /^- /m.test(out) ? out : '';
  });
}

/**
 * `--pattern "slug|statement|evidence[|credit]"`. The credit says what the evidence is FROM: a
 * variant key (`A/2`) wins only when that variant won or was combined, `seen` never wins, `win`
 * always does. Without it every pattern of a decided contest is credited, which taught the ledger
 * an idea from a losing variant and, once, the winner's own defect.
 */
export function parsePatternArg(arg, { decided, winners }) {
  const [slug, statement, evidence, credit] = String(arg).split('|').map((x) => x.trim());
  if (!slug || !statement) throw new Error(`--pattern needs "slug|statement|evidence[|win|seen|<letter>/<n>]", got "${arg}"`);
  if (credit && !/^(win|seen|[A-Z]\/\d+)$/.test(credit)) throw new Error(`--pattern credit is win, seen or a variant key like A/2, got "${credit}"`);
  const winner = decided && (!credit || credit === 'win' || winners.includes(credit));
  return { slug: slugify(slug), statement, evidence: `${evidence || statement}${credit && /\//.test(credit) ? ` [${credit}]` : ''}`, winner, from: 'host' };
}

/** What a note being rewritten said about the decision, so the owner's earlier words survive `--force`. */
export function earlierRecord(note, now = '') {
  if (!note) return '';
  const text = note.replace(/\r\n/g, '\n');
  const section = (h) => { const at = text.indexOf(`\n## ${h}\n`); if (at === -1) return ''; const from = at + h.length + 5; const end = text.indexOf('\n## ', from); return text.slice(from, end === -1 ? undefined : end).trim(); };
  const was = text.match(/^\*\*Winner:\*\* .+$/m)?.[0] ?? '';
  const words = section('Why the winner won') || section("The owner's review");
  const older = section('Earlier record');
  if (words === now.trim()) return older;  // the same decision written again is not history
  return [[was, words].filter(Boolean).join('\n\n'), older].filter(Boolean).join('\n\n---\n\n');
}

/** Parse Patterns.md into rows for the brief: [{slug, statement, wins, seen}] sorted by wins then seen. */
export function readPatterns(text) {
  if (!text) return [];
  const out = [];
  for (const m of text.replace(/\r\n/g, '\n').matchAll(/\n## ([^\n]+)\n([\s\S]*?)(?=\n## |$)/g)) {
    const block = m[2];
    const statement = (block.split('\n').map((l) => l.trim()).find((l) => l && !/^(wins|seen):/.test(l) && !l.startsWith('- ')) ?? '').trim();
    const wins = Number(block.match(/^wins: (\d+)$/m)?.[1] ?? 0);
    const seen = Number(block.match(/^seen: (\d+)$/m)?.[1] ?? 0);
    out.push({ slug: m[1].trim(), statement, wins, seen });
  }
  return out.sort((a, b) => b.wins - a.wins || b.seen - a.seen || a.slug.localeCompare(b.slug));
}

export const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
