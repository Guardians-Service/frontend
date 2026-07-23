<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# WargamePage (Admin)

## Purpose
Admin CRUD for wargame challenges — create (`/admin/wargames/create`) and list-with-delete (`/admin/wargames`). Distinct from the public-facing `pages/WargamePage/`.

## Key Files
| File | Description |
|------|--------------|
| `WargameCreatePage.tsx` | Form for title/description/difficulty/score/category/dockerImageUrl/fileUrl/flag; category and difficulty are `react-select` dropdowns (`categoryOptions`: 웹/암호/포렌식/브루트포스/소스리스, `difficultyOptions`: EASY/MEDIUM/HARD); `POST /api/wargames/admin`; navigates to `/admin/wargames` on success |
| `WargameCreatePage.module.css` | Styling for the create form |
| `WargameListPage.tsx` | Paginated list of wargames, `GET /api/wargames`, delete via `ConfirmModal` + `DELETE /api/wargames/admin/:id`, feedback via `InfoModal` |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `categoryOptions` here (Korean labels: 웹/암호/포렌식/브루트포스/소스리스) map to numeric `categoryId` values (1–5) sent to the backend — this differs from the public `WargamePage/FilterBar.tsx`, which filters by English category slugs (`Web`/`Crypto`/`Forensic`/`BruteForce`/`SourceLeak`). If the category list changes on the backend, both places need updating, and there's no shared category-options module.
- The delete endpoint here is `/api/wargames/admin/:id`, distinct from the public read endpoint `/api/wargames/:id` used elsewhere — don't conflate the two when tracing API calls.

### Testing Requirements
- No automated tests. Manually verify create → list → delete flow at `/admin/wargames/create` and `/admin/wargames`.

### Common Patterns
- Same delete-via-`ConfirmModal` + feedback-via-`InfoModal` pattern used by `AdminPage/JobPage/JobListPage.tsx`.

## Dependencies

### Internal
- `AdminSidebar` from `../AdminSidebar`, `ConfirmModal`/`InfoModal` from `../Components`.

### External
- `axios`, `react-router-dom`, `react-select`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
