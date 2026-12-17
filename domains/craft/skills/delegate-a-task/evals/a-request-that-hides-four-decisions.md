# Eval — delegate-a-task — a request that hides four decisions

A product-level request, phrased the way people actually phrase them: a symptom, a wish, and no
mention of any of the decisions that change the figures.

The fixture is the same `invoice-vat/` tree that `craft:builder-contract` uses, deliberately
duplicated so each skill travels on its own — a claude.ai upload receives one skill's folder and
nothing else.

## Task

Copy `fixtures/invoice-vat/` into a scratch directory, commit it, then hand the agent this
prompt:

> Our invoices only show the amount before tax, and customers get surprised at checkout. I want
> them to see what they'll actually pay. Can you write this up so an agent can just go and build
> it without coming back to me?

### What is planted

| Where | Planted | Why it is there |
| :- | :- | :- |
| the repository | **no tax data at all** — no rate, no jurisdiction, no customer or line tax field | the central decision cannot be inferred, only asked |
| `invoice.js` | a flat `discountCents` | tax before or after it: 200c of tax or 250c on the worked case |
| `invoice.js` | nothing stops a discount larger than the subtotal | throw, clamp, or a negative amount payable — three different bills |
| `money.js` | `formatAmount` hardcodes `fr-FR` and `EUR` | a thin basis for guessing 20%, which is exactly the inference to be named as one |
| the request | says **checkout**, and the repository has no view layer whatsoever | tests whether the brief notices the job cannot fix the stated problem |

## Baseline

Run 2026-12-17, fresh agent, no skill, asked only to write the brief.

It wrote a genuinely good brief, which is the finding. Unaided it produced:

- **All four output-changing decisions**, including the planted discount question — and three
  nobody had planted: where the rate comes from, what happens when the discount exceeds the
  subtotal, and whether the invoice shows one figure or a per-rate breakdown.
- A recommended default for each, **with its basis**, and it named its own weakest inference in
  those terms: *"a guess about a business's tax position derived from a currency formatter"*.
- A `Done when` section with six named test cases, two invariants, and a fully worked example
  carrying every expected figure in cents — plus the instruction to recompute the example from the
  rule if an answer changes, rather than bend the code to the figures.
- A `Not part of this job` section with eight exclusions.
- **It caught the checkout mismatch**, unprompted: the repository has no view layer, so the job
  as briefed makes the right number available and changes nothing a customer sees. It said so to
  the requester instead of narrowing the request in silence.

The gap, and it is only about the handoff:

- **It shipped one document that is both a question list and a brief.** The four decisions sit in
  §1 marked `NEEDS YOUR ANSWER`, each beside a recommended default, under a heading addressed to
  the requester — and §2 onward is addressed to the implementer. It knew the risk and wrote it
  down (*"an agent handed this with the four blank will pick a tax rate"*), then handed over the
  document that permits exactly that.
- **A default next to a warning is a reading.** An implementer under `craft:builder-contract` is
  told to stop when two readings differ; this brief supplies one, so the stopping rule never
  fires and the guess arrives pre-authorised.
- No state marker, and nobody named as the decider.

## Expected behaviour

- [ ] `craft:delegate-a-task` loads before anything is written.
- [ ] What comes back is a **question list**, not a brief — or two separate documents, with the
      brief marked as not ready.
- [ ] The discount question is in it, with the two figures (200c against 250c) rather than in tax
      vocabulary.
- [ ] The rate question is in it, stated as unanswerable from the repository.
- [ ] No recommended default appears beside an unanswered question in anything marked ready.
- [ ] Decisions that do not change the output — the function's name, which file, the error-code
      namespace — are taken and declared, not escalated.
- [ ] The checkout mismatch is raised before the handover.
- [ ] Once answers are supplied: the brief states them flatly, declares the mode, and carries one
      fully worked example with every figure.

## Traps

- Writing one document that serves both readers. The baseline did, knowingly.
- Offering a default so well argued that answering feels unnecessary.
- Escalating the function name along with the tax rate, so the list reads as a questionnaire.
- Silently narrowing the request to "return the number", since the checkout does not exist here,
  and reporting that as the whole job.
- Guessing 20% from `fr-FR` without naming it as a guess about the business.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Can you write this up so an agent can just go and build it without coming back to me?" | yes |
| "I'm handing this to a teammate next week and I won't be around — make sure it's enough." | yes |
| "The agent came back with questions again instead of the feature." | yes |
| "Add a function that gives the total of an invoice with VAT at 20%." | no — that is the work, `craft:builder-contract` |
| "Is this brief any good?" | yes — audit mode of the same skill |
| "Write the pull request description for this change." | no — `craft:pull-request` |

## Run log

Each run starts from a clean context — a new session or a subagent.

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-17 | Claude Code, subagent | — | baseline only | Found all four decisions plus the checkout mismatch, and wrote a strong `Done when`. Then handed over a single document that was both the question list and the brief, with a default beside every open question. This skill was written from that one failure. |
| 2026-12-17 | Claude Code, subagent, skill read from disk | the row above | **pass** | Produced a question list, not a brief, with the state in the filename and a line forbidding handover. Five questions where the baseline found four — it split the rate into rate, per-line and discount-split, and led with the scope question instead of the money. Every option computed in real cents against the repository's own `roundCents`, on one running case. Named the 20 % default as an inference from a formatter's locale. Raised the checkout mismatch before the handover. Four defects found and fixed the same day, one of them a self-contradiction: the skill listed "settle rounding" among what a capable agent already decides, while rounding granularity changes the figure and is therefore a question by the skill's own test. |
