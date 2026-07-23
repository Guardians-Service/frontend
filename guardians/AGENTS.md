<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# guardians

## Purpose
This is the actual React 18 + TypeScript + Vite application for BeeGuardians ("가디언즈") — a mock-hacking / security-training platform. It contains all application source, build configuration, and the Docker/nginx assets used to containerize and serve the production build. Despite the confusing nesting (`Guardians-frontend/guardians/`), this is the directory where `npm install`, `npm run dev`, and `npm run build` are actually run.

## Key Files
| File | Description |
|------|--------------|
| `package.json` | Scripts (`dev`, `build`, `lint`, `preview`) and dependencies — React 19 (despite README saying "React 18"), react-router-dom v7, axios, framer-motion, recharts, react-select, react-icons, react-calendar, react-circular-progressbar, react-intersection-observer, react-swipeable |
| `vite.config.ts` | Vite config; dev-server proxy forwards `/api` to `env.VITE_API_BASE_URL` (loaded via `loadEnv`) |
| `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` | TypeScript project references (app code vs. Vite/node config) |
| `eslint.config.js` | Flat ESLint config — `@eslint/js` + `typescript-eslint` recommended, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |
| `index.html` | Vite entry HTML — mounts `#root`, loads `/src/main.tsx`, sets page title "Guardians" and favicon `/logo_no_BG.png` |
| `Dockerfile` | Two-stage build: `node:18-alpine` builds via `npm ci && npm run build`, then copies `dist/` into an `nginx:1.25-alpine` image |
| `nginx.conf` | Single-page-app nginx config — `try_files $uri $uri/ /index.html` |
| `.dockerignore` | Excludes `node_modules`, `dist`, `.git`, IDE files from the Docker build context |
| `guardians.iml` | IntelliJ/WebStorm project file — IDE artifact, not build-relevant |
| `README.md` | Korean tech-stack overview (see repo-root README for the same content) |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `src/` | Application source — components, pages, context, lib, assets (see `src/AGENTS.md`) |
| `public/` | Static assets served at the site root (fonts, logos, badges) (see `public/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- Run all npm commands (`npm install`, `npm run dev`, `npm run build`, `npm run lint`) from this directory, not the repo root.
- `VITE_API_BASE_URL` is required at build/dev time (read via `import.meta.env.VITE_API_BASE_URL`); Jenkins injects it into a `.env` file before the Docker build. For local dev, create a `.env` file here with `VITE_API_BASE_URL=<backend URL>`.
- The Vite dev-server proxy only forwards `/api` — most page code actually calls the backend with a fully-qualified URL (`${import.meta.env.VITE_API_BASE_URL}/api/...`) rather than a relative `/api/...` path, so the proxy is only exercised by the few call sites that use relative paths (e.g. some Community/Wargame fetches). Be aware both patterns coexist.
- `package.json` says React 18 in the README but the installed version is `^19.0.0` — don't assume React 18 APIs/behavior when investigating bugs.

### Testing Requirements
- No test runner is configured. `npm run lint` is the only automated check. Manually verify UI changes with `npm run dev` and exercise the affected route in a browser.

### Common Patterns
- CSS Modules (`*.module.css`) for component-scoped styles; a few components use inline `style={{}}` objects instead (notably `AdminSidebar.tsx`, `MypageSidebar.tsx`, `ErrorModal.tsx`, `SuccessModal.tsx`).
- Data fetching is done ad hoc with `axios` directly inside `useEffect`/handlers in each page component — there is no shared query/cache layer (no React Query/SWR).
- Backend responses are consistently unwrapped as `res.data.result.data`.

## Dependencies

### Internal
- Talks to the API surface defined by `Guardians-backend` via `VITE_API_BASE_URL`.

### External
- Core: `react`, `react-dom`, `react-router-dom`, `axios`, `typescript`, `vite`
- UI/animation: `framer-motion`, `react-icons`, `react-select`, `react-swipeable`, `react-intersection-observer`, `react-circular-progressbar`, `react-calendar`
- Charts: `recharts`
- Fonts: `pretendard`

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
