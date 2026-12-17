# Adapts — widths, themes, and reading direction

Every item here needs the component open at a size. None can be read off the source.

- [ ] **P1** Checked from **320 px to a wide desktop**. Not "responsive classes are present" —
      opened, at those widths, and looked at.
- [ ] **P1** A component that lives inside containers of varying width uses **container queries**,
      not the viewport. A viewport query is a guess about where the component sits.
- [ ] **P1** **Logical CSS properties** — `margin-inline-start`, `padding-block` — so the
      component works right-to-left without a second stylesheet.
- [ ] **P1** Mobile is a **layout**, not a narrower copy. What moves, stacks or changes shape is a
      decision; a squeezed desktop is not.

## How to actually check these

Screenshots at 390, 768 and 1280 px, one in each theme, one with `dir="rtl"`. A sign-in page's
field of characters was hidden below 64 rem for weeks in one of these repositories, and nothing
said so — not a reviewer, not a test, not a person. No methodology catches that. Looking does.

## Anti-patterns

- `margin-left` in a product that will be translated.
- A media query on the viewport inside a component used in a sidebar and in a full-width page.
- Responsive classes written and never rendered.
