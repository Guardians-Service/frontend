<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# MyPage

## Purpose
Authenticated user's personal account section, mounted at `/mypage/*` in `App.tsx` under `PrivateRoute`, using nested routing (`<Route path="/mypage/*">` with child routes rendered via `<Outlet>`).

## Key Files
| File | Description |
|------|--------------|
| `MypagePage.tsx` / `MypagePage.module.css` | Layout shell — renders `MypageSidebar` alongside an `<Outlet />` for the nested child route |
| `MypageInfoCard.tsx` | Default child route (`/mypage`) — profile card with edit-username/edit-password/delete-account actions, each opening a modal from `components/` |
| `MypageSidebar.tsx` | Nav sidebar: "내 정보" (`/mypage`) and "내가 쓴 글" (`/mypage/posts`), inline-styled |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `components/` | Modals used by `MypageInfoCard.tsx` for profile editing and account deletion (see `components/AGENTS.md`) |
| `posts/` | "내가 쓴 글" sub-route (`/mypage/posts`) — the user's own board posts and reviews (see `posts/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- `MypagePage.tsx` relies on `App.tsx`'s nested `<Route>` declarations (`path=""` → `MypageInfoCard`, `path="posts"` → `PostsPage`) — new nested `/mypage/*` routes must be registered in `App.tsx`, not here.
- `MypageInfoCard.tsx` reads `userId` from `useAuth().user?.id`, not from a route param — this page only ever shows the currently logged-in user's own info, not arbitrary user IDs.

### Testing Requirements
- No automated tests. Manually verify: `/mypage` loads profile info, edit modals work, `/mypage/posts` loads both tables.

### Common Patterns
- Nested-route layout pattern (`Outlet`) — same style used by `AdminPrivateRoute`.

## Dependencies

### Internal
- `useAuth()` from `../../context/AuthContext`.

### External
- `axios`, `react-router-dom` (`Outlet`).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
