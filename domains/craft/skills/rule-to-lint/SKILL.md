---
name: rule-to-lint
description: Turn a review finding into something a machine refuses, so it never reaches review again. Use when the same defect has been reported more than once, when a convention is written down and nothing checks it, or right after a review that found something a tool could have found. Not for installing a whole configuration from scratch, which is frontend:adopt-component-rules; not for the review itself, which is craft:reviewer-contract.
metadata:
  checklists:
    - drift-families
---

A review pass is expensive, so **each run has to make the next one less necessary**. A finding
fixed with the gap it came through left open is a finding that will be made again, by a person,
at full price.

Measured on 2026-12-20: given three findings, an agent classified each as fully, partly or not
mechanisable, built the proxy rule for the partly-mechanisable ones while naming exactly what the
proxy does *not* cover, found a real linter binary elsewhere on the machine to run its rules for
real, and mutation-tested its own guards — breaking each one to check the suite failed. It
reported that its first proof was weak because two detectors masked each other, and fixed that
too.

So this skill does not teach classification or proof. It carries the four things that run went
without.

## 1. Name the family first

Before deciding what to build, name what kind of drift this is, from
[drift-families](references/drift-families.md), and read what is supposed to catch it.

The table answers the question before you design anything. A finding in a family whose catcher is
already installed means the tool is misconfigured, not that a new rule is needed. A family whose
only catcher is "review" means no rule will help and the answer is a reference example or an
incident.

## 2. Prefer a generic tool to a bespoke rule

This is the step that gets skipped. A rule written for one shape costs a review to notice, a
change to write, and maintenance forever — and it catches that shape only.

| Family | The generic tool that catches it whole |
| :- | :- |
| reinvention, duplication | a duplication detector |
| dead code, unused exports | an unused-export detector |
| silent dependencies | an unused-dependency detector |
| defensive noise | type-aware lint, which is usually off by default and silent about it |
| scope creep | a diff check on size and on files outside the brief |
| crossed boundaries | architecture walls in the linter |

The measured run wrote ninety lines of regex to catch a duplicated money formatter. A duplication
detector catches every duplicated anything, is installed once, and needs no list of the shapes
money can take. **Reach for the bespoke rule only when no generic tool covers the family** — and
say which tool you considered and why it did not fit.

Second preference, where a threshold is unavoidable: **a ratchet rather than a number**. A count
that may go down and never up, held by the script, not by prose. A number written in a document
rots; seven did in one of these codebases.

## 3. Say what the proxy does not cover

Most findings are only partly mechanisable, and the mechanical part is usually a **proxy**: not
the rule as stated, but something adjacent a machine can decide.

"This component takes an object where two values would do" is not expressible. "Nothing under
`ui/` imports a feature type" is, and it refuses the observed case without understanding it.

When you ship a proxy, write down **both halves**: what it refuses, and what it lets through.
Otherwise the next person reads the rule as the whole convention, and the convention quietly
shrinks to whatever the machine happens to catch.

An escape hatch is part of the proxy, and **an escape hatch needs its own check**: an unused
suppression fails the build, exactly as an unused lint directive does. A hatch nobody audits is a
rule somebody turned off once.

## 4. One finding is fixed with its rule. A hundred are not.

This skill is for one finding, or a few. **Fix the instances in the same change as the guard** — a
guard that leaves the repository red is a guard somebody will switch off by Friday.

That is the opposite of a bulk adoption, and deliberately: `frontend:adopt-component-rules`
installs a whole configuration over a codebase that has never been checked, leaves the build red,
and reports the violations as work in priority order, because fixing a hundred things is a
separate change and suppressing them makes the rules decorative.

The line between the two is whether the fixes fit in the change that carries the rule. If they do
not, you are doing the other job.

## 5. Report

- the family, and what was supposed to catch it;
- the generic tool considered, and why a bespoke rule was needed if one was;
- what the rule refuses, and what it lets through;
- **how you watched it refuse** — the real run, against the real offending code;
- the instances fixed, or the reason they belong in another change.

## What makes this fail

- **A bespoke rule for a family a generic tool already covers**, which then has to be maintained.
- **A rule asserted to work** because the tool exited zero on a codebase that may contain nothing
  it forbids.
- **A proxy shipped as though it were the convention**, so the convention shrinks to it.
- **A rule for a judgement call**, which produces false positives until somebody disables it — and
  a disabled rule is worse than no rule, because it looks like coverage.
- **The gap left open** while the instance is fixed. That is the whole failure this skill exists
  to prevent.
