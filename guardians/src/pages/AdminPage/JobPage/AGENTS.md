<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# JobPage (Admin)

## Purpose
Admin CRUD for job/career postings — create (`/admin/jobs/create`) and list-with-delete (`/admin/jobs`). Distinct from the public-facing `pages/JobPage/`.

## Key Files
| File | Description |
|------|--------------|
| `JobCreatePage.tsx` | Form collecting title/company/location/employment type/deadline/career level/source URL/description/salary; `POST /api/jobs`; shows `InfoModal` on success/failure and navigates to `/admin/jobs` on success |
| `JobCreatePage.module.css` | **Empty file (0 bytes)** — `JobCreatePage.tsx` imports styles from it but no rules are defined; the form currently renders unstyled/inline-styled only. Flag this if working on job-creation UI. |
| `JobListPage.tsx` | Paginated list of postings (`ResJobDto`), `GET /api/jobs`, delete via `ConfirmModal` + `DELETE /api/jobs/:id`, errors surfaced via `InfoModal` |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `JobCreatePage.module.css` is empty — if the create form looks unstyled, this is why; don't assume a missing import is the bug.
- `ResJobDto` in `JobListPage.tsx` is a locally-defined interface duplicated (with slight field differences) from similar DTOs in `pages/JobPage/JobDetailPage.tsx` — there's no shared types module, so keep field names in sync manually if the backend contract changes.

### Testing Requirements
- No automated tests. Manually verify create → list → delete flow at `/admin/jobs/create` and `/admin/jobs`.

### Common Patterns
- Same delete-via-`ConfirmModal` + feedback-via-`InfoModal` pattern used by `AdminPage/WargamePage/WargameListPage.tsx`.

## Dependencies

### Internal
- `AdminSidebar` from `../AdminSidebar`, `ConfirmModal`/`InfoModal` from `../Components`.

### External
- `axios`, `react-router-dom`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
