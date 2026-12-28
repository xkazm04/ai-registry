# When a session or the host dies, and how an entry ends

Read this when `status` shows an entry interrupted, limited or stopped with time left, before you
re-run `run`, and before you use `--reopen`.

**The host died.** Re-run the same `run` command: each open session is marked `interrupted`, its work
is snapshotted, and a resume session starts to the same deadline. The new run cannot kill the old
one's children, so first kill what still holds the entry ports (`base_port + n`) and any seat process
still running. The first run's reaped host left `next dev` and two Python sidecars behind.

**A seat hit its limit** (`seat-limit`). The entry stops and is never retried in a loop. After the
vendor's reset, `run --only <e> --resume-limited` gives it one resume to the same deadline.

**Two sessions in a row errored within 2 minutes.** The entry stops: the seat is not working. Read
`entries/<e>/sessions/<n>/stderr.log` before anything else.

An entry ends when one of these holds:

- fewer than 10 minutes are left;
- `max_sessions` is reached, counting only the seat's own sessions. `interrupted` and `seat-limit`
  sessions do not count, because the host or the vendor ended them;
- the builder wrote `.hackathon/DONE`, whose line must say what is left and which wall blocks it;
- two sessions in a row completed within 5 minutes each: the seat has nothing left it wants to do.

**An entry that ended with much of its clock unused.** Read its DONE line and the DEMO's "What I would do
next". If an item there is inside the walls, tell the owner and offer
`run --only <e> --reopen`, which sets the DONE marker aside and gives one more session to the same
deadline. Use it only when the owner wants more of that entry: it gives that seat time the others
did not take.

Locks: a per-entry `run.lock` holds the pid and refuses a second `run` on the same entry. The state
file has its own lock (`hackathon.json.lock`), so `run --only e4` beside the main run loses no writes.
