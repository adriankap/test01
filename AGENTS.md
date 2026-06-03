# AGENTS.md

Guidance for AI agents working in this repository.

## Repository overview

`test01` is currently a **skeleton repository**. It contains only `README.md` (`# test01`) and has no application source code, dependency manifests, build scripts, tests, or service definitions.

There is nothing to install, lint, test, build, or run until real project files are added.

## Cursor Cloud specific instructions

### Services

| Service | Required | Notes |
|---------|----------|-------|
| *(none)* | No | No apps, APIs, databases, or `docker-compose` are defined in this repo |

When application code is added, update this section with the services that must run for end-to-end development (for example: frontend dev server, API server, database).

### Update script behavior

The VM update script is a no-op (`true`) because the repository has no lockfiles or package manifests. After adding dependencies (for example `package.json`, `pyproject.toml`, `go.mod`), update the update script to run the appropriate install command (`npm install`, `pnpm install`, `uv sync`, etc.).

### Lint / test / build / run

No commands are defined yet. Once a stack is chosen, document the standard commands here and in `README.md`. Typical examples:

- **Node:** `npm run lint`, `npm test`, `npm run dev`
- **Python:** `ruff check .`, `pytest`, `uvicorn main:app --reload`

### Environment tooling

The Cloud VM includes common runtimes (Node.js, npm/pnpm/yarn, Python 3, pip, git, make). Docker is not installed by default. Add Docker-based setup to the repo if the project needs it.

### Gotchas

- Do not assume hidden apps or monorepo packages exist; verify the tree before running install or start commands.
- If you expect a full application here, confirm you are on the correct branch or that content has been pushed to the remote.
