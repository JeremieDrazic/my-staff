# Server — rendering on a server, arriving in a browser

Short, and every item is a silent failure.

- [ ] **P0** No access to `window`, `document` or `localStorage` **during render**. Only in an
      effect or a handler.
- [ ] **P0** Rendering is deterministic across server and client: no `Date.now()`, no
      `Math.random()` in render. IDs come from `useId`.
- [ ] **P1** No hydration warning in the console. A hydration warning is the application telling
      you it has rendered the page twice and disagreed with itself.

## Anti-patterns

- A theme read from `localStorage` during render, which flashes the wrong theme and then corrects
  itself.
- An ID generated with a counter in module scope, which collides the moment two instances render.
