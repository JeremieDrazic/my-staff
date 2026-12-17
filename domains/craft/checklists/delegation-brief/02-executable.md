# Executable — can it be followed alone?

- [ ] **P0** The mode is declared: `create`, `change` or `remove`. It tells the implementer which
      burden of proof is theirs — see `craft:builder-contract`.
- [ ] **P0** One fully worked example: real inputs, and every real figure of the output. It is the
      only part of a brief that cannot be misread.
- [ ] **P0** `Done when` states the gates to run and what must still be true afterwards — which
      existing tests stay untouched and green, which new cases must exist, which invariants hold.
- [ ] **P1** `Not part of this job` names the adjacent work that is visible from here. Without it
      the implementer either does it or wonders whether it was forgotten.
- [ ] **P1** The worked example says that a later change of answer means **recomputing it from the
      rule**, never bending the code to hit the figures.
- [ ] **P1** Conventions the implementer must follow are pointed at, not restated. The repository
      is the source of truth; a brief that copies it becomes wrong when it changes.
- [ ] **P2** Anything in the brief that could be a check — a command, a gate, an invariant — is
      written as one.

## Anti-patterns

- A brief that explains how to do the work rather than what the work must be. It takes longer to
  read than the code takes to write, and it ages faster.
- `Done when: it works.`
- An example with placeholder values, which settles nothing.
