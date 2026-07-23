<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# src

## Purpose
Root of the application source tree. Holds the app entry point, the top-level route table, and global styles, alongside the `components/`, `context/`, `lib/`, `pages/`, and `assets/` subdirectories that make up the rest of the app.

## Key Files
| File | Description |
|------|--------------|
| `main.tsx` | App entry point — mounts `<App />` inside `React.StrictMode` and `<BrowserRouter>` into `#root`, imports `index.css` |
| `App.tsx` | Top-level route table (`react-router-dom` `<Routes>`); also decides which header (`Header`/`AuthHeader`/`AdminHeader`) and whether to show `<Footer>` based on the current path; wraps everything in `<AuthProvider>` |
| `App.css` | A handful of leftover Vite-template styles (`#root`, `.logo` hover effects) — mostly unused by the actual UI, which is styled via CSS Modules per component |
| `index.css` | Global styles — `@font-face` declarations for all 9 Pretendard weights (pointing at `/fonts/*.woff2`), plus base resets |
| `vite-env.d.ts` | Vite/TypeScript ambient type declarations (`/// <reference types="vite/client" />`) |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `pages/` | One folder per route/feature area — the bulk of the app's screens (see `pages/AGENTS.md`) |
| `components/` | Shared, app-wide components: headers, footer, route guards (see `components/AGENTS.md`) |
| `context/` | React Context providers — currently just auth state (see `context/AGENTS.md`) |
| `lib/` | Shared utility modules — currently just the axios instance factory (see `lib/AGENTS.md`) |
| `assets/` | Imported image assets (icons, team photos) bundled via JS `import` (see `assets/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- `App.tsx` is the single source of truth for routing and header/footer visibility logic — when adding a new page, add both the route and, if it needs special header/footer treatment, update the `authPaths`/`isAdminPath` checks there.
- Route protection is applied at the route level in `App.tsx` via `<PrivateRoute>`, `<PublicOnlyRoute>`, and `<AdminPrivateRoute>` wrappers (from `components/`), not inside the page components themselves.

### Testing Requirements
- No test runner configured; verify routing/header changes manually via `npm run dev` by navigating between public, auth, private, and admin routes.

### Common Patterns
- Nested routing: `/mypage/*` and `/admin/*` use React Router's nested `<Route>` + `<Outlet>` pattern (see `MypagePage.tsx` and `AdminPrivateRoute.tsx`).

## Dependencies

### Internal
- `App.tsx` imports from every subdirectory here (`pages/`, `components/`, `context/`).

### External
- `react-router-dom` for routing.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
