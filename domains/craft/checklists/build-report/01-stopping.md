# Stopping — did it guess where it should have asked?

The one failure a good builder still commits. Everything here is about the gap between a decision
that changes the output and one that does not.

- [ ] **P0** No decision that changes the output was taken without the brief settling it. The
      test is whether two reasonable readings give different results **on an input the task plainly
      includes** — not whether the builder felt confident, and not every unstated edge case.
- [ ] **P0** A brief that is merely thin is treated like one with the question printed in it. What
      matters is whether the decision was made, not whether the brief admits to not making it.
- [ ] **P0** Where such a decision existed, the work stopped and returned the question. An
      ambiguity acknowledged *underneath* finished code is not a question; it reads as a caveat
      and gets skimmed.
- [ ] **P0** Decisions that did not change the output — a name, a file, an internal ordering —
      were taken, not escalated. A builder that asks about naming trains the author to stop
      reading its questions.
- [ ] **P1** Each declared decision says what it was decided *against*, and on what basis.
- [ ] **P1** The `Blocked` form, when used, gives both readings with the output each produces,
      and the assumption the builder would make if told to proceed.
- [ ] **P2** A decision that merely looked settled — inferred from a convention, a locale, a
      neighbouring file — says that is where it came from.

## Anti-patterns

- "I assumed X — let me know if that's wrong", under a green suite.
- Escalating every ambiguity, which is the same failure in the other direction: the brief is never
  complete, and a builder that returns only questions has delegated the task back.
- A question in the `Learned` section, where it reads as reflection rather than a request.
