# Words — language, plurals, numbers and dates

- [ ] **P0** No visible string hardcoded. Everything goes through the i18n layer, and a **generic
      component takes its labels as props** — with defaults from a provider if it needs them.
- [ ] **P1** Plurals and interpolation go through the i18n tool's own mechanism (ICU), never
      through concatenation. "1 badges found" is what concatenation produces.
- [ ] **P1** Dates, numbers and currencies go through `Intl` or the project's helpers. A date
      formatted by hand is a date that is wrong in one locale.
- [ ] **P2** The layout tolerates **40 % more text**, which is roughly what German does to French.

## Anti-patterns

- A string in the design system layer, in any language.
- `${count} items` where one item exists.
- A currency built by appending a symbol.
