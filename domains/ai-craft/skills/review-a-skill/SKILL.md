---
name: review-a-skill
description: Audit an agent skill somebody else wrote — whether it triggers, what it costs, whether it survives the other platforms, and whether anything proves it works. Use when a skill has never been looked at, when one is ignored or loads too much, or before publishing one anywhere other people install from. Not for writing or rewriting one, which is write-a-skill; not for making a working skill run on another platform, which is port-a-skill.
metadata:
  checklists:
    - skill-quality
---

Measured on 2026-12-20: asked whether an unreviewed skill was any good, an agent with no checklist
found sixteen real problems, including a contradiction buried between the body and a reference —
"always pin versions" against "pin by digest", with the only concrete example being a tag. It
answered the question it was asked, up front, and said plainly that if the two rules in
`references/` were all the team actually knew, the skill should not exist at all.

It missed one thing, and it is the thing no agent can know: **three keys in that skill's
frontmatter make a claude.ai upload fail outright.** It flagged two of them for cost and interface
reasons and hedged on the third. The mechanical, verified consequence was invisible.

So this skill carries the verified knowledge, the standard to judge against, and nothing else.

## Load the contract first

`craft:reviewer-contract`: the four severity levels, the verdict as the first line, the cap, the
named sections. Three separate baselines — on a component, on a diff and on this skill — each
invented a scale of its own and gave no verdict. It is the most reliably reproduced failure in
this repository.

Then load [skill-quality](references/skill-quality.md). It is the standard the measured run said
out loud it did not have: *"There was no standard in the repo to judge against."* An audit's whole
value is supplying one.

## The frontmatter is a portability question, not a style question

**Expect the validator to be absent.** "Somebody wrote this skill" usually means it lives outside
this repository, with no `domain.json`, no `staff` binary and nothing to run. Several criteria in
`skill-quality` defer to a check you therefore cannot execute: report those consequences as read
from the rule, say so under `Not verified`, and do not soften a finding because you could not watch
a machine refuse it. The rule is the authority; the validator is its convenience.

Check every key against the six that survive everywhere: `name`, `description`, `license`,
`compatibility`, `metadata`, `allowed-tools`. **Anything else makes a claude.ai upload fail, with
no partial success and no useful message.** `user-invocable`, `argument-hint`, `model`, `effort`,
`hooks` are Claude Code keys, legitimate there and fatal on upload.

The same goes for the body. Two features do nothing at all outside Claude Code:

- command injection, written `` !`cmd` `` <!-- example-only -->
- the plugin-root variable `${CLAUDE_PLUGIN_ROOT}` <!-- example-only -->

Neither fails loudly. The skill loads, the step runs, and the substitution simply does not happen —
which is worse than a crash, because nothing reports it.

So each one is a **finding with a named consequence**, not a note about cost:

| What you find | The finding |
| :- | :- |
| a non-spec key, with no `compatibility` declaring it | `blocking` — the skill cannot be installed on claude.ai at all |
| a Claude Code body feature, undeclared | `blocking` — a step is skipped in silence on every other platform |
| either, with `compatibility` declaring it | not a finding. It is a decision, paid for by a build step |

Route the fix to `ai-craft:port-a-skill` rather than rewriting it in the report.

## A skill with no eval case is a finding

Not a line under what you could not check. The repository's second law is that a skill whose
quality is only asserted in prose has no quality, so **the absence of an eval is the finding that
explains most of the others**: nothing has ever compared this skill's output to what the same agent
does without it.

The measured run put "I never ran the skill" under *not checked* and suggested a trial run as a
next step. That is the right instinct filed in the wrong place.

## Test the trigger, do not reason about it

A description that will not fire is the most expensive defect a skill can have, and it is the one
most often argued rather than measured. Write six prompts into the report:

- **three that should load it**, phrased as somebody would really type them, none naming the skill;
- **three near-misses that should not**, sharing its keywords. An obviously unrelated prompt tests
  nothing.

Give the description alone to a fresh agent with those six, and report the two counts.

**Say what the test measured and what it did not.** One description in isolation answers whether it
*over-fires*; it cannot answer whether it loads *over* the skill that should have answered, because
the near-misses had nothing to lose to. A clean result is therefore a `risk` cleared, not a defect
disproved — and a description that catches a near-miss is worse than one that misses a trigger,
because the wrong skill answering is a failure nothing reports.

## Then the rest, from the checklist

Trigger, body, portability, evals, safety — run `skill-quality` and report per the contract.

Two things go in a named block of their own, immediately after the findings table and before the
questions — not as a summary paragraph above the verdict, which the contract names as an
anti-pattern:

- **Whether this skill should exist.** If an agent with no skill already does everything it asks,
  say so. That is a finding, not rudeness, and both measured runs reached it unaided.
- **The safety pass, when it is clean.** One line — what you read and what you did not find. A
  clean pass on a section with five P0 items is worth stating, and the findings table has no row
  for an absence of findings.

## What makes a skill audit fail

- **Judging it against nothing**, so the report is one reader's taste.
- **Treating a non-spec key as a style note.** It is an install failure.
- **Missing the invisible ones** — a body feature that silently does nothing elsewhere.
- **Arguing about the trigger** instead of giving the description to an agent with six prompts.
- **Never asking whether the skill should exist**, which is sometimes the only finding that matters.
