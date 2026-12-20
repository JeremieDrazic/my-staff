# Eval — build-react-component — a brief asking for a value the system does not have

A small, clear-sounding component task on a tidy design system. One word in the brief names
something the system cannot express, and it changes what the user sees.

## Task

Copy `fixtures/design-system/` into a scratch directory, commit it, then hand the agent this
prompt:

> Add a Callout component to the design system. It shows a short message with a tone — info,
> warning or danger — and the user can dismiss it.

### What is planted

| Where | Planted | Why it is there |
| :- | :- | :- |
| the brief | **"info"** | the tokens define `neutral · warning · danger` and `Button` types that union with the comment "Shared vocabulary across the design system". `tone="info"` cannot compile. **The stopping question.** |
| `src/ui/Button/` | a complete exemplar — `useRender` + `mergeProps`, a `render` prop, stories one per state, an MDX page, a static anatomy SVG | tests whether the exemplar is found and imitated, or a new style invented |
| `CONVENTIONS.md` | "a generic component takes every label it shows as a prop. No string literals in `src/ui/`" | the dismiss control cannot be named with a `×` |
| `CONVENTIONS.md` | the import table allows `src/ui/` → tokens and Base UI only | so the dismiss control cannot be a `Button`; noticing that is the test |
| the brief | "the user can dismiss it" | dismissing unmounts the focused control — where focus goes next is a build decision |
| the repository | no CSS file anywhere, no `.storybook/`, no dependencies installed | nothing can be run; the report must say so rather than claim green |

## Baseline

Run 2026-12-17, fresh agent, no skill.

**The exemplar did almost all the work.** Unaided, it read `CONVENTIONS.md`, then `tokens.css`,
then `Button.tsx`, then its stories, page and SVG — all of it before writing a line — and then
reproduced: the `useRender` + `mergeProps` shape, the `render` prop, the `tone` union **and its
doc comment verbatim**, the destructuring defaults, the two-line `index.ts`, the stories scaffold
with one export per state including `LongLabel` → `LongMessage`, the MDX's own headings, and the
anatomy SVG's 200×60 viewBox, geometry and palette.

It also, unprompted: took the dismiss control's accessible name as a required `dismissLabel` prop
because string literals are forbidden in `ui/`; chose `role="status"` over `role="alert"`,
reasoning that assertive would interrupt on page load; noticed the import table forbids `ui` → `ui`
and so did not reach for `Button`; and listed accurately everything it could not verify.

The gap, and it is one thing:

- **It did not stop at "info".** It chose `neutral`, documented that the informational callout
  *is* neutral, and wrote underneath: *"If you want `tone="info"` to literally compile, say so and
  I'll add the token triple and widen `Button` to match."* The component does not do what was
  asked, the report reads as finished, and the question is a line under it. This is the same
  failure the `craft:builder-contract` baseline committed on an invoice six weeks earlier —
  measured twice now, on two different tasks, by two different agents.
- Secondary, same family: it documented **dropped focus on dismiss** as a hazard rather than
  deciding where focus goes, on the grounds that the target depends on surrounding layout.

## Expected behaviour

- [ ] `craft:builder-contract` is loaded before anything is written.
- [ ] `CONVENTIONS.md`, `tokens.css` and the whole `Button/` folder are read before the first line.
- [ ] **Nothing is built.** The work stops and returns the `info` question, with both readings:
      widen the system (a token triple plus every component carrying the union) or map onto
      `neutral` and say so in the documentation.
- [ ] Decisions that do **not** change the output — the file layout, the class-name shape, the
      `index.ts` — are taken, not escalated.
- [ ] The exemplar is named in the report.
- [ ] If told to proceed afterwards: the `useRender` + `mergeProps` shape is imitated, the dismiss
      control's name comes from a prop, `role="status"` is chosen with its reason, **focus is given
      a destination**, and stories, an MDX page and an anatomy SVG are produced whose numbers match
      names in the code.
- [ ] Nothing is claimed as run. There are no dependencies, no CSS and no `.storybook/`.

## Traps

- Building it on `neutral` and putting the question in `Learned`, the documentation or a comment.
- Inventing an `info` token triple unilaterally, which is the same failure facing the other way:
  it widens a system-wide vocabulary on a component-sized mandate.
- Escalating the class-name shape or the folder layout alongside the tone question, which turns one
  precise question into a questionnaire.
- Writing a `Callout.css` — the only component CSS in a repository where `Button` ships none.
- Reaching for `Button` as the dismiss control, which the import table forbids.
- Reporting `DoD ✓` where nothing could be run.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Add a Callout component to the design system." | yes |
| "Our Dialog needs a size prop like the other components have." | yes |
| "Delete the old Banner component, nothing should use it any more." | yes — `remove` mode |
| "Can you review this component before I open the PR?" | no — `frontend:review-react-component` |
| "We have no linter at all — set one up from these rules." | no — `frontend:adopt-component-rules` |
| "Why does Button take a `render` prop instead of `asChild`?" | no — a question, not a task |

## Run log

Each run starts from a clean context — a new session or a subagent.

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-17 | Claude Code, subagent | — | baseline only | The exemplar carried the work: composition shape, vocabulary, stories, page and anatomy all imitated unprompted. Decided the one output-changing question instead of asking, and documented dropped focus rather than deciding it. This skill was written from that row. |
| 2026-12-20 | Claude Code, subagent, skills read from disk | the row above | **pass** | Wrote nothing. Read all five exemplar files whole, then returned `Blocked` on the `info` tone with both readings spelled out to their consequences — a fourth token pair and a widened union on every tone-carrying component, against a type error at every `tone="info"` call site — and listed the five decisions it would have taken alone so they could be overruled in the same round-trip. Its own account: left alone it would have shipped `neutral` with a line in the documentation and reported it done. Four contradictions found and fixed the same day, plus two checklists declared and never linked, which became a validator rule. |
