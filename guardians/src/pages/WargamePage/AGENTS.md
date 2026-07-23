<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# WargamePage

## Purpose
The core CTF wargame feature of the platform — a challenge browser (`/wargame`) with filtering/search/bookmarks, and a challenge detail page (`/wargame/:id`) with Q&A and a live "who's currently solving this" status card. Distinct from the admin counterpart at `pages/AdminPage/WargamePage/`.

## Key Files
| File | Description |
|------|--------------|
| `WargamePage.tsx` | List page — composes `SearchBar`, `FilterBar`, `WargameTable`, `ProfileCard` (sidebar), `PopularWargameList`, and `TopLikedWargameSlider`; fetches all challenges and filters client-side (`useMemo`) |
| `WargameDetailPage.tsx` / `WargameDetailPage.module.css` | Challenge detail — description, Docker/file download links, flag info, embeds `QACard` (per-challenge Q&A) and `WargameUserStatusCard` (live solver list) |
| `FilterBar.tsx` / `FilterBar.module.css` | `react-select`-based filters: category (Web/Crypto/Forensic/BruteForce/SourceLeak — English slugs, distinct from the admin form's Korean labels), difficulty level, solved status, bookmarked-only toggle |
| `SearchBar.tsx` | Local search input (2-char minimum via `../Community/components/Modal.tsx`) — parallel copy of the pattern used in `JobPage/`/`RankingPage/` |
| `ProfileCard.tsx` | Sidebar summary card — nickname, tier badge (own local `getTierBadgeUrl`/`badgeMap`), score, rank, solved count |
| `PopularWargameList.tsx` | "Hot" challenges list, `GET /api/wargames/hot` (uses a relative `/api/wargames/hot` path relying on the dev-server proxy, unlike most other fetches which build a full URL) |
| `TopLikedWargameSlider.tsx` | Swipeable horizontal carousel of top-liked challenges (`react-swipeable` + manual `scrollBy`) |
| `WargameTable.tsx` | Paginated (20/page) challenge table with Korean category label mapping (`categoryMap`) |
| `QACard.tsx` / `QACard.module.css` | Per-challenge Q&A preview card, links to `/community/qna/:id` on click |
| `WargameUserStatusCard.tsx` / `WargameUserStatusCard.module.css` | Table of users currently attempting the challenge, with a "first solver" flag |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Category values here are English slugs (`Web`, `Crypto`, `Forensic`, `BruteForce`, `SourceLeak`) mapped to Korean labels locally in both `FilterBar.tsx` (`categoryOptions`) and `WargameTable.tsx` (`categoryMap`) — these are separate, hand-maintained mappings and must be kept in sync manually; also note the admin creation form (`AdminPage/WargamePage/WargameCreatePage.tsx`) uses numeric `categoryId`s instead, a third representation of the same concept.
- `ProfileCard.tsx` has its own local `getTierBadgeUrl`/`badgeMap`/tier-threshold logic, duplicated from `RankingPage/RankCard.tsx` and `Dashboard/DashboardPage.tsx` — no shared tier utility exists yet.
- `PopularWargameList.tsx` fetches via a bare relative path (`/api/wargames/hot`) rather than the full `VITE_API_BASE_URL`-prefixed URL most other components use — this depends on the Vite dev-server proxy (or same-origin deployment) working correctly; be aware this is the exception, not the rule, if debugging why a fetch works in dev but not elsewhere.

### Testing Requirements
- No automated tests. Manually verify: filter/search combinations on `/wargame`, challenge detail load, Q&A card navigation, and swipeable slider interaction (`/wargame/:id`).

### Common Patterns
- Icons imported from `../../assets/` (view, like, comment, search, reset).
- Same 2-char-minimum search pattern and shared `Community/components/Modal.tsx` dependency as `JobPage/`/`RankingPage/`.

## Dependencies

### Internal
- `Community/components/Modal.tsx` (via `SearchBar.tsx`).

### External
- `axios`, `react-router-dom`, `react-select` (`FilterBar.tsx`), `react-swipeable` (`TopLikedWargameSlider.tsx`), `react-icons`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
