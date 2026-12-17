# Announced — what a screen reader says

The failure here is silence, and silence passes every automated check.

- [ ] **P0** Every form control has an accessible name — `<label>`, `aria-label` or
      `aria-labelledby` — and its error is tied to it with `aria-describedby` plus `aria-invalid`.
- [ ] **P0** An icon-only button has a name. A decorative icon is `aria-hidden`.
- [ ] **P1** **A region that changes under the reader is announced**: `aria-live`,
      `role="status"` or `role="alert"` for toasts, async errors, and search results. A count that
      goes from 98 to 7 as somebody types, with nothing announced, is a search that appears to do
      nothing.
- [ ] **P1** ARIA only where native HTML will not do — and then complete, per the APG: role,
      states and properties together. **No ARIA is better than bad ARIA.**
- [ ] **P1** A generic component does not fix its heading level. It takes one (`as="h2"`), so the
      page keeps a hierarchy.
- [ ] **P1** Form fields carry a sensible `autocomplete`, and a `type` and `inputmode` that bring
      up the right keyboard.

## Anti-patterns

- `role="button"` on a `<span>`, with the keyboard half never written.
- An error shown in red under a field and tied to nothing.
- A live region added around content that never changes, which trains readers to ignore it.
