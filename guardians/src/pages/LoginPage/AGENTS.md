<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# LoginPage

## Purpose
Public auth flow — login, signup (with email verification), signup success, and password reset. All four routes (`/login`, `/signup`, `/signup/success`, `/findPassword`) are wrapped in `PublicOnlyRoute` in `App.tsx`, so they redirect away if the user is already authenticated.

## Key Files
| File | Description |
|------|--------------|
| `Login.tsx` / `Login.module.css` | `POST /api/users/login`; on success calls `useAuth().login(userData)` and navigates to `/`; errors shown via `ErrorModal`. Styling reused by `AdminPage/AdminLoginPage.tsx` |
| `Signup.tsx` / `Signup.module.css` | Multi-field signup with an email-verification-code step (`emailCodeSent`/`emailVerified`/`verificationCode` state) and password-confirmation matching; embeds its own `TermsModal` component in-file (separate from `Footer.tsx`'s `PolicyModal`, same idea) |
| `SignupSuccess.tsx` / `SignupSuccess.module.css` | Static confirmation screen with a "로그인하러 가기" button navigating to `/login` |
| `FindPassword.tsx` / `FindPassword.module.css` | Two-step flow (`step: 'email' \| 'verify'`): request a reset code via email (`GET /api/users/find-id`, `GET /api/users/:userId/reset-password/send-code`), then verify code + set new password |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- All four pages talk directly to `axios` + `import.meta.env.VITE_API_BASE_URL`, not the shared `src/lib/api.ts` instance — consistent with the rest of the codebase's convention.
- `Signup.tsx` and `Footer.tsx` each define their own near-identical inline `TermsModal`/`PolicyModal` component for displaying terms-of-service/privacy-policy text — not shared, so if the legal copy changes, both need updating.
- `FindPassword.tsx`'s step machine is driven by a single `step` string, not a route param — the whole flow stays on `/findPassword` with no URL change between steps.

### Testing Requirements
- No automated tests. Manually verify: signup with valid/invalid verification code, login with valid/invalid credentials, and the full find-password round trip.

### Common Patterns
- Each page pairs a `.tsx` with a same-named `.module.css`; icons (`mail.png`, `lock.png`, `smile.png`) imported from `../../assets/`.
- Errors surfaced via the shared `../ErrorModal/ErrorModal.tsx` (except `FindPassword.tsx`, which manages its own local `showModal`/`modalMessage` state with the same component).

## Dependencies

### Internal
- `useAuth()` from `../../context/AuthContext` (`Login.tsx` only), `../ErrorModal/ErrorModal`.

### External
- `axios`, `react-router-dom`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
