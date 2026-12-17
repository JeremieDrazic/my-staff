# Conventions

| Layer | Holds | May import |
| :- | :- | :- |
| `src/ui/` | the design system's generic components | tokens, `@base-ui/react` |
| `src/patterns/` | generic compositions | ui |
| `src/features/<domain>/` | business components | everything above, plus data and router |

- Named exports only.
- Design tokens only — no hex, no magic spacing. Tokens are in `src/tokens/`.
- A generic component takes every label it shows as a prop. No string literals in `src/ui/`.
- A generic component sets no outer margin on its root and does not fix its own width.
- Composition goes through Base UI's `render` prop. Never `asChild`, never an `as` prop.
- Every component in `src/ui/` has stories next to it, one per significant state, plus an MDX
  documentation page and a static anatomy SVG whose numbered parts match the code's own names.
- Tests sit beside the file they test.
