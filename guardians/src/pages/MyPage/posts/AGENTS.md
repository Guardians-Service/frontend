<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-07-23 | Updated: 2026-07-23 -->

# posts (MyPage)

## Purpose
"내가 쓴 글" (my posts) sub-route (`/mypage/posts`) — shows the logged-in user's own community board posts and their wargame reviews in two separate tables.

## Key Files
| File | Description |
|------|--------------|
| `PostsPage.tsx` / `PostsPage.module.css` | Composes `BoardsTable` and `ReviewsTable` under section headings |
| `BoardsTable.tsx` | Paginated table of the user's own board posts across FREE/STUDY/INQUIRY categories, with Korean category labels/colors (`categoryKorean`, `categoryColors` maps: 자유/스터디/문의) |
| `ReviewsTable.tsx` | Paginated table of the user's wargame reviews, `GET /api/users/:userId/reviews`, sorted newest-first |

## Subdirectories
None.

## For AI Agents

### Working In This Directory
- `BoardsTable.tsx`'s `categoryKorean`/`categoryColors` maps are local to this file — if a new board type is added elsewhere (see `Community/AGENTS.md`), this mapping needs a matching update or new post types will render with an unmapped/undefined color.
- Both tables read `user` from `useAuth()` directly rather than receiving it as a prop from `PostsPage.tsx` — each table independently guards on `user` being present before fetching.

### Testing Requirements
- No automated tests. Manually verify both tables load, paginate, and reflect posts/reviews actually created by the logged-in test account.

### Common Patterns
- Each table: `useAuth()` for the user ID → `axios.get` in `useEffect` → local pagination state.

## Dependencies

### Internal
- `useAuth()` from `../../../context/AuthContext`.

### External
- `axios`.

<!-- MANUAL: Any manually added notes below this line are preserved on regeneration -->
