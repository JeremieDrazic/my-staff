# States — loading, empty, refused, loaded

Only one of the four is interesting to build. The other three are what separates software that
works from software somebody trusts.

- [ ] **P0** Every data-driven component handles **loading, empty, refused and loaded**
      explicitly — and "partial" where that exists.
- [ ] **P0** The loading state stands **in place of** the content it replaces, not underneath it.
      A spinner rendered below the data it is waiting for is a loading state that was added and
      never wired up.
- [ ] **P0** `ErrorBoundary` and `Suspense` sit at a level where an error in one widget does not
      take the page with it. Which level is a judgement; having decided it is not.
- [ ] **P1** No layout shift between loading and loaded: the skeleton has the final dimensions.
- [ ] **P1** `disabled`, `readonly` and `pending` exist where they should, and a pending action
      cannot be submitted twice.
- [ ] **P1** What a refusal says comes from the **error code**, never from the HTTP status. A 404
      can be a missing record, a wrong route, or a proxy that lost the server.

## Anti-patterns

- A blank panel for the empty state, with no sentence saying why it is empty or what to do.
- A refusal that names which half was wrong — "unknown address" tells somebody guessing that they
  found the address.
- An action whose only feedback is that nothing changed, which people then do twice.
