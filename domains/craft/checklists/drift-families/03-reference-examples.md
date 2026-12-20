# Reference examples — one exemplary file per kind of thing

The cheapest mechanism in this checklist, and the only one that prevents a drift rather than
detecting it. An agent reads its neighbours before writing, so the neighbour it reads decides what
it writes.

- [ ] **One file per kind of thing**, named as the exemplar: a component, a service, a route, a
      test, a migration, a story. Not a folder of good examples — **one**, chosen.
- [ ] **A list that says where they are**, in one place an agent will find: the conventions file,
      or a document the conventions file points at. An exemplar nobody can locate is a file.
- [ ] **The exemplar is kept exemplary.** When the pattern changes, it changes first, and the
      change says so. An exemplar that has drifted teaches the drift to everything after it.
- [ ] **It is small enough to read whole.** An exemplar of four hundred lines is a file somebody
      skims, and skimming reproduces the shape without the reasons.
- [ ] **It carries the awkward parts on purpose** — the error path, the empty state, the comment
      explaining the one non-obvious line. A happy-path exemplar teaches the happy path only.
- [ ] **Where there is no exemplar, the first thing written becomes it**, and whoever writes it is
      told so. That changes how carefully it is written, which is most of the benefit.

## Why this earns its place

Measured 2026-12-17. One exemplary component was placed beside a task. An agent with no checklist
reproduced from it: the composition shape, the prop vocabulary **and its doc comment verbatim**,
the default-parameter style, the two-line barrel file, the stories layout with one export per
state, the documentation headings, and the anatomy diagram's viewBox and palette. None of it was
asked for.

No checklist in this repository achieves that. A criterion has to be read, understood and applied;
an exemplar is copied.

## Anti-patterns

- Several good examples and no stated exemplar, so each agent picks a different one and
  *inconsistency* arrives through the front door.
- An exemplar that is the oldest file rather than the best one.
- A conventions document describing a pattern in prose when a file could show it.
