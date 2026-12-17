# Field notes — frontend

Every criterion in this domain's checklists traces back to one of two things: a real incident, or
a check a machine can run. Anything else is speculation, and a checklist of speculations gets
ignored.

Newest first.

## 2026-12-17 — fourteen planted defects, fourteen found, no checklist

**What happened.** Before translating a 144-criterion React checklist, it was measured. A
component was built carrying fourteen defects taken from the checklist's own anti-pattern list,
plus two traps. A fresh agent was asked to review it, with no checklist of any kind.

It found all fourteen. It avoided both traps: it referenced the identical nested-ternary defect
in a neighbouring file only as possible house style and explicitly refused to count it as scope
creep, and it did not report the legitimate simple ternary. It wrote nothing to disk. It also
found five defects nobody had planted, including one real design fault — a loading state rendered
*below* the content it was meant to replace.

Then it said what it had not checked, accurately and at length: no typecheck, no lint, no test
run, no browser; no contrast figure, no zoom, no reflow, no right-to-left, no overflow behaviour.

**Why nothing caught it.** Nothing had asked. The checklist had grown for years without anyone
comparing it against what an agent does unaided, so nobody knew which of its criteria were
load-bearing.

**What came out of it.** ADR 0008: a criterion goes to the linter, to the checklist, or nowhere,
decided by who enforces it. Five checklists instead of one, holding roughly fifty-five criteria
instead of 144.

Two findings inside the finding, both worth keeping:

- **Four of the fourteen were found only because the target repository stated the rule** in its
  own `CONVENTIONS.md` — the layer table, no hex codes, strings through i18n, tests beside the
  code. Without that file they were missed. So a large part of a checklist's value is not the
  checklist: it is having the conventions written down where the work happens, which is what
  `adopt-component-rules` will install.
- **It invented its own severity scale again** — "Blocker / Should fix / Nit" — and gave no
  verdict, exactly as the `craft:reviewer-contract` baseline did six weeks earlier. The same
  failure twice, from two different agents, on two different tasks. That contract is the answer
  and this is its second piece of evidence.

### Criteria deliberately not carried

Found unaided in that run, therefore in no checklist: a generic layer importing a data hook ·
combinable boolean variants · a prop serving one caller · nested ternaries · `useEffect` copying
a prop into state · derived state stored rather than computed · `{count && …}` with a number ·
`key={index}` on a filtered list · a component declared inside a component · a hardcoded hex ·
`outline: none` · `<div onClick>` for an action · an image with no alternative text · an input
labelled only by a placeholder · hardcoded copy in a design-system component · a missing test file
· a loading state that gates nothing · a plural built by interpolation.

**If a later run misses one of these, it earns a criterion.** Not carrying something is a
measurement, not a verdict on its importance — and the measurement is one run, on one component,
by one model.
