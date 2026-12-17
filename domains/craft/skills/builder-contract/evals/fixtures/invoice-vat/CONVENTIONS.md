# Conventions

- Named exports only. No default exports anywhere.
- Money is always an integer number of cents. Never a float, never a string.
- Failures throw `AppError` from `src/errors.js`, with a machine-readable `code`.
- Tests sit next to the file they test, as `<name>.test.js`.
- No new dependencies without an ADR in `docs/adr/`.
