<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# components (MyPage)

## Purpose
Modals used exclusively by `MyPage/MypageInfoCard.tsx` for editing profile fields and deleting the account.

## Key Files
| File | Description |
|------|--------------|
| `EditUsernameModal.tsx` | `PATCH /api/users/:userId/update` with `{ username }`; `onClose`/`onSuccess` props |
| `EditPasswordModal.tsx` | Current/new/confirm password fields, validated client-side before submission; `onClose`/`onSuccess` props |
| `DeleteUserModal.tsx` | Type-to-confirm account deletion — requires typing the literal word `'삭제'` (Korean for "delete") into an input before the confirm action is enabled |
| `SuccessModal.tsx` | Generic single-message success dialog shown after a successful edit/delete, inline-styled (same shape as `ErrorModal.tsx` but for success feedback) |
| `Modal.module.css` | Shared CSS Module for `EditUsernameModal`, `EditPasswordModal`, and `DeleteUserModal` |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Each edit modal reads `userId` from `useAuth().user?.id` internally rather than receiving it as a prop — they are tightly coupled to the currently-logged-in user, not reusable for editing arbitrary users.
- `DeleteUserModal.tsx`'s confirm button should stay disabled until the input exactly matches `'삭제'` — don't loosen this without discussing the UX tradeoff with the user, it's a deliberate friction point for a destructive action.
- `SuccessModal.tsx` here duplicates the shape of `pages/ErrorModal/ErrorModal.tsx` almost exactly (fixed overlay, centered card, single button, inline styles) — another instance of this codebase's repeated-rather-than-shared modal pattern.

### Testing Requirements
- Manually verify each modal's validation (password mismatch, empty username, incorrect delete-confirmation text) and success paths from `/mypage`.

### Common Patterns
- `onClose` + `onSuccess` callback props, with the parent (`MypageInfoCard.tsx`) responsible for refetching user info and showing `SuccessModal` after a successful edit.

## Dependencies

### Internal
- `useAuth()` from `../../../context/AuthContext`.

### External
- `axios`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
