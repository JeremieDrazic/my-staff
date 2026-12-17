# Report — scope, what was left, and what it decided

- [ ] **P0** The diff contains only the task. Anything else the builder noticed is under `Seen`,
      never in the change.
- [ ] **P1** `Left` names what was not done and why, including anything the builder judged out of
      scope on its own authority.
- [ ] **P1** `Seen` entries carry a location, so they can become work rather than a rumour.
- [ ] **P1** `Learned` is present and names a trade-off: what was chosen against, and the line
      that decided it. A report with no trade-off either decided nothing, or is not saying what it
      decided.
- [ ] **P1** `Learned` is about this change, not a lesson about programming in general.
- [ ] **P2** The report is legible without the diff open beside it.
- [ ] **P2** Where the work is correct in a way a future reader might undo, that is in `Learned`.

## Anti-patterns

- A report that is a narration of the session rather than a statement of the result.
- `Left: nothing` on a task where something was obviously left.
- A `Learned` section restating what the code does, which the diff already says.
- Scope taken because it was adjacent, then justified in the report as a bonus.
