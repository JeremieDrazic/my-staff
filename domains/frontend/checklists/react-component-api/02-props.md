# Props — the shape of the public API

- [ ] **P0** **One vocabulary across the whole design system.** The same names and the same
      values everywhere: `size: 'sm' | 'md' | 'lg'`, `variant`, `tone: 'neutral' | 'danger'`.
      Somebody who has learned one component guesses the next one's API. This is the item a
      reviewer skips and a design system dies of.
- [ ] **P0** Mutually exclusive variants are a discriminated union, never combinable booleans.
      `variant: 'primary' | 'ghost'`, not `isPrimary` plus `isGhost` — which permits both at once
      and then picks a winner by accident.
- [ ] **P1** A component that renders a DOM element accepts and forwards that element's native
      props (`ComponentPropsWithoutRef<'button'>`) and spreads `...rest` onto the root.
- [ ] **P1** Names follow the platform where an equivalent exists — `disabled`, `checked`,
      `onChange` — rather than inventions like `isDisabled` or `onToggleCheck`.
- [ ] **P1** `className` and `style` are **merged, never replaced**: `mergeProps` from Base UI, or
      `cn()`.
- [ ] **P1** `ref` goes to the root element through React 19's `ref` prop. No `forwardRef` in new
      code.
- [ ] **P1** Anything input-like works **controlled and uncontrolled**:
      `value` / `defaultValue` / `onValueChange`, through a `useControllableState` hook.
- [ ] **P1** Handlers are `onX` as props and `handleX` inside, and a callback hands back the
      **value** that matters — `onValueChange(value)` — not only the event.
- [ ] **P1** State styling reads the **data attributes Base UI already exposes** — `data-open`,
      `data-disabled`, `data-checked`, `data-highlighted` — rather than a duplicated React state
      kept in sync to drive a class.
- [ ] **P2** Defaults come from destructuring, never `defaultProps`.
- [ ] **P2** JSDoc on the props that are not obvious. It surfaces in autocompletion and in the
      generated props table.

## Anti-patterns

- A boolean prop that serves exactly one caller: `isInSidebar`, `isForAdmin`.
- `if (type === 'X')` with business meaning inside a generic component.
- Prop names that drift between components: `size` here, `dimension` there, `scale` elsewhere.
