# Honesty — does doing this fix the problem?

- [ ] **P0** What the brief produces is checked against what the requester said was wrong. If
      completing the whole brief would not fix it, that is said **before** the handover.
- [ ] **P1** Where the request named a surface that does not exist in this codebase, the brief
      says so rather than quietly narrowing the request to what is reachable.
- [ ] **P1** Work the brief depends on but does not contain is named, so nobody discovers the
      dependency halfway.
- [ ] **P2** Where the request is a step and the person described a destination, both are written
      down — the step being briefed, and the destination it serves.

## Anti-patterns

- A brief that is perfectly executable and solves a different problem. It passes every review.
- Silently reducing a request to the part that is easy, and reporting the reduced version as done.
- Treating "they asked for X" as settled when the sentence before it said why they wanted it, and
  the two do not match.
