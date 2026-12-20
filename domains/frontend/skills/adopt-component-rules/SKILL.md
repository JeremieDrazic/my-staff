---
name: adopt-component-rules
description: Turn component conventions into rules a machine refuses — the linter configuration, the fixtures that prove each rule still fires, and the honest list of what stays prose. Use when a codebase has conventions nobody enforces, when a review keeps reporting the same defect, or when a repository has no linter at all. Not for reviewing a component, which is frontend:review-react-component; not for the general case of turning one finding into a rule, which is craft:rule-to-lint.
---

A convention nobody enforces is a convention an agent drops first under task pressure. This skill
installs the mechanical third of a component checklist — roughly 45 of 144 criteria, on the
measurement this domain was built from.

Measured on 2026-12-17: given ten rules and a repository with no linter, an agent produced a
working configuration, three house rules where nothing off the shelf existed, twenty-one fixtures,
and a harness that fails CI when a rule stops firing — unaided. So this skill does not teach any
of that. It **requires** it, and it carries the five things that run went without.

## 1. The linter is the repository's, not yours

Read `package.json` and the existing configuration before choosing anything. A repository on
oxlint gets `.oxlintrc.json`; one on ESLint gets a flat config.

Where there is neither, **the rules decide, and you say which one did it.** Count how many of the
criteria have a published rule in each candidate and how many you would have to write by hand:
a tool that leaves two criteria as prose loses to one that can express them, because prose is
exactly what this skill exists to shrink. State that count in the report — the choice is yours to
make and somebody else's to overturn, and they can only overturn a reason.

Type-aware rules are usually off by default and their absence is silent: on oxlint,
`options.typeAware` plus `oxlint-tsgolint`; without them half the TypeScript rules do nothing at
all, with no warning.

## 2. Every rule is proved by watching it refuse

**A check that has never failed is indistinguishable from a check that does nothing.** So the
deliverable is not the configuration — it is the configuration plus the fixtures that make each
rule fire, and a script that fails when one stops.

- **one fixture per obligation, not per rule.** Several criteria collapse onto one rule id — a
  single `no-restricted-imports` can carry the Base UI ban, the router ban and the store ban at
  once — so a fixture per rule leaves a harness that passes while most of what it is meant to hold
  is broken. Count the obligations, and have one guard for each;
- **fixtures that must trip nothing**, so a rule cannot pass by over-reaching;
- **the fixtures are linted by the configuration that ships**, not a copy of it. A copy proves a
  configuration nobody runs. Export the rule set as a function of the root path and have both the
  real config and the fixture config call it;
- **the fixture tree mirrors the source tree.** A path-scoped rule only fires at a matching path,
  so a flat folder of fixtures proves nothing about `src/ui/**`: the fixture for that zone lives at
  `<fixtures>/src/ui/…` and is linted from its own root;
- the comparison runs **both ways** — a rule that goes quiet, gets renamed or is downgraded to a
  warning fails the build, naming itself;
- the script runs in CI **even when the lint job is red**, so "the code broke a rule" and "a rule
  stopped working" are different failures.

This is not optional and it is not expensive: the measured run produced all of it without being
asked. What makes it necessary is the opposite case — four guards in one of these repositories
were found passing while looking at nothing at all.

**When the linter genuinely cannot be run** — no dependencies, no network — the fixtures and the
harness are still written, and the configuration is labelled for what it is: *not yet observed
refusing anything*, at the top of the list of what it enforces. Then say the exact command whoever
installs it must run first, and name the two or three options you are least sure of, so the first
real run confirms or refutes them by name instead of failing as a surprise. An unverified
proof-of-verification is worth having and is not worth claiming.

## 3. Two configuration blocks for the same files replace each other

Two incidents, two linters, the same shape. A second override matching the same paths and setting
the same rule **does not merge its options** — it replaces them, silently, with the lint run
green. One of these repositories gave a package an extra import restriction and switched that
whole domain's wall off; the measured run hit it setting a Base UI exemption for `ui/` on top of a
global deny-list.

So: a block that needs its own options carries the **complete** set, duplication included, and a
**fixture pair** — one file that must trip, one that must not — stands guard over the exemption.

Related and as quiet: **path-based zones resolve against the working directory**, so running the
linter from a subdirectory enforces nothing. Pin the root, and let a fixture catch it.

## 4. A warning is an abandoned rule

- Warnings fail the build: `--deny-warnings`, `--max-warnings 0`, whatever the tool calls it.
- Unused disable directives fail too (`--report-unused-disable-directives`). A directive left
  behind is a rule somebody turned off once and nobody turned back on.
- It runs in **pre-commit and in CI**, not one or the other. Pre-commit is where it is cheap; CI is
  where it cannot be skipped.
- **The agent never switches a rule off to make its work pass.** If a rule blocks something it
  believes is correct, it stops and says so — see `craft:builder-contract`.

## 5. Never baseline the existing violations

The adoption is tempting to make green today: a suppression file, a narrowed glob, a wall of
`disable` comments. That makes CI pass and the rules decorative, which is the condition the
repository was already in.

Leave the build red, and report the violations as work: **which rule, how many files, which of
them are one-line fixes.** Fixing them is a separate change, in priority order, each step green
before the next — never a big bang. The one legitimate narrowing is a **ratchet**: a count that
may go down and never up, with the number in the script rather than in prose, because a
hand-written number rots.

A ratchet needs a real count, which needs a real run. Where you cannot produce one, ship the
mechanism **unseeded and refusing**, with the command that seeds it — a ceiling you derived by
reading is the hand-written rotting number the rule exists against, wearing a script's clothes.

## 6. Write down what stays prose

Not every criterion has a mechanical form. When the configuration is in place, the conventions
document gets two lists: **what the linter now enforces**, rule by rule, and **what is still only
prose**. The second list is the point — a reader can see which sentences are load-bearing and
which are hope, and the next person to mechanise one knows where to look.

Then report: which criteria became rules, which stayed prose, what the fixtures prove, and which
of the five traps above applies to this configuration.

## What makes an adoption fail

- **A configuration with no fixtures**, which is a document in another file format.
- **A rule asserted to work because the tool exited zero** on a codebase that may contain nothing
  it forbids.
- **An exemption added as a second block**, taking the first block's options with it.
- **A suppression file**, which converts a red build into a permanently ignored one.
- **A warning tolerated**, which is the same thing one step earlier.
