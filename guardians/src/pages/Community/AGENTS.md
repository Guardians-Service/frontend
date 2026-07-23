<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# Community

## Purpose
Community board feature (`/community/*`). Built around a single generic `BoardPage` component parameterized by `boardType` (`FREE`/`STUDY`/`INQUIRY`) reused for three of the four board types, plus a separately hand-rolled Q&A system tied to specific wargames, and an aggregated "hot posts" view.

## Key Files
| File | Description |
|------|--------------|
| `CommunityPage.tsx` | Community landing page (`/community`) — fetches the latest 5 posts per board type (free/study/qna/inquiry) via `GET /api/boards?type=X`, renders via `BoardSection` |
| `BoardPage.tsx` | Generic reusable board list, driven by `boardType`/`title`/`description`/`backgroundColor`/`writePath`/`detailPath` props; used by `FreeBoardPage`, `StudyBoardPage`, `InquiryBoardPage` |
| `FreeBoardPage.tsx` | Thin wrapper: `<BoardPage boardType="FREE" .../>` (`/community/free`) |
| `StudyBoardPage.tsx` | Thin wrapper: `<BoardPage boardType="STUDY" .../>` (`/community/study`) |
| `InquiryBoardPage.tsx` | Thin wrapper: `<BoardPage boardType="INQUIRY" .../>` (`/community/inquiry`) |
| `FreeBoardDetailPage.tsx` | Detail + comments page for a free-board post (`/community/free/:id`) |
| `StudyBoardDetailPage.tsx` | Detail + comments page for a study-board post (`/community/study/:id`) — near-duplicate of `FreeBoardDetailPage.tsx` (same `Board`/`Comment` shape, same `UserInfoModal` integration); not deduplicated into a shared component |
| `InquiryBoardDetailPage.tsx` | Detail + comments page for an inquiry-board post (`/community/inquiry/:id`) — same duplication pattern as the other two detail pages |
| `BoardWrite.tsx` / `BoardWrite.module.css` | Shared write form for FREE/STUDY/INQUIRY posts, taking a `type` prop (used with all three at `/community/{free,study,inquiry}/write`) |
| `BoardEdit.tsx` | Shared edit form (`/community/{free,study,inquiry}/edit/:id`) — fetches the post, patches title/content via `PATCH /api/boards/:id` |
| `HotBoardPage.tsx` / `HotBoardPage.module.css` | Aggregated "hot posts" view across all board types (`/community/hot`), `GET /api/boards/hot` |
| `QnaBoardPage.tsx` | Wargame-linked Q&A list (`/community/qna`), `GET /api/qna/questions` — separate data model from the generic `BoardPage` system |
| `QnaDetailPage.tsx` | Q&A question detail + answers (`/community/qna/:id`) |
| `QnaWrite.tsx` | New Q&A question form, includes a wargame search/select dropdown (`/community/qna/write`) |
| `QnaEdit.tsx` | Edit an existing Q&A question, including changing the linked wargame (`/community/qna/edit/:id`) |
| `UserInfoModal.tsx` / `UserInfoModal.module.css` | Popup showing a clicked user's profile + tier/stats; opened from post/comment authors on the detail pages, also reused by `RankingPage` |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `components/` | Community-local shared UI: generic confirm/info modal, search bar, sidebar nav, board preview card, and shared detail-page CSS (see `components/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- FREE/STUDY/INQUIRY share `BoardPage.tsx` for listing but each has its **own separate, near-identical** detail page component (`FreeBoardDetailPage`/`StudyBoardDetailPage`/`InquiryBoardDetailPage`) rather than a shared one — if fixing a bug in one (e.g. comment posting, like toggling), check whether the same bug exists in the other two.
- QNA is a fundamentally different data model (`Qna`/`Answer`, tied to a `wargameId`) from the `Board`/`Comment` model used by FREE/STUDY/INQUIRY — don't assume `BoardPage.tsx` can be reused for it.
- `components/Modal.tsx` (note: lowercase `components/`, not this `Community/` folder itself) is the generic confirm/info dialog imported throughout this folder and reused well beyond `Community/` (see `components/AGENTS.md`).

### Testing Requirements
- No automated tests. Manually verify list → detail → write/edit → delete flows for each of the four board types plus Q&A.

### Common Patterns
- Backend responses unwrapped as `res.data.result.data` / `res.data.result?.data`.
- Detail pages all follow: fetch post + comments → render → `UserInfoModal` on author click → `components/Modal.tsx` for confirm/info dialogs.

## Dependencies

### Internal
- `useAuth()` from `../../context/AuthContext`.

### External
- `axios`, `react-router-dom`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
