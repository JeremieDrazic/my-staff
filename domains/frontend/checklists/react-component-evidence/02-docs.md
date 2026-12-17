# Docs — the page and the anatomy diagram

One MDX page per component. The anatomy diagram is the item nothing else in this repository asks
for, and the one a design system is recognised by.

- [ ] **P0** A description that says what the component is for, **when to use it and when not
      to** — and what to use instead.
- [ ] **P0** A **styled anatomy diagram**: a static SVG in the component's own folder, drawn in
      the design system's colours and tokens — **not** the real component rendered.
  - parts numbered, with a legend;
  - each number matches **exactly** the name of a slot, sub-component or prop in the code —
    `1. Dialog.Trigger`, `2. Dialog.Popup`, `3. leadingIcon` — reusing Base UI's own part names
    where the component wraps them;
  - updated whenever the API changes. That is part of the definition of done, not a follow-up.
- [ ] **P0** The props table is generated — `autodocs` or `<ArgTypes>` — and fed by the JSDoc on
      the props.
- [ ] **P1** An **Accessibility** section: a key-to-action table, the ARIA roles used, and what the
      integrator has to be careful about.
- [ ] **P1** Illustrated **Do / Don't**.
- [ ] **P1** Code examples for the common usages, as `<Canvas>` plus source.
- [ ] **P2** A link to the Figma frame and to the design system's spec.

## Anti-patterns

- An anatomy diagram that is a screenshot of the component, so it rots invisibly.
- Numbers in the diagram that do not match any name in the code, which teaches the wrong
  vocabulary.
- A docs page that lists the props and says nothing about when not to use the thing.
