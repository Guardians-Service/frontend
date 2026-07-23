<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# components

## Purpose
Shared, app-wide components used across multiple routes: the three header variants, the footer, and the three route-guard wrapper components that gate access based on auth state. Page-specific components live under `pages/*` instead — only truly cross-cutting UI lives here.

## Key Files
| File | Description |
|------|--------------|
| `Header.tsx` / `Header.module.css` | Main public-site header — logo, nav links (워게임/랭킹/커뮤니티/커리어/대시보드), profile dropdown with logout, and a framer-motion animated mobile hamburger menu |
| `AuthHeader.tsx` / `AuthHeader.module.css` | Minimal logo-only header shown on `/login`, `/signup`, `/signup/success`, `/findPassword` |
| `AdminHeader.tsx` / `AdminHeader.module.css` | Admin-console header — logo linking to `/admin`, and a logout button shown when a user is present |
| `Footer.tsx` / `Footer.module.css` | Site footer with section links plus inline terms-of-service and privacy-policy modals (`PolicyModal`, defined in the same file) |
| `PrivateRoute.tsx` | Route guard: redirects to `/login` if `useAuth()` reports no user (after loading completes) |
| `PublicOnlyRoute.tsx` | Inverse guard: redirects to `/` if a user IS logged in (used for login/signup pages) |
| `AdminPrivateRoute.tsx` | `<Outlet>`-based guard for the `/admin/*` route subtree — redirects to `/admin/login` unless `user.role === 'ADMIN'`, and redirects away from `/admin/login` if already an admin |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `App.tsx` chooses which header to render based on path, not based on component composition — if adding a new top-level section that needs its own header treatment, that logic goes in `App.tsx`, not here.
- `PrivateRoute`/`PublicOnlyRoute` take a `children: JSX.Element` prop and wrap a single route element; `AdminPrivateRoute` instead renders `<Outlet />` and is meant to wrap a parent `<Route>` with nested child routes — don't use them interchangeably.
- All three guards depend on `AuthContext`'s `isLoading` flag to avoid a redirect flash before the session check (`GET /api/users/check`) resolves.

### Testing Requirements
- Manually verify: logged-out access to `/dashboard` or `/mypage` redirects to `/login`; logged-in access to `/login` redirects to `/`; non-admin access to `/admin/*` redirects to `/admin/login`.

### Common Patterns
- Each header/footer pairs a `.tsx` with a same-named `.module.css`.
- `Footer.tsx` embeds its modal component (`PolicyModal`) in the same file rather than extracting it — small, single-use presentational components are sometimes kept local like this.

## Dependencies

### Internal
- All route guards and `Header`/`AdminHeader` consume `useAuth()` from `../context/AuthContext`.

### External
- `react-router-dom` (`Link`, `Navigate`, `Outlet`, `useLocation`, `useNavigate`), `framer-motion` and `react-icons` (used only in `Header.tsx`).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
