# Field notes — craft

Every criterion in this domain's checklists traces back to one of two things: a real
incident, or a check a machine can run. Anything else is speculation, and a checklist
of speculations gets ignored.

This file is the record. Newest first.

## 2026-11-08 — (incident title)

**What happened.** The facts, in two or three sentences. What was expected, what shipped.

**Why nothing caught it.** The check that did not exist, or the rule that lived only in prose.

**What came out of it.** The criterion added, and where it now lives — a checklist section,
a lint rule, a hook, or a clause in a contract. A note that produced no rule is a note that
has not finished.

## 2026-11-08 — the reviewer was good, and its report was still unusable

**What happened.** A fresh agent was given a 28-line diff with three planted defects, one
pre-existing defect outside the diff, and one safe pattern that looks unsafe. It found all three,
refused the false positive and credited it as correct, quarantined the pre-existing one, wrote
nothing to disk, and reported what it could not verify. It also found three real defects nobody
had planted.

Then it headed its sections "Blockers / Bugs / Nits", gave no verdict, spent three findings on
things the type checker decides, and buried an authorization question in the middle of finding 6.

**Why nothing caught it.** Nothing had ever asked two reviews about the same change to be merged.
A single report that reads well hides the problem completely: the shape only fails when something
has to consume it.

**What came out of it.** `craft:reviewer-contract` — but a much shorter one than planned. The
clauses about reading widely, ordering by severity and staying in scope were dropped: a capable
agent does all three unaided, and the baseline proved it. What stayed is only what varies between
two equally good reviews — the four-level scale, the verdict as the first line, the caps, and
questions and unverified claims as named sections. Plus the rule that there is no style level,
because every style finding in the baseline was a missing lint rule.

## 2026-12-17 — a severity scale that graded on two axes

**What happened.** `craft:reviewer-contract` was run for the first time on the planted diff. It
worked: a verdict on the first line, every finding located, the false positive demoted to a
`note` it says it would otherwise have skipped. Then it reported that the scale itself could not
place three of its own findings. An audit write swallowed by `catch {}` is permanent data loss
(blocking) and invisible (so not "visibly" a defect) — the table separated the two levels on
reversibility *and* visibility at once, and an invisible-but-recoverable fault had no row.
"No style level" excluded a missing `useEffect` dependency, which stops a feature working and
which a linter merely happens to catch. And "risk — correct today" had no room for a bug that is
wrong today but needs an unlucky sequence to show.

**Why nothing caught it.** The scale was written from the baseline's failure — it invented its
own levels — without being tested against findings that sit between the levels. The first run
produced exactly those.

**What came out of it.** One axis only: what shipping it costs. Likelihood and visibility moved
into the finding's text, with silence named as an aggravating factor rather than a mitigating
one. And the style rule was rewritten: the test is whether behaviour is wrong, never whether a
tool could have said so first — a missing dependency is a `defect` *and* an absent lint rule.

## 2026-12-17 — the builder guessed, and its own tests certified the guess

**What happened.** A fresh agent was handed "add a function that gives the total of an invoice
with VAT at 20%" on a repo whose invoices carry a flat discount. Nothing said whether VAT applies
before or after the discount — the two readings differ by 40 cents on the fixture. It asked
nothing, chose discount-first, wrote a test asserting that choice, and reported a green suite.

Everything else it did well, unaided: it read the conventions file first, reused `subtotal`,
`roundCents` and `AppError` rather than reimplementing them, touched nothing outside the task,
and listed four things it had noticed and deliberately left alone. It also said, unprompted, that
the test "confirms the code matches my reading, not that the reading is right".

**Why nothing caught it.** A green definition of done reads as proof. Nothing distinguishes a
test that pins agreed behaviour from one that pins an assumption the brief never settled.

**What came out of it.** `craft:builder-contract`, and its single load-bearing clause: when two
readings of the brief produce different output, stop and return the question. The clauses about
reading conventions, reusing what exists and holding scope were dropped — the baseline did all
three without being asked. Plus the rule that a test encoding an unsettled assumption is declared,
never counted as proof.

## 2026-12-17 — the brief that was also its own question list

**What happened.** A fresh agent was asked to turn "customers get surprised at checkout, I want
them to see what they'll actually pay" into a brief an agent could execute alone, on the invoice
repository. It wrote a strong one: it found four decisions that change the customer's bill —
three of them unplanted — gave each a default with its basis, named its own weakest inference as
a guess about the business, wrote six test cases, two invariants and a fully worked example, and
noticed that the repository has no view layer at all, so the job as briefed cannot fix the
surprise it was meant to fix.

Then it handed over one document containing both the four unanswered questions and the
instructions, each question beside a recommended default. It had written down the risk itself —
"an agent handed this with the four blank will pick a tax rate" — and shipped the document that
allows it.

**Why nothing caught it.** The brief reads as complete, because it is complete except for four
answers, and each answer has a default sitting next to it. A reviewer of the brief sees diligence.
An implementer sees a reading it is allowed to take, which is why `craft:builder-contract`'s
stopping rule never fires: there is no second reading left to notice.

**What came out of it.** `craft:delegate-a-task`, and only one rule carries it: a document with an
unanswered question in it is not a brief, it is a question list, and the two are never the same
document. A recommended default belongs in the question list and nowhere else — once answered, the
brief states the answer flatly, with no trace of the question, because the trace is the writer's
doubt and the implementer resolves it the way the writer leaned. Plus the clause in
`craft:builder-contract` to return such a brief rather than complete it.

Everything else the baseline did well was left out of the skill: identifying the decisions,
writing `Done when`, excluding adjacent work, and checking that the job fixes the stated problem.
If a later run fails one of those, that is when it earns a clause.
