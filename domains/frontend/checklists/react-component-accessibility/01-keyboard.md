# Keyboard — operating it without a mouse

- [ ] **P0** Fully operable from the keyboard: a logical tab order, and `Enter` / `Space` /
      `Escape` / arrow keys **following the matching WAI-ARIA APG pattern** — roving tabindex for
      tabs, menus and listboxes. The pattern is not improvised; it is looked up.
- [ ] **P0** Focus is visible, and never hidden behind a sticky header or an overlay. `:focus-visible`
      rather than nothing.
- [ ] **P0** A dialog or popover **traps focus, returns it to the trigger on close**, closes on
      `Escape`, and leaves the background `inert`.
- [ ] **P1** Complex patterns — dialog, menu, combobox, tabs, popover — start from the Base UI
      primitive, which already carries roles, keyboard and focus. A `render` that changes the
      element's semantics breaks all three at once.
- [ ] **P1** Touch targets are at least 24×24 px, and 44×44 where a finger is the pointer.
- [ ] **P2** Interactive patterns are tried with a real screen reader — VoiceOver or NVDA — and
      the keyboard and reader notes are written on the component's documentation page.

## Anti-patterns

- A keyboard interaction invented rather than taken from the APG.
- Focus moved on open and not given back on close.
- A roving tabindex replaced by making every item tabbable.
