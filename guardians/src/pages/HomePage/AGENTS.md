<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# HomePage

## Purpose
Public landing page (`/`), the first thing visitors see. Combines a hero section with a features/reviews/team section, both animated with `framer-motion`.

## Key Files
| File | Description |
|------|--------------|
| `Home.tsx` | Top-level page — animated hero heading/subtext on a gradient background, composes `HomeIntroSection` below it |
| `HomeIntroSection.tsx` / `HomeIntroSection.module.css` | Core features list (실전형 워게임/성장 대시보드/경쟁과 협력, each with a `react-icons` icon), a review quote carousel (`reviews` array), team member photos (`dev1`/`dev2`/`dev3`, actually `HJH.png`/`JH.png`/`YJ.png`), and a CTA that varies based on `useAuth()` (e.g. "회원가입" vs. a logged-in-specific call to action) |
| `SectionWrapper.tsx` | Reusable scroll-into-view animation wrapper — combines `react-intersection-observer`'s `useInView` (`triggerOnce: true`) with a `framer-motion` fade/slide-up transition; used to wrap sections that should animate in as the user scrolls |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `SectionWrapper.tsx` is a generic, reusable animation wrapper (not Home-specific in principle) but currently only lives and is used here — if another page needs the same scroll-in effect, consider whether to move it to `src/components/` rather than duplicating it.
- `FeatureItem` in `HomeIntroSection.tsx` is a small presentational subcomponent defined in the same file rather than extracted, consistent with this codebase's convention for single-use components.

### Testing Requirements
- No automated tests. Manually verify scroll animations and that the CTA changes correctly based on login state.

### Common Patterns
- Inline `style={{}}` objects are used heavily in `Home.tsx`; `HomeIntroSection.tsx` mixes inline styles with its CSS Module.

## Dependencies

### Internal
- `useAuth()` from `../../context/AuthContext.tsx` (note the `.tsx` extension is included in this import, unlike most other files).

### External
- `framer-motion`, `react-intersection-observer`, `react-icons`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
