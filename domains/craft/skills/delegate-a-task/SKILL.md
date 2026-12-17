---
name: delegate-a-task
description: Turn a request into work an agent can finish alone, without coming back with questions. Use when handing a feature, a fix or a removal to an agent or a teammate who will not be able to ask mid-course, and when a brief came back with questions instead of work. Not for carrying out the work, which is craft:builder-contract; not for judging it afterwards, which is craft:reviewer-contract.
metadata:
  checklists:
    - delegation-brief
---

A brief is finished when someone can execute it alone and produce the thing you wanted. The test
is not whether it reads well. It is whether an implementer could follow it without guessing.

Writing the instructions is the part that goes right. Given a request and a codebase, a capable
agent will already name the function, fix the return shape, settle rounding, pick the error
codes, list the test cases and write a section on what is out of scope. This skill is not about
any of that.

It is about the handoff, which is where delegation actually fails.

## Separate the questions from the brief

Go through the request and list every question whose **two answers produce a different result**.
Not every open question — only the ones that change the output. A name, a file location, an
internal ordering: decide those yourself and say so. Whether tax applies before or after a
discount: that one changes the bill.

Then, the rule the rest of this depends on:

**A document with an unanswered question in it is not a brief. It is a question list.** Send the
question list, wait, and write the brief from the answers. Two states, never one document in
both:

| State | What it is | Who holds it |
| :- | :- | :- |
| `questions` | the decisions only the requester can make | the requester |
| `ready` | every one of them answered, in the text | the implementer |

**A recommended default is not an answer.** Writing "NEEDS YOUR ANSWER — recommended default:
after the discount" hands the implementer a reading and a warning at the same time, and the
reading is the one it will take. Offer defaults in the question list, by all means: they turn a
meeting into a one-line reply. But once answered, the brief states the answer flatly, with no
trace of the question — otherwise the implementer is reading your doubt, and will resolve it the
way you leaned.

## State the questions so one reply closes them

```md
## Decisions needed — <date>
**Q1. <the question, in one line>**
- (a) <option> → on <a concrete case>, the result is <this>
- (b) <option> → on the same case, <this>
- Recommended: (a), because <the basis — and say so when the basis is an inference>.
```

Each question carries the **real consequence of each answer**, computed on a concrete case. "Tax
before or after the discount?" is answerable only by someone who already knows the domain. "On a
12,50 € invoice with 2,50 € off, is the tax 2,00 € or 2,50 €?" is answerable by anyone.

Name the inference when it is one. A default derived from a currency formatter is a guess about a
business, and saying so is the difference between a default someone checks and a default someone
waves through.

## What the ready brief carries

Beyond the instructions, four things, and the validator for them is simple: remove it and ask
whether the implementer would have to guess.

- **The mode** — `create`, `change` or `remove`. It tells the implementer which burden is theirs;
  see `craft:builder-contract`.
- **One fully worked example.** Real inputs, every real figure of the output. One computed example
  closes more ambiguity than three paragraphs, and it is the only part of a brief an implementer
  cannot misread. Say that if an answer changes later, the example is **recomputed from the rule**
  — never that the code should be bent to hit the figures.
- **Done when** — the gates, and what must still be true afterwards: which existing tests stay
  untouched and green, which new cases must exist, which invariants must hold.
- **Not part of this job** — the adjacent work you can already see. Without it the implementer
  either does it or wonders whether it was forgotten.

## Check that the job fixes the problem

Read back what the person said was wrong, then read what the brief produces. If doing the whole
brief would not fix the thing they described, say so before handing it over — they may be asking
for a step and describing a destination.

A brief that is perfectly executable and solves a different problem passes every review in this
repository.

## What makes a brief fail

- **Handed over with questions in it.** The implementer answers them, silently, and its tests
  then certify the answers.
- **A default next to a warning.** The implementer takes the default and the warning is read as
  having been considered.
- **An ambiguity nobody noticed**, because nothing asked "would two answers give two different
  outputs?".
- **No worked example**, so the first concrete case is decided by the implementer.
- **A question that only the requester's own expert could answer**, phrased in their vocabulary
  rather than in consequences.
