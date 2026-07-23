<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# Guardians-frontend

## Purpose
`Guardians-frontend` is the independent git repository for BeeGuardians' single-page web application: a React 18 + TypeScript + Vite SPA consuming the `Guardians-backend` REST API. It provides the public-facing security-training platform (home, wargame challenges, rankings, job board, community boards) plus a gated admin console. The actual application code lives one level down, in the nested `guardians/` folder — this repo root only holds CI and repo-level metadata.

## Key Files
| File | Description |
|------|--------------|
| `Jenkinsfile` | Jenkins CI/CD pipeline: builds a Docker image via Kaniko, injects `VITE_API_BASE_URL` per branch (`main` → prod, else → dev), pushes to Harbor, and patches the image tag into `Guardians-Infra`'s deployment YAML |
| `README.md` | High-level tech stack summary (Korean) — React 18, Vite, Axios, CSS Modules, Context API auth |
| `.gitignore` | Repo-level ignore rules |
| `package-lock.json` | Stray lockfile at repo root (the real one used by tooling is `guardians/package-lock.json`) |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `guardians/` | The actual Vite/React application — source code, build config, Docker/nginx deployment assets (see `guardians/AGENTS.md`) |
| `.github/` | GitHub PR template only (see `.github/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- This repo root has no `package.json` — do not run `npm install`/`npm run dev` here. All app commands run from `guardians/` (see `guardians/AGENTS.md`).
- Jenkins builds using `guardians/` as the Docker context (`kaniko --context=$WORKSPACE/guardians`), so deployment-relevant files (Dockerfile, nginx.conf, .env injection) live inside `guardians/`, not here.
- Branch name drives the API base URL baked into the build: `main` → `https://bee-guardians.com`, anything else → `https://dev.bee-guardians.com`. Keep this in mind when debugging environment-specific bugs.

### Testing Requirements
- No tests exist yet in this repo (README notes Jest + React Testing Library as "예정" / planned but not implemented). Verify changes manually via `npm run dev` inside `guardians/`.

### Common Patterns
- N/A at this level — see `guardians/AGENTS.md` and `guardians/src/AGENTS.md` for code conventions.

## Dependencies

### Internal
- Consumes the REST API exposed by `Guardians-backend` (sibling repo in the workspace).
- Deployed to Kubernetes via manifests in `Guardians-Infra`.

### External
- None at this level (see `guardians/AGENTS.md` for the npm dependency list).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
