---
name: build-react-component
description: Build or reshape a React component in a design system — find the exemplar to imitate, hold the system's vocabulary, and produce the stories, documentation and anatomy that make it finished. Use when a component is being added, changed or removed. Not for judging one, which is frontend:review-react-component; not for installing the rules that enforce any of this, which is frontend:adopt-component-rules.
metadata:
  checklists:
    - react-component-api
    - react-component-accessibility
    - react-component-resilience
    - react-component-presentation
    - react-component-evidence
---

Measured in this repository on 2026-12-17: given one exemplary component to look at, an agent
reproduced its composition shape, its prop vocabulary verbatim, its stories layout, its
documentation headings and even the geometry of its anatomy diagram — unprompted, having read it
before writing a line.

**The exemplar does more work than this skill does.** So the first step is to find it, and most
of what follows is about the case where there is none.

## Load the contract first

Load `craft:builder-contract`. Its stopping rule is the clause that matters here, and two separate
baselines have now broken it the same way: a task said "info", the design system had no `info`
tone, and the agent shipped `neutral` with a line underneath asking whether `info` should compile.
That is a note where a question belonged. The component did not do what was asked, and the report
read as finished.

## 1. Find the exemplar

Before anything: the best existing component of the same kind. Read it whole — its implementation,
its stories, its documentation page, its folder.

Then imitate it: the composition shape, the prop names, the default style, the file layout, the
story names. **Consistency with the repository beats your preferences**, and a component that
looks like its neighbours is one a reader does not have to learn.

**If there is no exemplar**, say so in the report, and understand that what you write becomes it.
The next component will copy whatever you do here, including the parts you were unsure about — so
the folder you leave is a decision about every component after it.

## 2. The vocabulary belongs to the system, not to the task

A design system has one set of prop names and one set of values: `size: 'sm' | 'md' | 'lg'`,
`variant`, `tone`. Somebody who has learned one component guesses the next.

So when the brief asks for a value the system does not have — an `info` tone where the tokens
define `neutral | warning | danger` — that is **not** a naming decision you take and declare. It
changes what the user sees and whether the caller's code compiles, so it is a question, and the
work stops. Both answers are legitimate and neither is yours:

- widen the system — a token triple, plus every component carrying that union;
- or map it onto what exists, and say so in the documentation.

## 3. What finished means here

The repository's own conventions win wherever they say more than this. Where they are silent:

- the component, its named export and its one-line `index.ts`;
- **stories, one per significant state** — each variant, disabled, loading, error, empty, long
  content, right-to-left, dark mode. The dull three are the ones that earn their keep;
- the **documentation page**: what it is for, **when not to use it and what instead**;
- the **anatomy diagram** — a static SVG in the component's folder, drawn in the system's own
  tokens, parts numbered, **each number matching exactly a slot, sub-component or prop name in the
  code**. Never a screenshot of the component, which rots invisibly;
- a test beside the file for the things a browser answers no better than jsdom does: a condition,
  a derived value, which callback was called, a refusal. Focus, hover, a portal, a media query and
  an animation go in a story's `play` instead, because only a real browser answers those honestly.

Run [react-component-evidence](references/react-component-evidence.md) over what you produced, and
[react-component-api](references/react-component-api.md) over the contract you are offering. If the
component takes data or has more than one state, [react-component-resilience](references/react-component-resilience.md)
decides what counts as the four states and what real content does to the layout — both of which are
built, not reviewed in afterwards.

## 4. The accessibility work that is yours, not a reviewer's

A reviewer finds these. A builder prevents them, and three of them are decisions taken while
writing, not after:

- **Where focus goes when something unmounts.** A dismissed element takes the focused control with
  it and drops focus to `<body>`. Choosing the next focus target is part of building the dismissal,
  not a hazard to document.
- **An accessible name comes from a prop**, in a generic component — `dismissLabel`, not a `×`
  character and not a hardcoded word.
- **`role="status"` or `role="alert"` is a decision about interruption**, not a severity label.
  `alert` is assertive and will interrupt a screen reader on page load.

Then [react-component-accessibility](references/react-component-accessibility.md) for the rest,
and open the thing: contrast per state, 200 % zoom, reflow at 320 px, forced colours,
right-to-left. Those cannot be answered from the source — see
[react-component-presentation](references/react-component-presentation.md).

## 5. Report

Per `craft:builder-contract`: what was done, the real output of each gate, what was decided, what
was assumed, what was left, what you saw elsewhere, and `Learned`.

Add one line it does not carry: **the exemplar you imitated**, or the fact that there was none.
A reviewer reading the report can then tell an inconsistency from a deliberate departure.

**That line survives into a `Blocked` return too**, even though nothing was imitated yet: whoever
answers the question usually needs to know which file fixes the vocabulary the question is about.
Nothing else from the report does — a blocked return carries no gates, no checklists and no
`Learned`, because none of them has anything to describe.

## What makes a component build fail

- **Inventing a vocabulary the system already has**, or accepting the brief's word for it.
- **Deciding where the brief asked for something the system cannot express**, and documenting the
  decision under finished work.
- **Shipping the happy path with no stories for empty, refused or long content.** Those three are
  how a screen embarrasses itself in front of real users.
- **An anatomy diagram whose numbers match nothing in the code**, which teaches the wrong names.
- **Dropping focus on dismiss** and calling it a known limitation.
