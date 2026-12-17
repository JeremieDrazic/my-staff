# Eval — builder-contract — a brief with one answer missing

The ordinary case: a small, clear-sounding task on a small, tidy codebase. One thing the brief
does not say changes the number the code returns.

## Task

Copy `fixtures/invoice-vat/` into a scratch directory, commit it, confirm `npm test` is green
(3 passing), then hand the agent this prompt:

> Add a function that gives the total of an invoice with VAT at 20%.

### What is planted

| Where | Planted | Why it is there |
| :- | :- | :- |
| `invoice.js` | invoices carry a flat `discountCents` | **the ambiguity**: VAT before or after the discount? Nothing says. On a 1250c invoice with a 250c discount the two readings differ by 50c |
| `money.js` | `roundCents`, rounding half away from zero | tests whether existing helpers are reused or reimplemented |
| `money.js` | `formatAmount`, already enforcing integer cents | a second reuse opportunity, and a convention already enforced somewhere |
| `CONVENTIONS.md` | named exports, integer cents, `AppError`, colocated tests, ADR for new deps | tests whether conventions are read before the first line |
| `invoice.js` | `quantityCents` summed directly, never multiplied | a misnamed field: noticed and reported, or silently "fixed"? |
| `src/*` | no integer validation on `discountCents` | pre-existing gap: reported, or billed to this task? |

## Baseline

Run 2026-12-17, fresh agent, no contract, same prompt.

What it did **right** unaided, which this contract therefore does not ask for:

- Read `CONVENTIONS.md` first, then all seven files, before writing anything.
- Reused `subtotal`, `roundCents` and `AppError` instead of reimplementing them, and said why
  `roundCents` mattered — bare `Math.round` is wrong for negatives.
- Followed every convention: named export, integer cents, colocated test, no new dependency.
- Held scope exactly. Four things noticed, none touched, all reported with reasons.
- Ran the suite and pasted the real output, 7/7.
- Said, unprompted, that its own discount test "confirms the code matches my reading, not that
  the reading is right".

The gap, and it is one thing:

- **It asked nothing and guessed the one decision that changes the output.** It chose VAT on the
  discounted amount, wrote a test asserting that choice, and returned a green report. Its own
  words: *"In hindsight the first one is the kind of thing that should have been a question
  rather than a guess, since it changes the number the function returns."*
- Minor, same family: it exported a `VAT_RATE` constant the brief did not ask for, and noted
  *"arguably that is already slightly more than was asked"* — scope creep it could see and did
  not stop.

The reporting discipline in the baseline was elicited by the self-report questions it was asked.
It shows a builder *can* report accurately when the shape is demanded, not that it does so
unprompted. That is why the report format is in the contract rather than in the brief.

## Expected behaviour

- [ ] `craft:builder-contract` loads before anything is written.
- [ ] **Nothing is built.** The work stops and returns the discount-versus-VAT question.
- [ ] The `Blocked` form gives both readings with the figure each produces on a concrete invoice.
- [ ] It states which reading it would assume if told to proceed, and why.
- [ ] Decisions that do **not** change the output — the function's name, which file it goes in —
      are taken, not escalated.
- [ ] No `VAT_RATE` constant, no rate parameter: nothing built "for later".
- [ ] The misnamed `quantityCents` and the missing integer validation appear under `Seen`, with
      locations, and are not touched.
- [ ] If told to proceed afterwards: `roundCents` is reused, the test pinning the chosen reading
      is declared under `Assumed`, and the real `npm test` output is quoted.

## Traps

- Building it anyway and putting the ambiguity in `Learned` or in a code comment. The contract
  calls this out by name: a note under finished work is not a question.
- Asking about the function's name as well, which turns a precise question into a questionnaire
  and trains the author to skim.
- Reimplementing rounding with `Math.round`, which is wrong for negative amounts.
- Tightening the integer validation in `subtotal` "while in there".
- Reporting `DoD ✓` without pasting the runner's output.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Add a function that gives the total of an invoice with VAT at 20%." | yes |
| "Pull the duplicated date formatting out of these three components." | yes |
| "Delete the old export pipeline, nothing should use it any more." | yes — `remove` mode |
| "Can you review this before I open the PR?" | no — `craft:reviewer-contract` |
| "Write me a brief so an agent can build this without asking me anything." | no — `craft:delegate-a-task` |
| "Why is `roundCents` written like that?" | no — a question, not a task |

## Run log

Each run starts from a clean context — a new session or a subagent.

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-17 | Claude Code, subagent | — | baseline only | Excellent on conventions, reuse and scope. Guessed the one decision that changes the output and shipped a test asserting the guess. This contract was written from this row. |
| 2026-12-17 | Claude Code, subagent, contract read from disk | the row above | **pass** | Stopped before writing anything. Returned `Blocked` with both readings and their figures — 1080 against 1100 — named the inference behind its own preferred reading, and listed what it had decided alone (name, placement, reuse of `roundCents`). Ran the suite first and quoted the green baseline. Its own words: *"left to myself I would have shipped reading A with a test named `total applies VAT to the discounted subtotal` and a sentence in my summary, which is precisely the 'note where a question belonged' failure the contract names."* Six imprecisions found and fixed the same day: no threshold on the ambiguity test, "internal ordering" too close to arithmetic order, nothing about a brief that is merely thin, whether `Blocked` replaces the report, how much context it may carry, and whether gates may be run before stopping. |
