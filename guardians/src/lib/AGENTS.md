<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# lib

## Purpose
Shared utility modules. Currently holds a single file — a pre-configured axios instance — though it is not consistently used elsewhere in the codebase.

## Key Files
| File | Description |
|------|--------------|
| `api.ts` | `axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL, withCredentials: true })`, exported as the default export `api` |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- **Important gotcha**: most page components do NOT import `api` from here — they instead call the global `axios` directly and manually prepend `` `${import.meta.env.VITE_API_BASE_URL}` `` (or, less often, a bare relative `/api/...` path relying on the Vite dev-server proxy). Both patterns produce equivalent requests, but they're inconsistent across the codebase. When writing new code, prefer importing `api` from here and calling `api.get('/api/...')` to reduce duplication — but don't be surprised to find the older pattern elsewhere.
- If centralizing request logic (e.g. adding an interceptor for 401 handling), this is the right place — but note it will only affect call sites that actually import `api` from here, which today is a minority of the codebase.

### Testing Requirements
- No automated tests. Verify any change here against a page that actually imports `api` (grep for `from ".*lib/api"`).

### Common Patterns
N/A — this file predates the ad hoc-axios convention used elsewhere.

## Dependencies

### Internal
None.

### External
- `axios`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
