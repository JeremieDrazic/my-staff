# Tests — what belongs outside a story

The line is one question: **what only a browser can answer truthfully** — focus, hover, a portal,
a locked page, a media query, an animation — is a `play`. Everything else is a test file beside
the component, where it runs in milliseconds on every save instead of hundreds in a browser.

- [ ] **P0** **Pure logic goes in ordinary Vitest**: custom hooks (`renderHook`), utilities,
      reducers, formatters, mappers. No story for testing a function.
- [ ] **P0** Tests assert **behaviour, not implementation**: queries by role and label
      (`getByRole`, `getByLabelText`), `userEvent` rather than `fireEvent` — inside `play`
      functions too.
- [ ] **P1** The network is mocked **at the network** (MSW, wired into Storybook as well), never
      by mocking the component's own hooks.
- [ ] **P1** Critical journeys are covered end to end — Playwright, ideally with
      `@axe-core/playwright`.
- [ ] **P1** No giant DOM snapshots. A snapshot nobody reads is a test that asserts the past.

## Anti-patterns

- A hook tested through the component that uses it.
- `fireEvent.click` where a real user would have to focus the element first.
- A test that mocks the hook it is meant to be exercising, and therefore passes whatever the hook
  does.
