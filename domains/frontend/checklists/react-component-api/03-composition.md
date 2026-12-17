# Composition — Base UI, `render`, and composing instead of configuring

The house's composition rules. None of this is guessable: an agent with no checklist reaches for
`asChild`, an `as` prop, or a `LinkButton` variant, because that is what most codebases taught it.

- [ ] **P0** Composition goes through **Base UI's `render` prop**. No `asChild`, no `as`, and no
      `LinkButton` / `RouterButton` variants. The component stays ignorant of the router:
      `<Button render={<Link to="/settings" />}>`.
- [ ] **P0** House components that render an element expose `render` too, built with `useRender`
      and `mergeProps` from `@base-ui/react`, typed as `useRender.ComponentProps<'tag'>`.
- [ ] **P0** With the **function form** of `render`, props are not merged for you. Always go
      through `mergeProps`. A function that spreads props by hand drops handlers silently.
- [ ] **P1** `render` composes behaviour and handlers and, in principle, renders **the same tag**
      as the default element. A `Button` rendered on something that is not a `<button>` says so
      with `nativeButton={false}`.
- [ ] **P1** Where a caller needs to customise a rendering, the answer is `children`, a slot or a
      render prop — never one more configuration prop.
- [ ] **P1** **Reusable means composable, not endlessly configurable.** Sub-components
      (`<Card><Card.Header/></Card>`) beat twenty props. The alarm goes off past about **eight
      configuration props**.
- [ ] **P1** What gets extracted first is **logic** — hooks, pure functions. JSX is allowed to
      repeat itself.
- [ ] **P1** Nothing built "just in case": no prop, variant or option without a real caller.
- [ ] **P0** **Simple beats repeated.** Where the two conflict, the version that reads more easily
      wins, and a duplication beats a wrong abstraction.
- [ ] **P0** Factor at the **third** occurrence, and only when the cases change **for the same
      reasons**. Two components that resemble each other by coincidence stay apart. No agent
      applies this unprompted; it is the single most expensive judgement in a design system.

## Anti-patterns

- `asChild`, an `as` prop, or `forwardRef` in new code.
- A `render` function that spreads props without `mergeProps`.
- An abstraction created at the second occurrence.
- A generic component holding booleans that serve a single screen.
