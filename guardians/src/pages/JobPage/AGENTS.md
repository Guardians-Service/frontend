<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# JobPage

## Purpose
Public job/career board — browse (`/job`) and view detail (`/job/:id`) for job postings. Distinct from the admin counterpart at `pages/AdminPage/JobPage/`.

## Key Files
| File | Description |
|------|--------------|
| `JobPage.tsx` / `JobPage.module.css` | List page — fetches all jobs (`GET /api/jobs`), applies client-side search/filter (`JobFilterBar`, `SearchBar`), paginates (16/page), renders `JobCard` grid |
| `JobCard.tsx` | Individual job list-item card — title, company, region, career level, employment type, deadline |
| `JobDetailPage.tsx` | Detail view by `:id` — fetches the single job plus appears to support prev/next navigation between postings (`ApiJobDto`/`ResJobDto` interfaces both present, suggesting a raw-vs-mapped DTO split) |
| `JobFilterBar.tsx` | `react-select`-based filters: 신입/경력/무관 (career level), 정규직/계약직 (employment type), region (서울/부산/대전/광주/인천/대구) |
| `SearchBar.tsx` | Local search input (2-char minimum, validated via `Community/components/Modal.tsx`) |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Filtering/search happens **client-side** against a full `fullJobList` fetched once — `JobPage.tsx` keeps a separate `jobList` (filtered view) and `fullJobList` (source of truth) in state; when adding new filter criteria, filter against `fullJobList` and write the result to `jobList`.
- `JobDetailPage.tsx` defines two very similar interfaces (`ApiJobDto` and `ResJobDto`) — check which one the current backend response actually matches before assuming either is authoritative.
- `SearchBar.tsx` here is a near-duplicate of the ones in `RankingPage/` and `WargamePage/` (same 2-char-minimum pattern via the shared `Community/components/Modal.tsx`) — not a shared component, just parallel copies.

### Testing Requirements
- No automated tests. Manually verify filter combinations, search, pagination, and detail navigation at `/job` and `/job/:id`.

### Common Patterns
- Icons imported from `../../assets/` (company, location, money, employee, career, calendar, reset icons).

## Dependencies

### Internal
- `Community/components/Modal.tsx` (via `SearchBar.tsx`).

### External
- `axios`, `react-router-dom`, `react-select`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
