# react-component-accessibility — checklist

WCAG 2.2 AA, and the half of it a reviewer does not reach by reading. Two modes. **Create**:
every item passes before the component is called finished. **Audit**: evaluate, report, fix by
priority.

Priorities: **P0** somebody cannot use it · **P1** expected on anything shipped · **P2** polish.

**Measured on 2026-12-17**: an agent with no checklist found the obvious half unaided — a
`<div onClick>` for a destructive action, an `<img>` with no alternative text, an input labelled
only by its placeholder, `outline: none`. It then said plainly what it had not checked: contrast
ratios, zoom, reflow, forced colours, keyboard order, and anything a screen reader would say.
That list is this checklist.

## Sections

- [01-keyboard.md](01-keyboard.md) — operating it without a mouse, and where focus goes
- [02-announced.md](02-announced.md) — what a screen reader says, and when it says nothing
- [03-perception.md](03-perception.md) — contrast, zoom, reflow, forced colours, motion

## Report format

```md
## <ComponentName> — `path/to/file.tsx`
Score: P0 ✗ 0 · P1 ✗ 0 · P2 ✗ 0

| Prio | Section | Problem | Proposed fix |
| :- | :- | :- | :- |

Deliberately skipped: <item> — <reason>
```
