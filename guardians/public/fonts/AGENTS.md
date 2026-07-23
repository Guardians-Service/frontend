<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# fonts

## Purpose
Self-hosted Pretendard webfont files (Korean-optimized sans-serif), loaded via `@font-face` declarations in `src/index.css`. Nine weight variants, all in `.woff2` format.

## Key Files
| File | Description |
|------|--------------|
| `Pretendard-Thin.woff2` | Weight 100 |
| `Pretendard-ExtraLight.woff2` | Weight 200 |
| `Pretendard-Light.woff2` | Weight 300 |
| `Pretendard-Regular.woff2` | Weight 400 |
| `Pretendard-Medium.woff2` | Weight 500 |
| `Pretendard-SemiBold.woff2` | Weight 600 |
| `Pretendard-Bold.woff2` | Weight 700 |
| `Pretendard-ExtraBold.woff2` | Weight 800 |
| `Pretendard-Black.woff2` | Weight 900 |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- Each file is wired to a specific `font-weight` via `@font-face` in `src/index.css` — do not rename files without updating those declarations.
- The `pretendard` npm package is also listed as a dependency in `package.json`; this directory appears to be a self-hosted alternative/override rather than relying on the package's own font-serving. Don't assume both are unused — check `index.css` for which is actually active.

### Testing Requirements
- N/A — static assets. Verify font rendering visually if files change.

### Common Patterns
N/A.

## Dependencies

### Internal
- Loaded by `@font-face` rules in `src/index.css`.

### External
None (self-hosted, not loaded from a CDN).

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
