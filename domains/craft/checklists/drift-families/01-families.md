# The ten families

| Family | What it looks like | What is supposed to catch it |
| :- | :- | :- |
| **the wrong tool** | JavaScript where CSS would do, state where a derived value would do, an abstraction for a single use | a decision ladder, the effects rule, review |
| **reinvention** | a new component or utility beside one that already exists | duplication detection (jscpd), reference examples, review |
| **defensive noise** | a `catch` that swallows the error, `as`, `!`, `any`, fallbacks that hide a bug | type-aware lint, `no-explicit-any`, review |
| **dead code** | unused exports, the remains of an attempt, a comment restating the line under it | an unused-export detector (Knip), review |
| **tests that test nothing** | asserting the mock, or asserting what the story already draws | the test rules in review, service tests against a real database |
| **inconsistency** | a different pattern from the neighbouring file, for the same job | reference examples, review |
| **scope creep** | unrelated files modified, a refactor hidden inside a feature | a diff check on size and on files outside the brief |
| **forgotten states** | no loading, empty or error state | a story per state, review |
| **silent dependencies** | a package added with no decision behind it | an unused-dependency detector, a diff check |
| **crossed boundaries** | the ORM in the web app, business logic in a route | architecture walls in the linter |

## How to use the table

**The right-hand column is the whole point.** A family whose only catcher is "review" is a family
that depends on somebody being awake. Two of the ten are in that state — inconsistency and the
wrong tool — and both are answered by [reference examples](03-reference-examples.md) rather than by
more rules, because neither has a mechanical form.

When a review finds something, name the family and then read the column:

- **a machine should have caught it** → the rule is missing. It goes in, in the same change. See
  [04-loop.md](04-loop.md).
- **nothing mechanical can catch it** → the incident is written down, and the pattern that should
  have been copied is made easy to find.

## Anti-patterns

- Reporting an instance without naming the family, which loses the one piece of information that
  says where the gap is.
- A family with an empty catcher column, left empty.
- Treating "review" as a catcher. A person is the detector of last resort, not a mechanism.
