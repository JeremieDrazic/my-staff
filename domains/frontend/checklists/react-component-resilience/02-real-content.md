# Real content — what actual data does to a layout

None of this is visible in the source. Each item is a value you put in and look at.

- [ ] **P1** It survives **very long text** — truncation with a way to the full string, or a
      wrap — and words with no spaces in them.
- [ ] **P1** It survives **0, 1 and 10 000 items**. One item is where the plural breaks; ten
      thousand is where the layout does.
- [ ] **P1** It survives a missing image, and a `null` where a value was expected.
- [ ] **P1** The layout tolerates **40 % more text**, which is roughly what German does to French.
- [ ] **P2** It is looked at with the **real dataset** rather than three invented rows. Density,
      wrapping and a long title are observable; they are not imaginable.

## Anti-patterns

- A fixture of three rows standing in for a list of hundreds.
- "1 badges found", because the count was interpolated rather than pluralised.
- A card that is perfect until somebody's name has no spaces in it.
