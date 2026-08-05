# tig — a Git clone

`tig` is a from-scratch reimplementation of Git's core workflow (watch → stage → commit → push → pull), built as a learning project. It has two parts:

- **`.tig/`** — the CLI client. Watches a project directory for changes, stages/commits them into a local `index.json`, and talks to a remote server to push/pull.
- **`tigserver/`** — an Express API that handles user registration/auth (JWT + refresh tokens) and stores repos/pushes in Firebase.

## How it works

- `watcher.js` runs under `nodemon` and re-scans the parent project directory on every file change, hashing file paths/contents into the `watched` section of `.tig/index.json`.
- `stage` moves a watched file's hash into the `staged` section.
- `commit` encrypts the currently staged changes and appends a `{ commit, message }` entry to `committed`, then clears `staged`.
- `push` sends committed entries to the `tigserver` `/push` endpoint for the configured repo.
- `pull` is a stub — not yet implemented.
- Auth (`register`/`login`/`logout`), repo linking (`add-repo`), and stored config (`config`) go through `tigserver`, with tokens cached locally via `keytar`.

## Requirements

- Node.js (ESM, `"type": "module"`)
- [pnpm](https://pnpm.io/)
- `node-gyp` and `keytar` (for secure local token storage — see install note below)
- A Firebase project (used by both the CLI and the server)

## Setup

Install dependencies for both the CLI and the server:

```bash
cd .tig && pnpm install
cd ../tigserver && pnpm install
```

`keytar` needs native build tools:

```bash
npm install -g node-gyp && npm install
```

The server expects a `.env` file in `tigserver/` (JWT secret, Firebase config, etc.) — not committed to the repo.

## Running

Start the server:

```bash
cd tigserver && node server.js
# Server is running at http://localhost:3000
```

Start the file watcher (from `.tig/`, watches the parent project directory):

```bash
cd .tig && npx nodemon
```

## CLI commands

Run from within `.tig/` as `node tig.js <command>`:

| Command | Description |
|---|---|
| `stage <path>` | Move a watched file's changes into the staging area |
| `commit "<message>"` | Commit staged changes with a message |
| `push` | Push committed changes to the linked repo on the server |
| `pull` | Pull changes from the server *(not yet implemented)* |
| `register` | Create a new user account |
| `login` | Log in and cache an auth token locally |
| `logout` | Clear the cached auth token |
| `add-repo <name>` | Create/link a repo on the server |
| `config` | Print the current token, refresh token, and linked repo |

Example flow:

```bash
node tig.js register
node tig.js login
node tig.js add-repo my-project
node tig.js stage ./watched.js
node tig.js commit "added a new change"
node tig.js push
```

## Project layout

```
.tig/         CLI client (staging, commits, auth, push/pull)
tigserver/    Express API (auth, repos, push) backed by Firebase
watched.js    Sample file used to exercise the watch/stage/commit flow
```

## References

- [Building a mini Git](https://www.youtube.com/watch?v=RxHJdapz2p0)
- [GitHub database schema sample](https://databasesample.com/database/github-database)

## Status

Early/experimental — `pull` is unimplemented and several TODOs remain (`.tigignore` support, caching, repo-identity verification).

## License

Apache License 2.0 — see [LICENSE](LICENSE).
