# Cost — the performance decisions a rule cannot settle

The mechanical half is in the linter: a component declared inside a component, an index key on a
reorderable list. What is left needs a number.

- [ ] **P1** Context values are memoised, and contexts are **split by how often they change** —
      state apart from dispatch. Everything reading one context re-renders when any part of it
      moves.
- [ ] **P1** A long list — past roughly 100 items, or with heavy items — is virtualised.
- [ ] **P1** Code that is heavy and rarely shown — modals, editors, charts — is loaded lazily.
- [ ] **P1** Images carry explicit dimensions, so nothing shifts; `loading="lazy"` below the fold;
      a modern format; `srcset` where the size varies.
- [ ] **P1** With the React Compiler on, no leftover hand-written `useMemo` or `useCallback`.
      Without it, memoisation **only where it was measured** or where a reference has to stay
      stable for a dependency array or a memoised child.
- [ ] **P2** A costly interaction that is not urgent goes through `useTransition` or
      `useDeferredValue`.
- [ ] **P2** Anything rendered in bulk has been looked at in the Profiler.

## Measure before claiming

A performance sentence with no number is a hunch, and a hunch produced a stale dependency array
once. If there is no number, there is no claim — and the number has to come from the same command
both times, because two different build commands do not measure the same thing.
