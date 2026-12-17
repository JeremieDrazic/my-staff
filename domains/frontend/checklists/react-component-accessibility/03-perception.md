# Perception — contrast, zoom, reflow, forced colours, motion

Nothing in this file can be judged by reading the source. Each item needs the component open, at
a size, in a mode.

- [ ] **P0** Information is **never carried by colour alone**. An error is colour **and** an icon
      **and** text.
- [ ] **P1** Contrast is at least 4.5:1 for text and 3:1 for interface and large text — **in dark
      mode too, and in the hover, disabled and focus states**. Those four are where a design
      system quietly fails, because the palette was only ever checked at rest.
- [ ] **P1** **Zoom to 200 % and reflow at 320 px CSS** lose no content and introduce no
      horizontal scroll. Text sizes in `rem`, never `px`.
- [ ] **P1** Under `forced-colors: active`, borders and focus stay visible. A component drawn
      entirely with background colours disappears in Windows high contrast.
- [ ] **P1** Animation respects `prefers-reduced-motion` — ideally at the token layer, so a
      component obeys without knowing the preference exists.

## How to actually check these

Open it. A screenshot at 390, 768 and 1280 px, one at 200 % zoom, one in dark mode, one with
forced colours on. A contrast figure comes from a tool, not from an opinion about a hex value.
A component judged from its source is a component nobody has seen.

## Anti-patterns

- A contrast ratio asserted rather than measured.
- `outline: none` with no `:focus-visible` replacement.
- A disabled state at 40 % opacity, which fails contrast and was never checked.
- An animation that honours the preference in one component and not in its neighbour, because
  each one asked the media query itself.
