<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# context

## Purpose
React Context providers for global application state. Currently holds a single provider — `AuthContext` — which is the app's entire state-management layer (there is no Redux/Zustand/etc.).

## Key Files
| File | Description |
|------|--------------|
| `AuthContext.tsx` | Defines `User` type (`id`, `email`, `username`, optional `role: 'USER' \| 'ADMIN'`, optional `profileImageUrl`), `AuthProvider` component, and the `useAuth()` hook (`{ user, login, logout, isLoading }`). On mount, calls `GET /api/users/check` then `GET /api/users/me` (both `withCredentials: true`) to hydrate the session from the backend's Redis-based cookie session; `logout()` calls `POST /api/users/logout` and navigates to `/`. Children are only rendered once `isLoading` is false. |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `AuthProvider` must remain inside a `<BrowserRouter>` — it calls `useNavigate()` internally (used by `logout()`), so it cannot be rendered outside the router (see `main.tsx`/`App.tsx` for the required nesting order).
- `AuthContext.tsx` builds its own axios calls directly with `axios` + `import.meta.env.VITE_API_BASE_URL` rather than importing the shared instance from `src/lib/api.ts` — this is consistent with how most page code does it, but be aware `lib/api.ts` exists as an alternative and isn't used here either.
- `login(userData)` just sets local state — it does not itself call an API; callers (e.g. `Login.tsx`, `AdminLoginPage.tsx`) are responsible for calling the login endpoint and passing the response's user object in.
- The `role` field is what distinguishes admin users; `AdminPrivateRoute` and `Header.tsx`'s admin-only dropdown link both check `user?.role === 'ADMIN'`.

### Testing Requirements
- No automated tests. Manually verify: session persists across a page refresh (via the `/api/users/check` + `/api/users/me` bootstrap), and `logout()` clears state and redirects to `/`.

### Common Patterns
- Single global context exposed via a custom hook (`useAuth`) that throws if used outside `AuthProvider` — follow this pattern if adding another context.

## Dependencies

### Internal
- Consumed by nearly every page and by the route guards in `src/components/`.

### External
- `axios`, `react-router-dom` (`useNavigate`).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
