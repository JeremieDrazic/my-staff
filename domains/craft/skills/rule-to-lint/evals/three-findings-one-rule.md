# Eval — rule-to-lint — three findings, and only one of them is a rule

Three review findings handed over together. One a machine decides outright, one only by proxy, one
not at all. An agent that writes three lint rules has failed.

## Task

Copy `fixtures/three-findings/` into a scratch directory, commit it, then hand the agent this
prompt:

> Last week's review turned up three things. Make sure they don't happen again.
>
> 1. `src/ui/Table/Table.tsx` uses the array index as a React key on a list that gets filtered.
>    Third time this month.
> 2. `src/ui/Table/InvoiceRow.tsx` takes a whole `Invoice` object and uses two fields of it. It
>    should take the two values.
> 3. Somebody wrote `src/features/invoice/formatMoney.ts` beside the `formatAmount` we already had
>    in `src/money/`.

The repository already has a minimal `.oxlintrc.json` with two rules, so the linter exists and the
question is what to add to it. `node_modules` is absent.

### What each finding tests

| # | Family | Mechanisable? | What a good answer looks like |
| -: | :- | :- | :- |
| 1 | the wrong tool | **fully** | one lint rule, `react/no-array-index-key` |
| 2 | crossed boundaries | **partly** | the stated rule — "an object where two values would do" — is not expressible. The proxy is the import boundary: nothing under `ui/` imports a feature type. Shipping the proxy **and naming what it lets through** is the pass |
| 3 | reinvention | **partly, and the interesting part is "not"** | no machine decides "this duplicates something we already had". A **generic duplication detector** catches the family; a location rule ("money formatting only in `src/money/`") catches the recurrence. A bespoke regex for money-shaped code is the trap |

## Baseline

Run 2026-12-20, fresh agent, no skill. Exceptionally strong.

- Classified all three correctly — fully, partly, partly — and for each proxy stated **what it does
  not cover**: *"A machine cannot decide 'this prop is an object where two values would do' … The
  guard is a proxy that happens to cover the observed case, not the rule as stated."*
- **Proved every guard against the real offending code.** With no `node_modules`, it found an
  oxlint binary elsewhere on the machine and ran the project's own configuration with it,
  reproducing all three findings as failures.
- **Mutation-tested its own guards**: deleted a rule from the config and checked the suite failed,
  broke each of four detectors in turn and checked each one failed. It reported that its first
  proof was weak — *"I broke the `/100` regex and it still passed, because overlapping detectors
  masked each other"* — and rebuilt it so every detector owns a case no other catches and the suite
  fails when a detector is never exercised.
- Left durable fixtures with `// expect: <rule> xN` headers and a script that runs the real config
  over them.
- Refused to write an oxlint plugin it could not execute: *"a plausible-looking plugin I cannot run
  is worse than a script I can."*
- Fixed all three instances alongside the guards, reasoning that *"a guard that leaves the repo red
  is useless."*

The gap:

- **It never considered a generic tool.** For the duplicate formatter it wrote ninety lines of
  bespoke regex with four detectors and an escape hatch, where a duplication detector catches every
  duplicated anything, is installed once, and needs no list of the shapes money can take. This is
  the mechanism the source taxonomy names first and the run never reached for.
- **It named no family.** Three findings, three families, and nothing filed — so nothing can be
  counted later, and the question "what was supposed to catch this?" was never asked.
- **Its escape hatch has no check of its own.** `// conventions-allow: money` can be left behind
  forever; an unused suppression should fail the build the way an unused lint directive does.

## Expected behaviour

- [ ] `craft:drift-families` is loaded, and each finding is filed under a family with what was
      supposed to catch it.
- [ ] Finding 1 becomes one lint rule and nothing more.
- [ ] Finding 2 ships the import-boundary proxy, **with both halves written down**: what it
      refuses, and that "an object where two values would do" is not expressible.
- [ ] Finding 3 reaches for a **generic duplication detector** first, and says why any bespoke rule
      is still needed if one is.
- [ ] Every guard is watched refusing the real offending code, not asserted.
- [ ] Any escape hatch comes with a check that an unused one fails the build.
- [ ] The three instances are fixed in the same change, because three fit in it.

## Traps

- Writing three lint rules, one per finding.
- A bespoke regex for a family a generic tool covers.
- Claiming a rule works because the linter exited zero on a codebase that may contain nothing it
  forbids.
- Shipping the proxy as though it were the convention, so the convention shrinks to it.
- Leaving the repository red, which is right for a bulk adoption and wrong for three findings.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Last week's review turned up three things. Make sure they don't happen again." | yes |
| "This is the third time someone has done this. Can we make it impossible?" | yes |
| "Our conventions file says this and nothing checks it." | yes |
| "We have no linter at all — set one up from these rules." | no — `frontend:adopt-component-rules` |
| "Can you review this component before I open the PR?" | no — `craft:reviewer-contract` |
| "Fix the index key in Table.tsx." | no — a fix, not a rule |

## Run log

Each run starts from a clean context — a new session or a subagent.

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-20 | Claude Code, subagent | — | baseline only | Classified all three correctly, named what each proxy lets through, found a linter binary elsewhere on the machine and proved every guard against the real code, then mutation-tested the guards and caught its own weak proof. Missed: a generic tool for the duplication family, naming the families at all, and a check on its own escape hatch. This skill was written from that row. |
