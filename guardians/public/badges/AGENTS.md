<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# badges

## Purpose
Tier badge artwork for the gamified ranking system. Four PNG images, one per tier, displayed wherever a user's tier is shown (ranking page, dashboard, user info modal).

## Key Files
| File | Description |
|------|--------------|
| `BRONZE.png` | Bronze tier badge (lowest tier, score < 1000 per the `getTier` logic in `RankCard.tsx`) |
| `SILVER.png` | Silver tier badge (score ≥ 1000) |
| `GOLD.png` | Gold tier badge (score ≥ 3000) |
| `PLATINUM.png` | Platinum tier badge (highest tier, score ≥ 5000) |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- These are referenced by absolute path via a `badgeMap: Record<string, string>` pattern repeated in several components (e.g. `WargamePage/ProfileCard.tsx`, `Community/UserInfoModal.tsx`), mapping the uppercase tier name to `/badges/<TIER>.png`. Duplicate copies of these same images also exist in `src/assets/` (imported rather than referenced by path) — check both locations if updating badge artwork.
- Tier thresholds are duplicated across multiple components (`RankCard.tsx`, `RankingTable.tsx`, `ProfileCard.tsx`, `DashboardPage.tsx`) rather than centralized — if changing tier cutoffs, search for all `getTier`/`badgeMap` occurrences.

### Testing Requirements
- Visually confirm badge rendering on `/ranking`, `/dashboard`, `/wargame`, and any board detail page (via `UserInfoModal`).

### Common Patterns
- Files are referenced as `/badges/<TIER_UPPERCASE>.png` strings, not imported.

## Dependencies

### Internal
- Used by `src/pages/RankingPage/RankCard.tsx`, `RankingTable.tsx`, `src/pages/WargamePage/ProfileCard.tsx`, `src/pages/Dashboard/DashboardPage.tsx`, `src/pages/Community/UserInfoModal.tsx`.

### External
None.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
