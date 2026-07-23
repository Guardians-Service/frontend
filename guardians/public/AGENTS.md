<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# public

## Purpose
Static assets served as-is from the site root by Vite (accessed via absolute URL paths like `/logo_no_BG.png`, not via JS `import`). This is distinct from `src/assets/`, whose images are bundled through module imports.

## Key Files
| File | Description |
|------|--------------|
| `basic_profile.png` | Default/fallback user profile avatar, used whenever `user.profileImageUrl` is unset (e.g. `Header.tsx`) |
| `login_logo.png` | Large visual shown on the left panel of `Login.tsx` and `AdminLoginPage.tsx` |
| `logo.png` | Guardians logo (alternate variant) |
| `logo_no_BG.png` | Transparent-background logo used in `Header.tsx`, `AuthHeader.tsx`, `AdminHeader.tsx`, and as the site favicon in `index.html` |
| `vite.svg` | Default Vite template favicon/asset — unused leftover from project scaffolding |

## Subdirectories
| Directory | Purpose |
|-----------|---------|
| `badges/` | Tier badge images (Bronze/Silver/Gold/Platinum) (see `badges/AGENTS.md`) |
| `fonts/` | Self-hosted Pretendard webfont files (see `fonts/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- Reference files here with an absolute path (e.g. `/logo.png`), never a relative import — Vite copies `public/` contents verbatim into the build output root.
- `vite.svg` appears to be unused scaffolding; confirm before deleting rather than assuming.

### Testing Requirements
- Visually verify any new/changed image renders correctly at its call site (`npm run dev`).

### Common Patterns
- Logo/branding and default-avatar images live here (referenced by absolute path); most other imagery (icons, team photos) lives in `src/assets/` instead and is imported.

## Dependencies

### Internal
- Referenced from `src/components/Header.tsx`, `AuthHeader.tsx`, `AdminHeader.tsx`, `src/pages/LoginPage/*`, `src/pages/AdminPage/AdminLoginPage.tsx`, and `index.html`.

### External
None.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
