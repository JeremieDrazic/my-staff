# react-component-evidence — checklist

What proves the component works: its stories, its documentation page, and the tests that are not
stories. Two modes. **Create**: every item passes before it is called finished. **Audit**:
evaluate, report, fix by priority.

Priorities: **P0** nothing proves it works · **P1** expected on a design system anyone else uses
· **P2** polish.

This is the checklist an agent reaches least on its own. Measured on 2026-12-17: a review with no
checklist noticed there was no test file — because the target repository's conventions said tests
sit beside the code — and said nothing at all about stories, a documentation page, or an anatomy
diagram. None of that is guessable.

## Sections

- [01-stories.md](01-stories.md) — one story per state, and the story as the test
- [02-docs.md](02-docs.md) — the documentation page and the anatomy diagram
- [03-tests.md](03-tests.md) — what belongs in a test file rather than in a story

## Report format

```md
## <ComponentName> — `path/to/file.tsx`
Score: P0 ✗ 0 · P1 ✗ 0 · P2 ✗ 0

| Prio | Section | Problem | Proposed fix |
| :- | :- | :- | :- |

Deliberately skipped: <item> — <reason>
```
