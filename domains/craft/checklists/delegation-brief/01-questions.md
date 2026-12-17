# Questions — what only the requester can decide

- [ ] **P0** Every question whose two answers produce a **different result** has been identified.
      The test is the output, not the author's confidence.
- [ ] **P0** The brief being handed over has **none of them open**. A document with an unanswered
      question in it is a question list, not a brief, and the implementer will answer it silently.
- [ ] **P0** No "recommended default" sits beside an unanswered question in a brief marked ready.
      Defaults belong in the question list; the ready brief states the answer flatly, with no
      trace of the question.
- [ ] **P1** The document says which state it is in — `questions` or `ready` — and a `questions`
      document says who has to answer.
- [ ] **P1** Each question states the real consequence of each answer, computed on a concrete
      case, so someone who does not know the domain can still answer it.
- [ ] **P1** Where a recommendation rests on an inference, the inference is named as one. A
      default derived from a locale, a filename or a neighbouring file is a guess about the
      business.
- [ ] **P2** Questions that do **not** change the output were decided by the writer and declared,
      not escalated. A question list that includes naming trains the requester to skim it.

## Anti-patterns

- "Let me know if any of this is wrong" at the end of a finished brief.
- A question phrased in the requester's own expert vocabulary, which only they could answer, when
  it could have been phrased as two figures.
- Ten questions, of which two matter. The eight bury the two.
