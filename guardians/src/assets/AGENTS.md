<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# assets

## Purpose
Image assets bundled via JavaScript `import` statements (as opposed to `public/`, which is referenced by absolute URL path). Roughly 25 PNG/SVG files: small UI icons, a duplicate set of tier badges, and team member photos used on the home page.

## Key Files
| File | Description |
|------|--------------|
| `search.png`, `reset.png`, `edit.png`, `lock.png`, `mail.png`, `smile.png`, `view.png`, `like.png`, `comment.png` | Small UI icons used inline in form inputs, search bars, and board/wargame cards |
| `location.png`, `location2.png`, `career.png`, `company.png`, `company2.png`, `employee.png`, `money.png`, `calendar.png` | Icons used specifically on `JobPage`/`JobDetailPage`/`JobCard` |
| `BRONZE.png`, `SILVER.png`, `GOLD.png`, `PLATINUM.png` | Duplicate copies of the tier badges also present in `public/badges/` — imported directly rather than referenced by path in some components |
| `HJH.png`, `JH.png`, `YJ.png` (aliased as `dev1`/`dev2`/`dev3` on import) | Team member photos shown in the "review carousel" section of `HomeIntroSection.tsx` |
| `dev1.png`, `dev2.png` | Unused/legacy team photo files (superseded by `HJH.png`/`JH.png`/`YJ.png`) — verify before deleting |
| `react.svg` | Default Vite template asset — unused leftover from scaffolding |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Import files here as JS modules (`import icon from "../../assets/search.png"`), not by absolute path — Vite fingerprints and bundles them.
- There is duplication with `public/badges/` for the tier badge images; if updating badge artwork, update both locations or consolidate.
- Confirm whether `dev1.png`/`dev2.png` are truly unused before deleting — a grep for their filename (not the `dev1`/`dev2` import alias, which is now bound to `HJH.png`/`JH.png`) will confirm.

### Testing Requirements
- Visually verify icon/photo rendering at each call site after changes.

### Common Patterns
- Relative import depth varies by how deep the importing file is nested (e.g. `../../assets/x.png` from `pages/JobPage/`, `../../../assets/x.png` from `pages/Community/components/`).

## Dependencies

### Internal
- Imported across most `pages/*` subfolders and a few `components/`.

### External
None.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
