# The `/dev-tools` bridge

Personas exposes its scan lanes over an HTTP server bound to `127.0.0.1`. Everything here writes
through the same functions the UI calls. The routes each lane uses are in that lane's file
([contexts.md](contexts.md), [kpis.md](kpis.md), [simulation.md](simulation.md)); this file is
what they share.

## Port and token

**Every request needs the token.** The port and the token are in one handshake file the app
writes when it binds: `$PERSONAS_DATA_DIR/local-http.json` when that variable is set (an isolated
instance), else `~/.personas/local-http.json`. Shell variables do not survive between calls, so
put this block at the top of every call that talks to the bridge:

```bash
H="${PERSONAS_DATA_DIR:-$HOME/.personas}/local-http.json"
PORT=$(grep -o '"port"[^,}]*' "$H" | grep -o '[0-9]*')
TOKEN=$(grep -o '"token": *"[^"]*"' "$H" | sed 's/.*"\([^"]*\)"$/\1/')
B="http://127.0.0.1:$PORT"
AUTH=(-H "X-Personas-Local-Token: $TOKEN")
JSON=(-H 'Content-Type: application/json')
curl -s -m 5 -w '\n%{http_code}\n' "${AUTH[@]}" "$B/dev-tools/projects"
```

Never print the token. No file means the app has not bound its server here: it is not running.
The port is the first free one at or above 17400, so it moves between launches. The file is
removed on a clean exit and left behind by a crash; when the port does not answer, try 17400
to 17415 with the same token once, then report the app as not running.

| Status | Means |
| --- | --- |
| no connection | the app is not running, or restarted on another port: re-read the file |
| 400 | your request: a bad enum value, an empty update, an export path outside the project root |
| 401 | missing or stale token: re-read the file. The app is up |
| 403 | the `Host` header is not `127.0.0.1` or `localhost` |
| 404 | no such project, KPI or context. `[]` from a list route means truly empty |
| 409 on `/contexts/<id>` | the last context scan was refused; the body names the reason |
| 500 | on a scan launch, usually a refusal (queue full, no map yet, same scope already running, path outside the root): read the message before retrying |
| 503 | the app is still starting: retry in a few seconds |

## Finding the project

`GET /dev-tools/projects` lists every registered project. Match `root_path` against the repo you
are in; names are not unique. Its `id` is the `project_id` every route wants.

## Launching and polling a scan

A launch returns `{"scan_id": "..."}`. Poll the lane's status route about every 10 seconds until
`status` leaves `running`, relaying the milestone lines from `lines`: scans take minutes, and
silence reads as a hang. In a `while read` loop, give every `curl` `</dev/null`, or it swallows
the loop's input and the scan ids with it.

- **`not_found` on a scan you launched** means the app restarted: jobs live in memory. The scan
  wrote nothing you can rely on, so relaunch that one scope and nothing else.
- **You lost a scan id**: do not relaunch. `GET /dev-tools/scans/<project_id>` lists every context
  scan the app knows with its `subtree` (`null` is the whole tree) and `status`. Entries expire 30
  minutes after finishing. Relaunching pays twice and maps one tree twice.
- **Do not edit the app's own source while scans run.** Its dev watcher restarts the app and kills
  them.
- **Count from the tables, not from the log.** After a scan, read the rows back from the list
  route; the tail of `lines` has missed proposals and repeated others.
