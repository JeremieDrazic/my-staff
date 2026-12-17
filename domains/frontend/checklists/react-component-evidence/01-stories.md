# Stories — one per state, and the story as the test

Every `ui/` and `patterns/` component has stories. A business component has them at least for its
presentational half, with data mocked through args or MSW.

- [ ] **P0** CSF3, typed — `Meta<typeof Button>`, `StoryObj` — with `args` the controls can drive.
- [ ] **P0** **One story per significant state**: each variant, each size, disabled, loading,
      error, empty, long content, right-to-left, dark mode. The three dull ones are what earn the
      gallery its keep — somebody sees the empty state the week a number is mistyped.
- [ ] **P0** The **component tests are `play` functions on the stories**, written with
      `storybook/test` (`expect`, `userEvent`, `within`, `fn()` for callbacks). The stories *are*
      the cases; there is no parallel `.test.tsx` repeating them.
- [ ] **P0** They run in CI in a real browser — Storybook's Vitest addon in browser mode, or the
      test runner, depending on the repository's version.
- [ ] **P0** The accessibility addon is on at `a11y: { test: 'error' }`: **zero axe violations on
      every story**. An exception is disabled rule by rule, with a reason.
- [ ] **P1** A "Playground" story with every control, plus **composition stories** showing the
      component where it is actually used.
- [ ] **P1** Keyboard interactions are exercised in `play` — Tab, arrows, Escape, focus returning
      — not only clicks.
- [ ] **P1** Theme, locale and direction come from global decorators in the toolbar, not from
      setup copied into each story.
- [ ] **P2** Visual regression on the stories — Chromatic, or Playwright screenshots.

## Anti-patterns

- Stories for the happy path only, which is the one state nobody needed to see.
- A story asserting what it already draws: "the button shows the word it was given".
- An a11y exception turned off globally rather than rule by rule.
