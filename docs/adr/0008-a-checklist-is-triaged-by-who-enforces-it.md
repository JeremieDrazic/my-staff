# 0008 — A checklist is triaged by who enforces it

**Date** 2026-12-17 · **Status** accepted

## Context

A 348-line React component checklist arrived from its author: 144 criteria across twenty
sections, built over years of reviewing components, with its own P0/P1/P2 scale, an audit
procedure, a report format and a list of anti-patterns.

The obvious move was to translate it and split it to fit the token budget. Law 2 says otherwise:
a skill whose quality is only asserted in prose has no quality, and the same applies to a
criterion. So it was measured first.

A React component was built carrying fourteen defects drawn from the checklist's own anti-pattern
list — a `ui/` component importing a data hook, combinable boolean variants, a three-level nested
ternary, `useEffect` copying a prop into state, `{count && …}` with a number, an index key on a
filtered list, a component declared inside a component, a hardcoded hex, `outline: none`, a
`<div onClick>` for a destructive action, an image with no alternative text, an input labelled
only by its placeholder, hardcoded copy — plus two traps: the same ternary defect in a file
outside the component under review, and a legitimate simple ternary.

**An agent with no checklist found all fourteen, and fell for neither trap.** It also found five
real defects nobody had planted. Four of the fourteen it found because the target repository's
own `CONVENTIONS.md` stated the rule; without that file it would have missed them.

It then listed what it had not checked: contrast ratios, zoom to 200 %, reflow at 320 px, forced
colours, keyboard order, anything a screen reader would say, right-to-left, real-content
behaviour, and every piece of Base UI composition convention this house uses.

## Decision

**A checklist criterion goes to one of three places, decided by who enforces it.** This is the
author's own §19 — *a rule outside the linter does not exist* — turned on the document itself.

| Destination | What goes there | Why |
| :- | :- | :- |
| **the linter** | anything a machine can decide: forbidden imports per layer, nested ternaries, exhaustive dependency arrays, index keys, a component inside a component, a hardcoded colour, `any` / `as` / `@ts-ignore` | an agent under task pressure drops first the rules written only in a document |
| **the checklist** | what no machine can see and no agent already does: contrast in every state, zoom and reflow, APG keyboard patterns, forced colours, right-to-left, Base UI's `render` and `mergeProps`, the anatomy diagram, the third-occurrence rule, real-content resilience | this is the part that earns its load every time it is read |
| **nowhere** | the famous React anti-patterns a capable agent applies unaided | a criterion that changes no behaviour costs attention and lowers the price of the ones that matter |

The five checklists that came out of it: `react-component-api`, `react-component-accessibility`,
`react-component-resilience`, `react-component-presentation`, `react-component-evidence`. Each
sits well inside the budget and matches a pass somebody actually runs.

## What was deliberately not carried, and why

Seventeen criteria were absorbed by work already in this repository, not dropped:

- **§0, the agent's rules of conduct** — read the conventions first, search before creating, lock
  behaviour with a test before refactoring, strict scope, atomic diffs, justify a skipped item.
  All six are `craft:builder-contract`.
- **§18, the definition of done** — "run it, do not assume it" is `craft:builder-contract`'s *Done
  is run, not claimed*.
- **The audit procedure and the report format** — `craft:reviewer-contract` and its
  `review-report` checklist.

Roughly twenty-seven more are not carried anywhere, because the measurement showed an unaided
agent already applies them. They are listed in `domains/frontend/field-notes.md` with the run
that found them, so the decision can be revisited: **if a later run misses one, it earns a
criterion.** Not carrying something is a measurement, not a judgement about its importance.

## Consequences

- A checklist in this repository is shorter than the expertise behind it, on purpose.
- Writing a new one starts with a baseline run, not with a draft.
- The mechanical third is owed a linter configuration. Until `frontend:adopt-component-rules`
  exists, those criteria are enforced by nothing, which is worse than being in a document — so the
  domain stays `draft` and its README says so.
- The author's original document is kept whole, outside the repository, at
  `~/.config/staff/sources/`. It is the source; the checklists are the derivative.

## Alternatives rejected

**Translate all 144 criteria as they are.** Faithful, and it dilutes the fifty-five that matter
with ninety that an agent either already applies or that a linter should refuse. A checklist is
read under time pressure; its length is a cost paid on every review.

**Keep only the fifty-five.** Lightest, and it loses the author's work on the other ninety with
no record of why. The triage keeps the reasoning, which is what makes it reversible.
