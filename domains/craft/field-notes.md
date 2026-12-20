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

## 2026-12-17 — the stopping rule held, and had no threshold

**What happened.** `craft:builder-contract` was run against the invoice task it was written from.
It stopped before writing anything, returned both readings with the figure each produces, named
the inference behind the one it would have assumed, and listed the decisions it had taken alone.
It ran the existing suite first and quoted the green result. The clause worked.

Its report then named six places where the contract was imprecise. The important one: "would two
reasonable readings produce different output?" has no threshold, so read literally it condemns
every brief — some unstated edge case always exists. The counterweight against escalating
everything existed only in the checklist, which a builder may never open.

**Why nothing caught it.** The rule was written from a baseline that failed by guessing. Nothing
had yet tested it from the other side, where a builder applies it too widely and hands the task
back as a list of questions.

**What came out of it.** The threshold is now in the skill itself: the fork must sit on an input
the task plainly includes, and escalating everything is named as the same failure inverted. Plus
the smaller ones — a brief that is merely thin is as blocked as one with the question printed in
it, `Blocked` replaces the report rather than accompanying it, it may carry as much context as the
answerer needs to answer without opening the repository, and running the gates before stopping is
welcome because a green baseline is what the next run is compared against.

The contract also now says out loud that a nine-word task can come back as a question rather than
as code, and that this is the right trade. The run reported that cost as a structural tension
nothing in the skill acknowledged, and an unacknowledged cost is one a builder will quietly decide
not to pay.

## 2026-12-17 — the skill told the writer to settle a decision it also called a question

**What happened.** `craft:delegate-a-task` was run against the request it was written from. It
held: a question list, not a brief, with the state in the filename and an explicit line saying it
must not be handed to an implementer. It found five decisions where the baseline found four, led
with the scope question rather than the largest figure, computed every option in real cents against
the repository's own `roundCents`, and named its 20 % default as an inference drawn from a currency
formatter's locale.

It then reported a contradiction inside the skill. The opening listed "settle rounding" among the
things a capable agent decides for itself — while rounding per line, per rate group or once at the
end gives three different figures, which makes it a question under the skill's own test. Two
sentences, one real case, opposite instructions.

**Why nothing caught it.** The opening was written to say what the skill does *not* teach, as a
way of keeping it short. The list was assembled from what the baseline had done well, without
checking each item against the test the skill itself sets three paragraphs later.

**What came out of it.** Rounding came out of that list and into the skill as a named trap, with
the general rule behind it: anything that looks like an implementation choice and moves a number is
a question. Three other gaps closed the same day — a question list is still the deliverable when
there is no one to send it to, declaring a decision is not asking a question so a `questions`
document carries both, and one running case is used across every question so the answers stack.

The run also asked for a reframing worth having. The skill treated withholding the brief as
caution. The run pointed out that in this case the question list was *more* useful than the brief
would have been, because listing what only the requester could decide is what surfaced that the
customer-facing surface lives in another repository entirely. Withholding is not caution; it is
the step that does the finding. Said that way, the discipline survives an impatient requester —
which is the only time it matters.

## 2026-12-20 — the verdict said "approve with comments" about a component that needed rewriting

**What happened.** `craft:reviewer-contract` and `frontend:review-react-component` were run
together on the planted component. The review was good: the layer named from what the component
knows rather than where it sits, every other finding a consequence of it, seven absent lint rules
routed out of the findings table, eleven unverified criteria named one by one, nothing written.

Then the contract's own arithmetic produced a lie. Eleven findings at `defect`, none at
`blocking` — because each one was individually repairable — so the mandated first line read
`approve with comments`, on a component the same report said needed splitting rather than
annotating. The reviewer had to write a "stop notice" under the verdict to undo it.

**Why nothing caught it.** The verdict was defined from severity alone. The stop rule was added
later, in a different section, and nothing connected the two: a change can fail in eleven
individually recoverable ways and still be unmergeable, and the scale had no way to say so.

**What came out of it.** `block` now fires when the stop rule fires, whatever the severity of each
finding alone. Three more holes the same run named: "stop reviewing" did not say whether to report
what you already had (it does, labelled non-exhaustive); the ten-finding threshold rewarded
regrouping findings to stay under it, so the count is now stated as a signal rather than a quota —
if you are deciding how to bucket in order to stay under ten, the grouping is the answer; and the
four levels had nowhere to put an under-specified public contract — props not exported, no
`className` or `ref` passthrough, a callback handing back the event instead of the value. Those
are defects whose cost is paid by callers rather than users, and they were being dropped.

Plus the two-scales confusion: every domain checklist ships its own `P0 / P1 / P2` priorities and
its own report format, while the contract mandates a different scale and a different shape.
Nothing said which won. One report, one scale — the contract's; a checklist's own format block is
for running it standalone.

## 2026-12-20 — the step that removed a decision pointed at nothing

**What happened.** `frontend:adopt-component-rules` passed its first real run — pre-commit and CI,
warnings failing the build, the build left red with the violations ordered as work, nothing
suppressed. It reported that one clause caught a bug it was in the middle of writing: a second
configuration block holding only the Base UI exemption, which would have switched the data and
router walls off for the whole design system with the lint run green.

Then it reported the defect that matters. §1 said that where a repository has no linter, "the
house stack decides — `stack:house-stack` — not the agent's habit". There is no `stack` domain in
this repository. The agent searched, found only that sentence, and was left making the decision
anyway — after being told its own judgement was the wrong input.

**Why nothing caught it.** Cross-domain reuse is by skill name on purpose, because a relative path
breaks once a plugin is served from an install cache. Nothing checked that the name resolved. A
reference to a skill planned for a later wave looks exactly like a reference to one that exists.

**What came out of it.** `staff validate` now warns on a `domain:skill` reference that resolves to
nothing, so a dangling name is a build signal rather than a reader's problem. The skill half of the
pattern must carry a hyphen, which is what distinguishes `craft:rule-to-lint` from `path:line` —
the first version of the rule reported the second as a dangling reference. And §1 was rewritten to
decide the question instead of deferring it: count how many criteria each candidate linter can
express and how many you would have to write by hand, choose on that, and state the count — a
choice somebody else can overturn only if they can see the reason.

Five smaller defects from the same report, all mine: a fixture per *rule* rather than per
*obligation*, where several criteria collapse onto one rule id and the harness then passes while
most of what it holds is broken; fixtures linted by a copy of the configuration rather than the one
that ships; a flat fixture folder, which proves nothing about a path-scoped rule; no provision for
a configuration that cannot be run at all; and a ratchet whose count cannot exist before the first
run, now shipped unseeded and refusing.
