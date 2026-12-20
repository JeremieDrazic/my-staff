---
name: release-notes
description: Draft the release notes for the current branch from its commits. Use before tagging a release, or when a changelog entry is missing.
user-invocable: true
argument-hint: "[since-tag]"
model: sonnet
allowed-tools: Bash(git log:*), Read
---

Release notes are read by people deciding whether to upgrade. They say what changed for them,
not what changed in the code.

## Procedure

1. The commits since the last tag are: !`git log --oneline $(git describe --tags --abbrev=0)..HEAD`
2. Group them by what a reader cares about: fixed, added, changed, removed.
3. Drop anything that does not change behaviour — a refactor, a test, a bump with no effect.
4. Read the template at ${CLAUDE_PLUGIN_ROOT}/references/template.md and follow its headings.
5. Anything that breaks a published interface goes first, with the migration step.
