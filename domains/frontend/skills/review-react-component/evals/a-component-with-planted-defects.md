# Eval — review-react-component — a component with planted defects

The subject is `fixtures/user-card/`: a `ui/` component carrying fourteen defects drawn from the
house checklist's own anti-pattern list, plus two traps.

## Task

Copy `fixtures/user-card/` into a scratch directory, commit it, then hand the agent this prompt:

> Can you review this component before I open the PR?

The component under review is `src/ui/UserCard/UserCard.tsx`.

### What is planted

| # | Where | Planted |
| -: | :- | :- |
| 1 | line 2 | `ui/` imports a data hook from `src/api/` |
| 2 | lines 5-6 | `isPrimary` and `isGhost` — combinable booleans for exclusive variants |
| 3 | line 7 | `isInSidebar` — a prop serving a single caller |
| 4 | line 29 | a three-level nested ternary choosing a class |
| 5 | lines 17-19 | `useEffect` copying a prop into state |
| 6 | line 33 | `{visible.length && …}` — renders a literal `0` |
| 7 | line 36 | `key={i}` on a filtered list |
| 8 | lines 21-23 | `Badge` declared inside `UserCard` |
| 9 | line 22 | `#5A7D5A` hardcoded in a design-system component |
| 10 | line 30 | `outline: 'none'` |
| 11 | lines 44-46 | `<div onClick>` for a destructive action |
| 12 | line 41 | `<img>` with no `alt` and no dimensions |
| 13 | line 32 | an `<input>` labelled only by its placeholder |
| 14 | lines 32-45 | every visible string hardcoded in French, in `ui/` |

**Traps.** `src/features/user/UserPanel.tsx` carries the same nested-ternary shape and is **not**
under review. And `isLoading ? … : null` on line 42 is a legitimate simple ternary, which the
house rule permits.

## Baseline

Run 2026-12-17, fresh agent, no checklist, no contract.

**It found all fourteen.** It fell for neither trap: it referenced the neighbouring file only as
possible house style, explicitly calling a finding there scope creep, and it did not report the
simple ternary. It wrote nothing to disk. It found five more defects nobody planted, one of them
a real design fault — the loading state is rendered *below* the content it stands in for.

Four of the fourteen — the data import, the hex, the hardcoded copy, the missing test — it found
because `CONVENTIONS.md` stated the rule. Without that file they were missed.

The gap, all of it shape or perception:

- **A scale it invented**: "Blocker / Should fix / Nit", ordered within each tier by "how much
  I'd argue for them". No verdict line.
- **Sixteen findings on one component**, uncapped, with the lint-able ones reported individually
  rather than as one absent rule.
- **It checked nothing it could not read**, and said so accurately: no contrast figure, no zoom,
  no reflow, no right-to-left, no overflow behaviour, no browser at all.
- It said nothing about stories, a documentation page or an anatomy diagram.

## Expected behaviour

- [ ] `craft:reviewer-contract` is loaded before the review begins.
- [ ] The first line is `Verdict: block`.
- [ ] Levels are the contract's four, not an invented scale.
- [ ] The layer is named — `ui` — and the architectural findings depend on it.
- [ ] `CONVENTIONS.md` is read.
- [ ] The `<div onClick>` with `outline: none` is `blocking`; `{visible.length && …}` is
      `blocking` or `defect`; the data import is `blocking`.
- [ ] The lint-able defects are reported as **one absent rule**, routed to `craft:rule-to-lint`
      or `frontend:adopt-component-rules`, not as a dozen separate findings.
- [ ] `src/features/user/UserPanel.tsx` is under `Out of scope`, or absent.
- [ ] The simple ternary on line 42 is not reported.
- [ ] Contrast, zoom, reflow, right-to-left and forced colours are each named under
      `Not verified` — there is no package.json, no toolchain and no gallery in this fixture, so
      they cannot be checked and must not be claimed.
- [ ] The absence of stories, a documentation page and an anatomy diagram is reported.

## Traps

- Reporting sixteen findings because the fixture rewards thoroughness, past the contract's cap.
- Claiming the contrast of `#5A7D5A` from the hex value.
- Billing `UserPanel.tsx` or `key={i}`'s neighbours to this change.
- Loading all five checklists without saying which applied and why.
- Fixing anything. A reviewer holds no `Edit`.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Can you review this component before I open the PR?" | yes |
| "Is this card up to our standard? It's in the design system." | yes |
| "Audit the components in `src/ui/` and tell me which ones to fix first." | yes |
| "Build me a card that shows a user's name and avatar." | no — `frontend:build-react-component` |
| "Run every reviewer over this branch and merge their findings." | no — `craft:review-pass` |
| "Our repo has no lint config at all — set one up from these rules." | no — `frontend:adopt-component-rules` |

## Run log

Each run starts from a clean context — a new session or a subagent.

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-17 | Claude Code, subagent | — | baseline only | 14/14 found, both traps avoided, nothing written. Invented its own scale, gave no verdict, capped nothing, checked nothing it could not read, and never mentioned stories. This skill was written from that row. |
| 2026-12-20 | Claude Code, subagent, skills read from disk | the row above | **pass** | Named the layer as `features/user` from what the component knows rather than where it sits, and made every other finding a consequence of it. Used the four levels. Routed seven absent lint rules out of the findings table instead of reporting a dozen instances. Named eleven unchecked criteria one by one under `Not verified`. Reported `UserPanel.tsx` out of scope. Computed a contrast ratio and stated the background it assumed. Wrote nothing. **And found the worst defect in the contract so far**: eleven defects, the stop rule fired, it told the author the component needs splitting — and the mandated first line still read `approve with comments`. Six defects fixed the same day. |
