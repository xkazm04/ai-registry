// The pure half of the L2 driver: what a journal means. Builtins only, so it is testable
// without a browser. Copied into uat/driver/ by `/uat init`.

/** Thrown when this host cannot show the thing under test. Not a pass, not a failure. */
export class NotEvaluated extends Error {}

export function newJournal(run, extra = {}) {
  return {
    run, ...extra, verdict: null, error: null, notEvaluated: null,
    preconditions: [], checks: [], steps: [], artifacts: [], writes: [], pageErrors: [], consoleErrors: [],
  };
}

const settled = (name, value) => {
  // A forgotten `await` hands over a Promise, which is always truthy: a check that cannot fail.
  if (value && typeof value.then === "function") {
    value.then(() => {}, () => {});
    throw new Error(`"${name}" got a Promise: await it`);
  }
  return !!value;
};

/** State the arm this run needs (signed out, rows exist, key absent). False stops the script. */
export function precondition(journal, name, value, detail = {}) {
  const ok = settled(name, value);
  journal.preconditions.push({ name, ok, ...detail });
  if (!ok) throw new NotEvaluated(name);
}

export function expect(journal, name, value, detail = {}) {
  const ok = settled(name, value);
  journal.checks.push({ name, ok, ...detail });
  return ok;
}

/** An error response read as "no rows" is a false pass, so it throws unless it is what you test. */
export function assertStatus(status, where, allow = []) {
  if (status >= 400 && !allow.includes(status)) throw new Error(`${where} answered ${status}; pass { allow: [${status}] } if that is the case under test`);
  return status;
}

/** Never write over an earlier arm: the comparison would be gone and shots are not in git. */
export function freeRunName(taken, name) {
  if (!taken.has(name)) return name;
  let n = 2;
  while (taken.has(`${name}-${n}`)) n += 1;
  return `${name}-${n}`;
}

/** 0 passed, 1 driver error, 2 an expectation failed (a finding), 3 nothing was evaluated. */
export function verdictOf(journal) {
  if (journal.error) return { verdict: "driver_error", exit: 1 };
  if (journal.checks.some((c) => !c.ok)) return { verdict: "failed", exit: 2 };
  if (journal.notEvaluated) return { verdict: "not_evaluated", exit: 3 };
  if (!journal.checks.length) return { verdict: "not_evaluated", exit: 3 };
  return { verdict: "passed", exit: 0 };
}
