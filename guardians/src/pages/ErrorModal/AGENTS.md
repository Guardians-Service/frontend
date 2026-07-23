<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# ErrorModal

## Purpose
Holds a single generic, inline-styled error dialog reused across the auth flow (`Login`, `Signup`, `FindPassword`, `AdminLoginPage`) to surface API error messages.

## Key Files
| File | Description |
|------|--------------|
| `ErrorModal.tsx` | `{ message, onClose }` props; fixed full-screen dark overlay + centered white card with a single "확인" (OK) button; all styling is inline (`style={{...}}`), no CSS Module |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- This is the auth-flow-specific error dialog — do not confuse it with `AdminPage/Components/InfoModal.tsx` (admin-only) or `Community/components/Modal.tsx` (generic confirm/info, reused across Community/Job/Ranking/Wargame). All three are separate, near-duplicate implementations of essentially the same "message + OK button" dialog — this is a known inconsistency, not a bug to unilaterally "fix" by consolidating without confirming with the user first (they have slightly different visual styling).
- Styling is inline rather than a CSS Module — if visual consistency with other modals is desired, that's a deliberate design choice to revisit, not an oversight to patch silently.

### Testing Requirements
- Manually trigger a login/signup/find-password failure to verify the modal displays and dismisses correctly.

### Common Patterns
N/A — single-file, single-purpose component.

## Dependencies

### Internal
- Imported by `../LoginPage/Login.tsx`, `../LoginPage/Signup.tsx`, `../LoginPage/FindPassword.tsx`, `../AdminPage/AdminLoginPage.tsx`.

### External
None (plain React, inline styles).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
