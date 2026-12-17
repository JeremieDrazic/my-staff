# Conventions

Layers, and dependencies only ever point downward:

| Layer | Holds | May import |
| :- | :- | :- |
| `src/primitives/` | layout and text bricks | tokens, utils |
| `src/ui/` | generic design-system components | primitives, `@base-ui/react` |
| `src/patterns/` | generic compositions | ui, primitives |
| `src/features/<domain>/` | business components | everything above, plus data, store, router |

- Design tokens only. No hex codes, no magic spacing.
- Every visible string goes through i18n. Generic components take their labels as props.
- Tests sit beside the file they test.
