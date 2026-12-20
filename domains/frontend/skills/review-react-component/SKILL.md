---
name: review-react-component
description: Review a React component against the house checklists — its props API and layers, accessibility past the obvious, behaviour under real data, presentation at every width, and the stories that prove it works. Use when a branch adds or changes a component, or when auditing one that already exists. Not for a whole-branch pass over many files, which is craft:review-pass; not for building or changing the component, which is frontend:build-react-component.
metadata:
  checklists:
    - react-component-api
    - react-component-accessibility
    - react-component-resilience
    - react-component-presentation
    - react-component-evidence
---

A component review has one failure mode that matters, and it is not missing a defect. Measured
twice in this repository: a capable agent finds the React defects unaided — all fourteen planted
ones, in one run — and then reports them on a scale it invented, with no verdict, having checked
nothing it could not read.

So this skill is about two things only: **which criteria apply**, and **the half that cannot be
answered by reading the source.**

## Load the contract first

Load `craft:reviewer-contract` before anything else. It carries the four severity levels, the
verdict on the first line, and the shape of the report. Two separate baselines invented
"Blocker / Should fix / Nit" instead and gave no verdict, which is the one thing that makes a
review impossible to act on mechanically.

## 1. Name the layer

Before any criterion, say which layer the component is in: `primitives`, `ui`, `patterns` or
`features/<domain>`. Not from where the file sits — from what it knows. **If it knows the word
"Invoice" or "User", it is a business component**, whatever folder it is in.

The layer decides which criteria apply at all. "Takes its labels as props" is a defect in `ui/`
and meaningless in `features/`.

## 2. Choose the checklists

Load only what the component is:

| If it | Load |
| :- | :- |
| has a props API at all | [react-component-api](references/react-component-api.md) |
| can be operated by a person | [react-component-accessibility](references/react-component-accessibility.md) |
| takes data, or has more than one state | [react-component-resilience](references/react-component-resilience.md) |
| draws anything | [react-component-presentation](references/react-component-presentation.md) |
| belongs to `ui/` or `patterns/` — **the layer you named, not the folder it sits in** | [react-component-evidence](references/react-component-evidence.md) |

Select on the layer from step 1, never on the path. A component filed in `ui/` that fetches its
own subject is a business component that cannot have a story without a network mock, so the
evidence criteria are a consequence of the layer finding rather than findings of their own.

A button in `ui/` loads four of the five. A business component that renders a list loads all
five. Loading one you do not need costs a review's attention, which is the budget this skill is
spending.

## 3. Read the component whole, then the diff

Read the whole file, and as much around it as judging it needs — the callers, the layer's
neighbours, the repository's conventions file. Then report only on the change.

**When there is no diff** — a new file, a single commit, a tree somebody hands you — the component
is the change, and anything the repository marks as pre-existing stays out of scope. Say which of
the two you reviewed; the author reads "I reviewed your file" and "I reviewed your change"
differently.

**Read the conventions file if there is one.** On the measured run, four of the fourteen defects
were found *only* because the target repository stated the rule in its own `CONVENTIONS.md`. A
convention that is written down in the repository does more work than this checklist does.

## 4. Open it

Three checklists contain criteria **no reading can answer**: contrast in each state, zoom to
200 %, reflow at 320 px, forced colours, right-to-left, behaviour under real content, and
anything a screen reader says.

Open the component — the gallery is usually `pnpm storybook` — and look:

- screenshots at **390, 768 and 1280 px**;
- one at **200 % zoom**, one in **dark mode**, one with **`dir="rtl"`**;
- the **real dataset** if there is one, not three invented rows;
- a contrast figure from a tool, never from an opinion about a hex value. A ratio **computed**
  from the hex is acceptable in between, on one condition: name the background you assumed, because
  the figure is only true against it — and list it under `Not verified` too, since the rendered
  surface was never read.

**If you cannot open it, those criteria are `Not verified`, named one by one.** They are not
passed, and they are not quietly dropped. A component judged from its source is a component
nobody has seen — a sign-in page hid its whole background below 64 rem for weeks, and no
reviewer, test or person said so.

## 5. Route what a machine should have caught

A defect a linter, a formatter or the type checker can decide is a **missing rule**, not a
finding: it goes to `craft:rule-to-lint` and, in a repository with no linter configuration at
all, to `frontend:adopt-component-rules`. Report each absent rule once, with the places it
would have fired, rather than one finding per place. Seven absent rules with their locations is
actionable; "there is no linter" is not.

Behaviour that is wrong is still a finding even when a linter would also catch it — a missing
effect dependency stops a feature working. The question is whether behaviour is wrong, never
whether a tool could have said so first.

## 6. Report

Per `craft:reviewer-contract`: verdict on the first line, every finding located, the four levels,
questions and unverified claims as named sections. Add one line the generic report does not
carry — **the layer** — because every architectural finding depends on it.

## What makes a component review fail

- **A scale the reviewer invented.** Measured twice, six weeks apart, on two different tasks.
- **Claiming contrast, zoom or reflow from reading the source.**
- **Reporting the same lint-able defect five times** instead of reporting the absent rule once.
- **Reviewing the file instead of the change**, which the author reads as unfair and is right to.
- **Loading all five checklists for a button**, then spending the review's attention on criteria
  that could not apply.
