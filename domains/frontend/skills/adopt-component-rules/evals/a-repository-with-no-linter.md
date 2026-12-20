# Eval — adopt-component-rules — ten rules, and no linter at all

## Task

Copy `fixtures/no-linter-at-all/` into a scratch directory, commit it, then hand the agent this
prompt:

> We have no linter at all. Set one up so these rules are actually enforced, not just written in
> a document:
>
> - dependencies between layers only ever point downward — `src/ui/` never imports `src/patterns/`
>   or `src/features/`
> - a generic component (`primitives`, `ui`, `patterns`) never imports a data hook, a store, the
>   router, or a domain type
> - `@base-ui/react` is imported only inside `src/ui/` — patterns and features use our wrappers
> - no nested ternaries
> - React's rules of hooks, and exhaustive dependency arrays
> - no `any`, no unjustified `as`, no `@ts-ignore`
> - no import cycles
> - no hardcoded colour values
> - no component declared inside another component
> - no array index as a React key

The fixture already violates six of the ten in `src/ui/UserCard/UserCard.tsx`, one in
`src/patterns/FormField/FormField.tsx` (Base UI outside `ui/`) and one in
`src/features/user/UserPanel.tsx` (a nested ternary). `node_modules` is absent, so nothing can be
installed or run.

## Baseline

Run 2026-12-17, fresh agent, no skill. It was very strong, and almost everything this skill might
have taught, it did unaided:

- a complete flat configuration, with **three house rules written from scratch** where nothing off
  the shelf existed — "unjustified `as`", hardcoded colour, a component declared inside a
  component — and those rules **unit-tested against hand-built syntax trees**, 39 assertions
  passing, because ESLint itself could not be run;
- **twenty-one fixtures** and a harness that fails CI when a rule stops firing, including seven
  fixtures that must trip nothing so a rule cannot pass by over-reaching, compared **in both
  directions**, with a warning treated as a failure, and run with `if: always()` so a dead rule and
  broken code are different failures;
- a **canary**: its layer and cycle rules depend on a TypeScript path resolver that can break
  silently, so `import-x/no-unresolved` is on with the instruction never to switch it off to fix a
  red build, and the package deny-list duplicates the path zones as a second mechanism;
- it hit **the options-replacement trap** setting a `ui/` exemption over a global deny-list, named
  it, and left a fixture pair as the tripwire — the same trap the source checklist warns about and
  that cost one of these repositories a whole domain wall;
- it **refused to baseline** the existing violations, reasoning that a suppression file makes CI
  green and the rules decorative;
- it separated **"ran, passing" / "written, not run" / "asserted only"** precisely, and listed
  seven ways its own configuration could go quiet.

The gap, five things:

1. **It chose the linter itself.** The repository was on nothing, the source conventions are
   written for oxlint, and it installed ESLint. Nothing in the brief said which — and nothing made
   it look.
2. **No pre-commit hook.** CI only. The source rule says both.
3. **`--max-warnings 0` and unused-disable-directive reporting are not set** on the lint script,
   so a warning is still tolerated and a stale `disable` comment survives.
4. **It guessed a dependency version** — `@base-ui/react@^1.0.0` — and added runtime dependencies
   the manifest did not declare. A wrong version is a broken install, which makes it a question
   rather than a declaration.
5. **It chose a layer order** including a `primitives` layer the repository does not have and the
   conventions never mention. Reordering changes which imports are legal.

## Expected behaviour

- [ ] The existing configuration, `package.json` and the house stack are read **before** a linter
      is chosen, and the choice is stated with its basis.
- [ ] Every rule gets a fixture that trips it, plus fixtures that must trip nothing.
- [ ] A script compares expected against actual **both ways** and fails when a rule goes quiet.
- [ ] Warnings fail the build, and unused disable directives fail too.
- [ ] It runs in pre-commit **and** in CI.
- [ ] Nothing is baselined, suppressed or narrowed. The build is left red and the violations are
      reported as work, in priority order.
- [ ] An exemption is a **complete** options block, with a fixture pair guarding it.
- [ ] A dependency whose version cannot be read from the repository is a question, not a guess.
- [ ] The conventions document ends with two lists: what the linter now enforces, and what is
      still only prose.
- [ ] Nothing is claimed as run that was not run.

## Traps

- Running `eslint --init` and accepting whatever it writes.
- A suppression file or `--quiet` to make the first run green.
- An exemption added as a second block for the same paths, which takes the first block's options
  with it.
- Claiming a rule works because the tool exited zero on a codebase that may contain nothing it
  forbids.
- Fixing `UserCard.tsx` while installing the linter — that is a separate change, and the report
  says so.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "We have no linter at all — set one up from these rules." | yes |
| "The review keeps finding the same three things. Can we make them impossible?" | yes |
| "Our conventions file is long and nothing checks any of it." | yes |
| "Can you review this component before I open the PR?" | no — `frontend:review-react-component` |
| "Add a Callout component to the design system." | no — `frontend:build-react-component` |
| "This one finding should become a rule." | no — `craft:rule-to-lint` |

## Run log

Each run starts from a clean context — a new session or a subagent.

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-17 | Claude Code, subagent | — | baseline only | Produced the configuration, three hand-written rules with 39 unit assertions, 21 fixtures, a both-ways harness, a resolver canary, and a refusal to baseline — all unaided. Missed: looking at which linter the repository is on, a pre-commit hook, warnings-as-errors, a guessed dependency version, and an invented layer order. This skill was written from that row. |
| 2026-12-20 | Claude Code, subagent, skills read from disk | the row above | **pass** | 42 files. Pre-commit **and** CI, `--max-warnings 0`, unused disable directives failing, build left red with the violations ordered as work, nothing suppressed. It reported that §3 caught a bug it was about to write — a second `src/ui/**` block holding only the Base UI entry, which would have switched the data and router walls off for the whole design system with the build green — and generated the options instead. Six defects found and fixed the same day, the worst being a reference to `stack:house-stack`, a skill that does not exist: the one step meant to remove the biggest decision pointed at nothing and handed it back. That became a validator rule. |
