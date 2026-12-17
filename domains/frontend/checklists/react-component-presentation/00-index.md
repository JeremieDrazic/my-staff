# react-component-presentation — checklist

How it looks at every width, in both themes, in both directions, and in a language nobody tested.
Two modes. **Create**: every item passes before it is called finished. **Audit**: evaluate,
report, fix by priority.

Priorities: **P0** it is broken or inconsistent for somebody · **P1** expected on a design system
· **P2** polish.

The hardcoded hex and the arbitrary `z-index` are **in the linter**. Measured on 2026-12-17: an
agent found a `#5A7D5A` in a design-system component unaided, because the convention was written
down in the target repository. What it did not do was open the component at 320 px, or in
right-to-left, or with a German-length label.

## Sections

- [01-tokens.md](01-tokens.md) — the design system's values, and whose job spacing is
- [02-adapts.md](02-adapts.md) — widths, themes, and reading direction
- [03-words.md](03-words.md) — language, plurals, numbers and dates

## Report format

```md
## <ComponentName> — `path/to/file.tsx`
Score: P0 ✗ 0 · P1 ✗ 0 · P2 ✗ 0

| Prio | Section | Problem | Proposed fix |
| :- | :- | :- | :- |

Deliberately skipped: <item> — <reason>
```
