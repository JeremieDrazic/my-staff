# react-component-resilience — checklist

What the component does when the data is slow, absent, wrong, enormous, or in a language nobody
tested. Two modes. **Create**: every item passes before it is called finished. **Audit**:
evaluate, report, fix by priority.

Priorities: **P0** it breaks or misleads · **P1** expected on anything real users touch · **P2**
polish.

The state machine and the effects rules are **in the linter**, not here: an exhaustive dependency
array, a cleanup on every subscription, a component declared inside a component, an index key on
a filtered list. Measured on 2026-12-17: an agent found every one of those unaided. What it did
not do was open the component with ten thousand items in it, or with a name long enough to wrap.

## Sections

- [01-states.md](01-states.md) — loading, empty, refused, loaded, and where the boundaries sit
- [02-real-content.md](02-real-content.md) — what real data does to a layout
- [03-cost.md](03-cost.md) — the performance decisions a profiler, not a rule, settles
- [04-server.md](04-server.md) — rendering on a server and arriving in a browser

## Report format

```md
## <ComponentName> — `path/to/file.tsx`
Score: P0 ✗ 0 · P1 ✗ 0 · P2 ✗ 0

| Prio | Section | Problem | Proposed fix |
| :- | :- | :- | :- |

Deliberately skipped: <item> — <reason>
```
