<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# UserPage (Admin)

## Purpose
Admin user management (`/admin/users`) — list all registered users, change a user's role, and delete a user.

## Key Files
| File | Description |
|------|--------------|
| `UserManagementPage.tsx` | Fetches `GET /api/users/admin/list`; supports role change via `PUT /api/users/admin/update-role/:id` and delete via `DELETE /api/users/admin/delete/:id`; paginates admins and regular users separately (`adminPage`/`userPage` state) |
| `UserDetailModal.tsx` | Detail modal for a single user (opened from the list, e.g. to inspect a user before acting on them) |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Unlike the sibling `JobPage`/`WargamePage` admin folders, this page still uses raw `window.confirm()`/`alert()` for delete confirmation and feedback instead of `ConfirmModal`/`InfoModal` from `../Components` — if unifying admin UX, this is the outlier to fix.
- Role changes and deletions both mutate local `users` state optimistically after the API call succeeds rather than refetching — keep that pattern if extending this page, or refetch explicitly if consistency becomes an issue.

### Testing Requirements
- No automated tests. Manually verify list load, role change, and delete at `/admin/users`.

### Common Patterns
- Splits a single fetched user list into two locally-paginated views (admins vs. regular users) rather than two API calls.

## Dependencies

### Internal
- `AdminSidebar` from `../AdminSidebar`.

### External
- `axios`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
