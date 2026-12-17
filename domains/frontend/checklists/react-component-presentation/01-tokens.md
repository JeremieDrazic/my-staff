# Tokens — the design system's values

- [ ] **P0** Colours, spacing, radii and type come from the design system's tokens. No magic
      value, anywhere, `ui/` included.
- [ ] **P1** **A generic component sets no outer margin on its root, and does not fix its own
      width.** Spacing between things is the parent's job. This is the rule that decides whether a
      component can be reused in a layout nobody has designed yet, and no agent applies it
      unprompted.
- [ ] **P1** No arbitrary `z-index`. Either a token scale or a portal — and a number inside a
      portal root cannot climb out of it, which is usually the whole answer.
- [ ] **P1** Dark mode and any other theme the product supports are actually supported, and were
      looked at.

## Anti-patterns

- `mt-4` on a component's root, so every caller fights it.
- A `z-index: 9999` that solves today's stacking and breaks the next portal.
- A token scale with one value added "just for this screen".
