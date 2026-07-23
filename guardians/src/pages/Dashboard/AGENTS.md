<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# Dashboard

## Purpose
Authenticated user's personal learning-progress dashboard (`/dashboard`, `PrivateRoute`-protected). Composes a badge grid, user summary, and four `recharts`-based visualizations of the user's wargame-solving activity.

## Key Files
| File | Description |
|------|--------------|
| `DashboardPage.tsx` | Fetches badges (earned/unearned) and `userInfo` (nickname, score, rank, solvedCount, tier); renders badge grid + composes the four chart components below; manages several tooltip/description popovers with outside-click-to-close handlers |
| `RadarChart.tsx` | Category-score radar chart (`GET /api/users/:userId/dashboard/radar`) via `recharts`' `Radar`/`RadarChart`/`PolarGrid` |
| `ScoreTrendChart.tsx` | Bar chart of earned score over time (`GET /api/users/:userId/dashboard/score-trend`) with prev/next date navigation |
| `SolvedLineChart.tsx` | Line chart of solved-challenge counts, paired with a `react-calendar` date picker to select/highlight a specific day |
| `SolvedTimelineChart.tsx` | Paginated list/timeline of individually solved challenges (`GET /api/users/:userId/dashboard/timeline`), grouped and sorted by date |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- All four chart components take a `userId` prop (or read it from `useAuth()` in the parent) — they are not self-sufficient; `DashboardPage.tsx` is responsible for knowing the current user's numeric ID before rendering them.
- Each chart fetches its own data independently (no shared loading/error state) — expect four separate network requests when the dashboard loads.
- `react-circular-progressbar/dist/styles.css` and `react-calendar/dist/Calendar.css` are imported directly in this folder's files — don't remove these imports even though they look like they belong to `node_modules`.

### Testing Requirements
- No automated tests. Manually verify by logging in and visiting `/dashboard`; check each chart renders with real backend data and handles the empty/new-user case.

### Common Patterns
- Each chart component owns its own `useEffect` + `axios.get` + local `useState` — no shared data-fetching hook exists for the dashboard's four independent endpoints.

## Dependencies

### Internal
- `useAuth()` from `../../context/AuthContext`.

### External
- `recharts` (all four charts), `react-calendar` (`SolvedLineChart.tsx`), `react-circular-progressbar` (`DashboardPage.tsx`), `react-icons` (`AiOutlineInfoCircle`, `FaRegCalendarAlt`), `axios`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
