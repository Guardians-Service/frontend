<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# RankingPage

## Purpose
Public leaderboard (`/ranking`) showing all users ranked by score, with a top-3 podium highlight and a searchable/paginated full table. Clicking a user opens `UserInfoModal` (borrowed from `Community/`).

## Key Files
| File | Description |
|------|--------------|
| `RankingPage.tsx` | Fetches `GET /api/ranking`, splits results into `top3` and `allUsers`/`filteredUsers`; wires up `UserInfoModal` from `../../pages/Community/UserInfoModal.tsx` for click-through user detail |
| `RankCard.tsx` | Podium-style card for each of the top 3 ranks; own local `getTier(score)` implementation (Platinum ≥5000, Gold ≥3000, Silver ≥2000, Bronze <2000) |
| `RankingTable.tsx` | Paginated table (20/page) for the full ranked list; **duplicates** the same `getTier(score)` thresholds independently rather than importing from `RankCard.tsx` |
| `SearchBar.tsx` | Local search input (2-char minimum, validated via `../Community/components/Modal.tsx`) — parallel copy of the same-named component in `JobPage/`/`WargamePage/` |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `getTier()` tier-threshold logic is copy-pasted between `RankCard.tsx` and `RankingTable.tsx` (and again elsewhere — see `WargamePage/ProfileCard.tsx`, `Dashboard/DashboardPage.tsx`) — if tier thresholds change, all copies must be updated; there is no shared `getTier` utility to import from.
- `RankingPage.tsx` reaches into `Community/` for `UserInfoModal.tsx` via a relative path — this cross-feature import is intentional (the modal is generic enough), not a misplaced file.

### Testing Requirements
- No automated tests. Manually verify top-3 podium rendering, full-table pagination, search, and the user-info modal opening on click.

### Common Patterns
- Same "click a username → open `UserInfoModal`" pattern used in `Community/` board detail pages.

## Dependencies

### Internal
- `Community/UserInfoModal.tsx`, `Community/components/Modal.tsx` (via `SearchBar.tsx`).

### External
- `axios`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
