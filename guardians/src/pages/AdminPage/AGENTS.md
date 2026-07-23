<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# AdminPage

## Purpose
The admin console, mounted at `/admin/*` in `App.tsx` and gated by `AdminPrivateRoute` (requires `user.role === 'ADMIN'`). Uses its own header (`AdminHeader`) instead of the public `Header`. Holds a standalone admin login page and a shared sidebar, plus one subfolder per manageable resource (dashboard, wargames, jobs, users).

## Key Files
| File | Description |
|------|--------------|
| `AdminLoginPage.tsx` | Separate admin login form — `POST /api/users/admin/login`, reuses `LoginPage/Login.module.css` for styling, shows `ErrorModal` on failure, calls `useAuth().login()` then navigates to `/admin/dashboard` |
| `AdminSidebar.tsx` | Inline-styled nav sidebar (대시보드/워게임 관리/커리어 관리/회원 관리) reused by every admin subpage below; highlights the active route |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `Components/` | Shared `ConfirmModal`/`InfoModal` dialogs reused by the admin CRUD pages (note capitalized name, unlike the lowercase `components/` convention used elsewhere) (see `Components/AGENTS.md`) |
| `DashboardPage/` | Admin ops dashboard showing infra service health (see `DashboardPage/AGENTS.md`) |
| `JobPage/` | Admin CRUD for job postings (see `JobPage/AGENTS.md`) |
| `UserPage/` | Admin user management (see `UserPage/AGENTS.md`) |
| `WargamePage/` | Admin CRUD for wargame challenges (see `WargamePage/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- `/admin/*` routing uses `AdminPrivateRoute` as an `<Outlet>`-wrapping parent route in `App.tsx` — new admin pages must be added as nested `<Route>` children there, and typically want `AdminSidebar` composed alongside them (most existing pages render `<AdminSidebar />` + main content side by side manually, there's no shared admin layout component).
- Note this `AdminPage/JobPage/` and `AdminPage/WargamePage/` folder names collide with the top-level `pages/JobPage/` and `pages/WargamePage/` — they are unrelated, admin-only counterparts. Double-check import paths and which one you're editing.

### Testing Requirements
- No automated tests. Manually verify via `/admin/login` with an admin account, then each CRUD page.

### Common Patterns
- Delete actions go through `ConfirmModal` (from `Components/`) rather than `window.confirm` — except `UserManagementPage.tsx`, which still uses `window.confirm`/`alert` directly (inconsistent with the rest of AdminPage).

## Dependencies

### Internal
- `useAuth()` from `../../context/AuthContext`, `AdminHeader` from `../../components/AdminHeader`.

### External
- `axios`, `react-router-dom`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
