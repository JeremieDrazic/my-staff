# The loop — what happens to a drift once it is named

A drift caught by a person, and nothing else, will be caught by a person again. The loop is what
stops that, and it closes **in the same change** — not in a backlog item.

- [ ] **A machine could have caught it → the rule goes in now**, in the same pull request as the
      fix. A rule deferred is a rule that arrives after the third occurrence, or never. See
      `craft:rule-to-lint`.
- [ ] **A machine could not → the incident is written down**, with the date, what happened, why
      nothing caught it, and what came out of it. That is what makes the next criterion traceable
      to something real rather than to an opinion.
- [ ] **Either way, the family is named.** The taxonomy is only useful if it is kept — a drift
      filed under no family is a drift nobody can count.
- [ ] **The reviewer's report says which of the two happened**, including when a rule was
      mechanisable and was not written. "Caught by a person, mechanisable, rule not added" is a
      legitimate line, with its reason; silence is not.

## Why in the same change

A review pass is expensive. **Each run has to make the next one less necessary**, or the cost
never comes down and the pass becomes the step nobody runs. A rule written while the finding is
fresh costs minutes; the same rule written later costs re-deriving why it mattered — and by then
the instance that proved it has been fixed and is no longer visible.

## What this is not

It is not a mandate to turn every finding into a rule. Most findings are judgement, and a rule
written for a judgement call produces false positives that get it switched off, which is worse than
no rule. The test is the one in `craft:reviewer-contract`: **would a linter, a formatter or the
type checker decide it?** If yes, it is a missing rule. If no, it is an incident.

## Anti-patterns

- A finding fixed, with the gap it came through left open.
- A rule written for a judgement call, then disabled file by file until it means nothing.
- A list of families nobody updates, which stops being a measurement and becomes decoration.
