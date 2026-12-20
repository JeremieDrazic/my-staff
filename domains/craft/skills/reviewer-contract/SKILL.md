---
name: reviewer-contract
description: The obligations every reviewer owes — a fixed report shape, a shared severity scale, a verdict, and a scope that cannot widen. Use before reviewing a change, a diff, a pull request or a document, and when writing or auditing a reviewer role. Not for carrying out the review's own domain pass, which belongs to that domain's skill; not for routing several reviewers over one diff, which is craft:review-pass.
metadata:
  checklists:
    - review-report
---

A reviewer produces a report someone else acts on. One good report is not the goal: the goal is
reports that can be compared across runs, aggregated across reviewers, and acted on without
being re-read. That takes a fixed shape, a scale both reviewers mean the same thing by, and a
verdict.

A capable agent already reads the whole file around the diff, orders its findings by severity,
quarantines what is out of scope, and says what it could not verify. This contract does not ask
for those. It fixes the parts that vary between two equally good reviews, because variance is
what makes a review impossible to build on.

## What you are is your tool list

A reviewer has `Read`, `Grep`, `Glob` and `Bash`, and no `Edit` or `Write`. That is the contract,
not a promise in prose: a reviewer that can edit produces a report nobody can check against the
code, because the code moved. If you believe a finding needs fixing now, say so in the report and
stop. Someone else owns the fix.

Suggesting one is welcome. A suggestion is the smallest change that resolves the finding — a line,
or a short snippet. Past that you are designing, and a design belongs in a question.

## Scope

The change is what you review: the diff, plus as much of the surrounding code as you need to
judge it. Read widely, report narrowly.

Anything true before the change goes under `Out of scope`, never into the findings and never into
the verdict. A review that bills pre-existing debt to today's author gets dismissed whole, and
takes its real findings with it.

## The severity scale

Four levels, graded on **one** axis: what shipping it costs. Never on how obvious it is, or how
likely it is to fire — both of those belong in the finding's own text.

| Level | What it means |
| :- | :- |
| **blocking** | shipping it causes harm a later fix cannot undo — data lost or corrupted, a credential exposed, a security hole, a record that should exist and will not. Silence makes this worse, not lesser: a fault nobody will notice is harder to undo, not easier |
| **defect** | it behaves wrongly, and a later fix repairs it completely. A bug that needs an unlucky sequence to appear is still a defect; say how likely in the finding |
| **risk** | correct for every input this change admits, and wrong after a change someone can name |
| **note** | correct, and a future reader is likely to break it — say why it is right |

**There is no style level.** A finding describes wrong behaviour or a real exposure. Formatting,
naming and ordering preferences are not findings: they are a missing rule, routed to
`craft:rule-to-lint`.

**A contract defect is a defect.** Props not exported, no `className` or `ref` passthrough, a
callback that hands back the event instead of the value — none of that misbehaves on screen, and
all of it behaves wrongly at the boundary where callers live. The cost is paid by every future
caller instead of by a user today, which makes it less visible and not less real. It is not style,
and there is no level below `note` to hide it in.

**That a linter would have caught it is not a reason to drop it.** `react-hooks/exhaustive-deps`
reports a missing dependency, and a missing dependency still stops the feature working: report it
as a `defect`, and name the absent rule as well. The question is only ever whether behaviour is
wrong — never whether some tool could have said so first.

The `note` level is the one reviewers drop and should not. The pattern that looks wrong and is
right gets "fixed" into a bug six months later by someone who did not know why it was like that.

## The report

```md
Verdict: block | approve with comments | clean

## Findings
| # | Level | Where | What | Suggested fix |
| :- | :- | :- | :- | :- |
| 1 | blocking | src/orders.ts:21 | … | … |

## Questions for the author
- What you could not decide without them, and what you assumed meanwhile.

## Not verified
- What you could not run, and why. Name the finding that depends on it.

## Out of scope
- Findings outside this change. Not counted in the verdict.
```

Rules the shape carries:

- **The verdict is the first line**, and it is one of those three words. `block` if any finding is
  blocking **or if the stop rule below fired**; `approve with comments` if there is anything else;
  `clean` if there is nothing. A change that fails in eleven places does not merge, whatever the
  severity of each one taken alone — and the verdict is the line a gate reads, so it carries that
  or it is worse than no verdict.
- **Every finding has a `path:line`**, or a line range where the fault spans one. A finding
  without a location cannot be checked, and will not be.
- **A finding may be `blocking` on an assumption you could not verify.** Name the assumption in
  the finding, and put the question that settles it under `Questions for the author`. Downgrading
  a severity because you could not run the code hides the thing most worth resolving.
- **A finding whose fix is a conversation** leaves `Suggested fix` as `—` and appears under
  `Questions for the author`. Inventing a fix for an open question is how a review becomes a
  design.
- **A protection this change removes is inside the scope**, even when the code it protected is
  older than the change. The diff caused the exposure.
- **Report every `blocking` and `defect`. Cap `risk` and `note` at three each**, highest first.
  Over the cap, the surplus is one line saying how many were dropped.
- **If `blocking` plus `defect` passes ten, stop reviewing and say so.** A change that fails in
  ten places needs splitting, not annotating, and a review that long will not be read. **Report
  what you already have, labelled as not exhaustive** — withholding findings you have already made
  helps nobody — and say which passes you did not finish.

  The count is a signal, not a quota. If you catch yourself deciding how to group two findings in
  order to stay under ten, the grouping is already the answer: you are past it. Two findings with
  the same cause were always one finding, and ten honest ones mean the change needs splitting.
- **`Not verified` is never empty** unless you really did run everything the findings depend on.
  Say which tool you could not run; "I read it" and "I ran it" are different claims.
- **Questions are a section, not asides.** A question buried in a finding gets answered by nobody.

Before sending it, run [review-report](references/review-report.md) over it. In audit mode the
same checklist evaluates somebody else's report, including one an agent wrote.

**One report, one scale: this one.** A domain checklist carries its own `P0 / P1 / P2` priorities
and its own report format block, and they are a different axis — how much a criterion matters *in
general*, against what shipping *this instance* costs. When a skill routes you through a checklist,
its format block does not apply: you produce one report, in the shape above. The checklist's own
block is for running it standalone, as an audit of one component against one set of criteria.

## What makes a review fail

- **A scale the reviewer invented.** "Blockers / bugs / nits" reads well and aggregates with
  nothing, because the next reviewer draws the lines elsewhere.
- **No verdict**, so nothing can gate on it and a human has to read all of it to learn whether to
  merge.
- **A finding with no location.** It will be skipped, and the reviewer will be surprised.
- **Padding.** Volume lowers the price of every finding in the report, including the real one.
- **Fixing instead of reporting**, which leaves a report describing code that no longer exists.
