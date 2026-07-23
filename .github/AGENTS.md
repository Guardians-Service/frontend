<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# .github

## Purpose
Holds GitHub-specific repository configuration. Currently limited to a single pull request template — there are no GitHub Actions workflows in this repo (CI/CD runs via the Jenkinsfile at the repo root instead).

## Key Files
| File | Description |
|------|--------------|
| `PULL_REQUEST_TEMPLATE.md` | Korean-language PR template with sections for title convention, summary of changes, detailed rationale, a review checklist (functionality, error handling, API response consistency, cleanup), test results, and linked issues |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- When opening a PR against this repo, follow the section structure in `PULL_REQUEST_TEMPLATE.md`.
- Do not add GitHub Actions workflow files here without checking with the user first — this repo intentionally uses Jenkins for CI/CD, not GitHub Actions.

### Testing Requirements
N/A — documentation only.

### Common Patterns
N/A.

## Dependencies

### Internal
None.

### External
None.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
