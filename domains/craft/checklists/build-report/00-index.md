# build-report — checklist

Two modes. **Create**: run it over a report before handing the work back. **Audit**: evaluate a
report a builder returned, and decide whether the work can be trusted without re-reading it.

Priorities: **P0** the work cannot be trusted · **P1** expected on anything handed back · **P2**
polish.

Every criterion traces to an entry in `field-notes.md`.

## Sections

- [01-stopping.md](01-stopping.md) — did it stop where it should have, or guess
- [02-done.md](02-done.md) — what was actually run, and what only looks run
- [03-report.md](03-report.md) — scope, what was left, and the trade-off it settled

## Report format

```md
## <report under audit>
Score: P0 ✗ 0 · P1 ✗ 0 · P2 ✗ 0

| Prio | Section | Problem | Proposed fix |
| :- | :- | :- | :- |

Deliberately skipped: <item> — <reason>
```
