<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# components (Community)

## Purpose
Community-local shared UI pieces. Notably, `Modal.tsx` here is the most widely reused generic modal in the entire app — imported not just within `Community/` but also by `JobPage/SearchBar.tsx`, `RankingPage/SearchBar.tsx`, `WargamePage/SearchBar.tsx`, and `pages/LoginPage/QnaEdit`-adjacent code, despite living under this feature-specific folder.

## Key Files
| File | Description |
|------|--------------|
| `Modal.tsx` / `Modal.css` | Generic confirm/info dialog — `isOpen`, `onClose`, `onConfirm?`, `confirmText`/`cancelText` (default 확인/취소), `message`, `showCancelButton` props. The most reused modal in the codebase (imported from outside `Community/` as `../Community/components/Modal.tsx`) |
| `SearchBar.tsx` | Community-specific search input (Enter-to-search + click-to-search), used within board list pages |
| `Sidebar.tsx` | Community section nav (전체/핫/Q&A/자유/스터디/문의 게시판 links), inline-styled |
| `BoardSection.tsx` | Preview card (title/description/post list table) used on `CommunityPage.tsx` for each board-type preview |
| `BoardDetailPage.module.css` | Shared CSS Module for `FreeBoardDetailPage`, `StudyBoardDetailPage`, and `InquiryBoardDetailPage` |
| `QnaDetailPage.module.css` | CSS Module specific to `QnaDetailPage.tsx` |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- **Be careful changing `Modal.tsx`/`Modal.css`**: because it's imported from `pages/JobPage/`, `pages/RankingPage/`, and `pages/WargamePage/` via relative paths like `../Community/components/Modal.tsx`, a change here has app-wide blast radius, not just within `Community/`. Grep for `Community/components/Modal` before modifying its props/behavior.
- `SearchBar.tsx` here is Community-specific and distinct from the similarly-named `SearchBar.tsx` files duplicated per-feature in `JobPage/`, `RankingPage/`, and `WargamePage/` — they are not the same component, just parallel near-copies (each with its own 2-character minimum-length validation using `Modal.tsx`).

### Testing Requirements
- Given `Modal.tsx`'s wide reuse, test any change to it across all its consumers: Community board flows, and the search bars in Job/Ranking/Wargame pages.

### Common Patterns
- Minimum search-keyword length (2 chars) validated client-side using `Modal.tsx` for the warning message.

## Dependencies

### Internal
- Consumed by files throughout `Community/` and by `SearchBar.tsx` implementations in `JobPage/`, `RankingPage/`, `WargamePage/`.

### External
None beyond React itself.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
