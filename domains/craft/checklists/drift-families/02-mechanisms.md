# Three mechanisms that catch whole families

Listing cases does not scale: there are always more cases than rules. Three things catch families
rather than instances.

- [ ] **Reference examples** — one exemplary file per kind of thing, that agents imitate. It is
      the only answer to *inconsistency* and most of *reinvention*, and it was measured to be the
      single highest-leverage artefact in a codebase: given one exemplary component, an agent
      reproduced its composition shape, its vocabulary verbatim, its file layout and even its
      diagram's geometry, unprompted. See [03-reference-examples.md](03-reference-examples.md).
- [ ] **Generic tools** — type-aware lint, an unused-export and unused-dependency detector, a
      duplication detector, size ratchets. Each catches a whole family without anybody enumerating
      its cases, and each is installed once.
- [ ] **The learning loop** — every drift a person catches becomes a rule in the same change.
      Without it, the same family is caught by hand forever. See [04-loop.md](04-loop.md).

## Choosing between them

A rule written for one case is the most expensive kind: it costs a review to notice, a change to
write, and it catches exactly one shape. Before writing one, ask whether a generic tool already
covers the family, and whether an exemplar would have prevented it being written that way at all.

- [ ] **A generic tool is preferred to a bespoke rule** wherever one exists.
- [ ] **A ratchet is preferred to a threshold**: a count that may go down and never up, with the
      number held by the script. A number written in prose rots — measured seven times in one
      codebase.
- [ ] **Each tool is proved by watching it refuse.** A check that has never failed is
      indistinguishable from a check that does nothing.

## Anti-patterns

- A bespoke rule for a case a generic tool already covers, which then has to be maintained.
- A threshold written in a document rather than in the script that enforces it.
- A tool installed and never watched refusing anything, which is a tool nobody can trust.
