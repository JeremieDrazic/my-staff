# Done — what was run, and what only looks run

- [ ] **P0** Every gate in the definition of done was executed, and its real output is quoted.
      Pasted output, not a summary of it.
- [ ] **P0** A gate that was not run says `not run`, with the reason. Never `should pass`, never
      silence. "I read it" and "I ran it" are different claims.
- [ ] **P0** A failing gate is reported as failing. A builder that hides red has made every other
      line in the report unverifiable.
- [ ] **P0** A test that pins a decision the brief did not settle is declared under `Assumed`,
      with the question it rests on, and is not counted as proof. It shows the code matches the
      reading; it says nothing about the reading.
- [ ] **P1** No rule was switched off to make the work pass — lint, types, architecture,
      accessibility. Where a rule was believed wrong, the work stopped and said so.
- [ ] **P1** In `change` mode, a test pinned the existing behaviour **before** the change, and is
      green after. Its name says what behaviour it pins.
- [ ] **P1** In `remove` mode, the report carries the proof that nothing depends on what was
      removed: references, public exports, dynamic uses, configuration.
- [ ] **P2** Counts are exact — files, lines, tests passed out of total.

## Anti-patterns

- `DoD ✓` with nothing quoted.
- A new test written to match the code instead of the requirement, then cited as proof.
- A skipped or `.only` test left behind, so the suite is green and smaller than it looks.
