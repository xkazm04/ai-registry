// facts.mjs - what git and the clock say about an entry, so the judging pack does not rest on reading.
//
// WHY these three: the first hackathons left them to the host's eye and lost each once. When did
// the `baseline:` commit land against its deadline; how much of the clock was used at all (three
// builders once stopped at 15-20% of a long night); and which local files does the DEMO need that
// git does not carry (a sample-folder config lived in the ignored .hackathon/ folder, and the fused
// follow-up fell back to stand-ins without saying so).

const BRIEFS = new Set(['TRACK.md', 'DOSSIER.md', 'IDEA.md', 'IDEATOR.md', 'BUILDER.md', 'HACKLOG.md', 'DEMO.md', 'DONE', 'IDEAS.json', 'arena']);
const REBUILT = /(^|\/)(node_modules|\.next|\.turbo|\.cache|dist|build|target|out|\.venv|venv|__pycache__|coverage)(\/|$)/;

/** `commits` is `git log --format="%ct %h %s"` lines, any order. Null when no commit starts `baseline:`. */
export function baselineFact(commits, { started, deadline, baselineFrac }) {
  if (!started || !deadline) return null;
  const at = commits.map((l) => l.match(/^(\d+) (\S+) baseline:/i)).filter(Boolean).map((m) => ({ ms: Number(m[1]) * 1000, sha: m[2] })).sort((a, b) => a.ms - b.ms)[0];
  if (!at) return null;
  const allowedMin = Math.round((baselineFrac * (deadline - started)) / 60000);
  const minutes = Math.round((at.ms - started) / 60000);
  return { sha: at.sha, minutes, allowedMin, onTime: minutes <= allowedMin };
}

/** Share of the clock the seat's sessions filled, 0..1. */
export function clockUsed(sessions, { started, deadline }) {
  if (!started || !deadline || deadline <= started) return null;
  return Math.min(1, (sessions ?? []).reduce((n, q) => n + (q.wall_s ?? 0) * 1000, 0) / (deadline - started));
}

/** Path-like words in a DEMO, plus whatever sits in .hackathon/ beside the briefs. Forward slashes, unique. */
export function localCandidates(demo, hackathonFiles = []) {
  const words = String(demo ?? '').match(/(?:[\w.@-]+[\\/])*[\w.@-]*\w/g) ?? [];
  const paths = words.map((w) => w.replaceAll('\\', '/').replace(/^\.\//, '')).filter((w) => w.includes('/') || /\.\w+$/.test(w) || w.startsWith('.'));
  const own = hackathonFiles.filter((f) => !BRIEFS.has(f) && !/\.prev$/.test(f)).map((f) => `.hackathon/${f}`);
  return [...new Set([...own, ...paths])].filter((p) => !p.includes('..') && !/^[a-z]+:/i.test(p) && !REBUILT.test(p) && !BRIEFS.has(p.replace(/^\.hackathon\//, '')) && p !== '.hackathon');
}
