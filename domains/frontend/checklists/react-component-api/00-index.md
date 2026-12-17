# react-component-api — checklist

The contract a component offers its callers: what it accepts, what it refuses to know, and how
it is composed. Two modes. **Create**: every item passes before the component is called
finished. **Audit**: evaluate an existing component, report, then fix by priority.

Priorities: **P0** the contract is wrong and callers will pay for it · **P1** expected on a
design system anyone else uses · **P2** polish.

**This checklist carries only what a linter cannot decide and an agent does not already do.**
The mechanical half — forbidden imports per layer, nested ternaries, a component declared inside
a component, a hardcoded colour — lives in the linter configuration that `adopt-component-rules`
installs. Measured on 2026-12-17: an agent with no checklist found all fourteen of those unaided.
What it could not know was everything below.

## Sections

- [01-layers.md](01-layers.md) — what a generic component is forbidden to know
- [02-props.md](02-props.md) — the shape of the public API
- [03-composition.md](03-composition.md) — Base UI, `render`, and composing instead of configuring
- [04-types.md](04-types.md) — what the type system should be made to prove

## Report format

```md
## <ComponentName> — `path/to/file.tsx`
Layer: ui · Score: P0 ✗ 0 · P1 ✗ 0 · P2 ✗ 0

| Prio | Section | Problem | Proposed fix |
| :- | :- | :- | :- |

Deliberately skipped: <item> — <reason>
```
