---
name: check-migration-safety
description: Audit a database migration for the changes that take a lock or lose data. Use when a pull request adds or edits a migration file, before it is approved. Not for writing one — that is write-a-migration.
---

Migrations fail in production in two ways: they hold a lock long enough to time out requests, or
they drop something nothing told you was still read.

## Procedure

1. List every statement that rewrites a table or takes an exclusive lock.
2. For each, state the row count it runs against and the lock it takes, from the schema — not
   from the migration's own comments.
