<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# Components

## Purpose
Two small, shared modal dialogs reused across the `AdminPage` CRUD subpages (`WargamePage`, `JobPage`) for delete-confirmation and info/error messaging.

## Key Files
| File | Description |
|------|--------------|
| `ConfirmModal.tsx` | Yes/no confirmation dialog — `isOpen`, `onClose`, `onConfirm`, `message` props; used before destructive actions (e.g. deleting a wargame or job posting) |
| `InfoModal.tsx` | Single-button info dialog — `isOpen`, `onClose`, `message` props; used to surface success/error feedback after an API call |
| `Modal.module.css` | Shared CSS Module styling both `ConfirmModal` and `InfoModal` (overlay, content box, button group) |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Note the folder name is capitalized (`Components`), unlike the `components/` convention used elsewhere in `pages/*` (e.g. `Community/components/`, `MyPage/components/`) — this is a pre-existing inconsistency, not a typo to silently "fix" without checking all import references first (case-sensitivity matters on Linux deployment targets even though Windows dev environments won't catch a mismatch).
- Both components early-return `null` when `isOpen` is false rather than being conditionally rendered by the parent — callers still need their own `show*Modal` boolean state to control `isOpen`.

### Testing Requirements
- Manually verify via any admin list page's delete flow and any admin create/list page's success/error flow.

### Common Patterns
- Simple controlled-visibility modal pattern: parent owns `isOpen` state, passes `onClose`/`onConfirm` callbacks.

## Dependencies

### Internal
- Used by `../WargamePage/WargameListPage.tsx` and `../JobPage/JobListPage.tsx`.

### External
None (plain React).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
