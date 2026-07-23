<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# DashboardPage

## Purpose
Admin operations dashboard (`/admin/dashboard`) — distinct from the user-facing `pages/Dashboard/`. Displays infrastructure service health/status cards (ArgoCD, Jenkins, Grafana, etc.) with outbound links to each service's own admin UI.

## Key Files
| File | Description |
|------|--------------|
| `AdminDashboard.tsx` | `ServiceCard` subcomponent (renders name/icon/status/details with color-coded status badge) plus `AdminDashboardPage`, which defines hardcoded `serviceUiUrls` (ArgoCD, Jenkins, Grafana admin URLs) and composes `AdminSidebar` + a grid of `ServiceCard`s |
| `AdminDashboard.module.css` | Styling for the service cards and status color variants (`statusHealthy`, `statusWarning`, `statusError`, `statusInfo`) |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `serviceUiUrls` are hardcoded to specific hostnames/ports (e.g. `argocd.admin.com:30101`) — these are environment-specific and will need updating if the underlying infra (see `Guardians-Infra` repo) changes its exposed URLs.
- Status values compared are backend-supplied strings (`HEALTHY`, `UNHEALTHY`, `ERROR_FETCHING`, `DEGRADED`) — `getStatusColor()` does case-insensitive substring matching, so keep new status strings compatible with that matching logic if extending it.

### Testing Requirements
- No automated tests. Manually verify by loading `/admin/dashboard` while logged in as an admin.

### Common Patterns
- Presentational subcomponent (`ServiceCard`) defined in the same file as the page that uses it, rather than extracted — consistent with other small, single-use components in this codebase.

## Dependencies

### Internal
- `AdminSidebar` from `../AdminSidebar`.

### External
- `axios` (imported but the health-check fetch logic is truncated/likely calls a backend health endpoint — verify current implementation before relying on this description for exact behavior).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
