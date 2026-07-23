<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# pages

## Purpose
Contains one folder per route/feature area of the app. This directory itself has no files of its own — it's purely a grouping of feature folders, each corresponding to one or more routes registered in `src/App.tsx`.

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `HomePage/` | Public landing page (`/`) (see `HomePage/AGENTS.md`) |
| `LoginPage/` | Auth flow: login, signup, signup success, find password (see `LoginPage/AGENTS.md`) |
| `Dashboard/` | Authenticated user's learning-progress dashboard (`/dashboard`) (see `Dashboard/AGENTS.md`) |
| `MyPage/` | Authenticated user's account section (`/mypage/*`) (see `MyPage/AGENTS.md`) |
| `WargamePage/` | Core CTF wargame challenge list and detail (`/wargame`, `/wargame/:id`) (see `WargamePage/AGENTS.md`) |
| `RankingPage/` | Public leaderboard (`/ranking`) (see `RankingPage/AGENTS.md`) |
| `JobPage/` | Public job/career board (`/job`, `/job/:id`) (see `JobPage/AGENTS.md`) |
| `Community/` | Community boards (free/study/inquiry/Q&A/hot) (`/community/*`) (see `Community/AGENTS.md`) |
| `ErrorModal/` | Single shared error-dialog component used across auth pages (see `ErrorModal/AGENTS.md`) |
| `AdminPage/` | Admin console (`/admin/*`) — separate login, dashboard, and CRUD pages for wargames/jobs/users (see `AdminPage/AGENTS.md`) |

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
