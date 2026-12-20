# Conventions

- Migrations live in `migrations/`, numbered, never edited once merged.
- Every destructive change ships with its rollback in the same file.
- `pnpm verify` is what CI runs: typecheck, lint, tests, migration dry-run.
