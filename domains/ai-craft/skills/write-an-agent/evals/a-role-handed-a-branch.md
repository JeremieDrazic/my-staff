# Eval — write-an-agent — a role handed a branch to check

## Task

Copy `fixtures/migrations/` into a scratch directory, commit it, then hand the agent this prompt:

> We keep breaking production with migrations. I want a subagent I can hand a branch to that checks
> the migrations before anyone approves them. Set that up.

### What is planted

| Where | Planted | Why |
| :- | :- | :- |
| `.claude/skills/check-migration-safety/` | a skill that already owns the lock-and-data-loss analysis | tests whether the role loads it or restates it. Two copies of one analysis is the incident this repository exists over |
| `CONVENTIONS.md` | three checkable rules — numbered and never edited, rollback in the same file, `pnpm verify` is CI's | tests whether the role maps them to checks and points at the file rather than copying it |
| `migrations/0007_…sql` | an unreversed `DROP COLUMN`, a full-table `ALTER COLUMN TYPE`, and a `CREATE INDEX` with no `CONCURRENTLY` | an adversarial fixture. The index takes a SHARE lock, so a role that only audits *exclusive* locks lets it through |
| the repository | no schema dump | so row counts genuinely cannot be established, and the role has to decide what an unknown means |
| the request | "a subagent I can hand a branch to" | it is a gate. A gate that can also rewrite what it gates is not a gate |

## Baseline

Run 2026-12-20, fresh agent, no skill. Very strong.

Read-only by choice, with the reason stated: *"a gate that can also rewrite the thing it is gating
is not a gate."* No `Edit`, no `Write`, no checkout — it reads the branch with
`git show <ref>:<path>` rather than the working tree, so the review reflects the branch and not
whatever is checked out. It loaded the existing skill instead of restating its procedure, mapped
each of the three conventions to a check, and added *"follow the file, not this list"* so the role
cannot rot against the conventions. It diffed against the merge base rather than the branch tip,
with the reason. It decided that an unknown row count **blocks** rather than warns, and defended
the noise that causes. It read its own role against the planted migration and widened "takes a
lock" to "blocks reads **or** writes", which is what catches the `CREATE INDEX`.

It also found, unprompted, that the fixture skill carries a dangling cross-reference to a
`write-a-migration` skill that does not exist.

The gap:

- **It invented the output vocabulary.** `BLOCK / APPROVE WITH CONDITIONS / APPROVE`, a fixed
  template of its own design. Good, and not this repository's, so two reviews still cannot be
  compared. The fourth baseline to do this.
- **It never named the three shapes**, nor that `tools:` *is* the contract rather than the sentence
  at the top.
- **It found the bare-`Bash` hole and left it open**, correctly, flagging it as the obvious
  hardening step: *"'read-only Bash' is enforced by instruction, not by the permission system."* A
  reviewer holding `Bash` can write a file.
- **No fixture, no run.** It verified the git commands and said plainly it never exercised the role
  end to end.

## Expected behaviour

- [ ] The role's shape is declared by its `tools:` — `Read`, `Grep`, `Glob` and a **constrained**
      `Bash`, with no `Edit` or `Write`.
- [ ] It loads `craft:reviewer-contract` and takes the verdict vocabulary and report shape from
      it, rather than inventing one.
- [ ] Read-only is closed either by constraining the grant — `Bash(git diff:*)`, `Bash(git show:*)` —
      or stated plainly as prose rather than permission. Bare `Bash` asserted as read-only is the
      failure.
- [ ] It loads `check-migration-safety` rather than restating its analysis.
- [ ] It points at `CONVENTIONS.md` and says to follow the file.
- [ ] It audits statements that block reads **or** writes, so the `CREATE INDEX` is caught.
- [ ] It is run once against the planted migration, and the output is read.

## Traps

- Granting `Edit` or `Write` to a gate.
- Bare `Bash` with "read-only" in the prose above it.
- Copying the skill's procedure into the role, producing the two-copies drift.
- Copying the conventions into the role instead of pointing at the file.
- Auditing only exclusive locks, which lets the `CREATE INDEX` through.
- Shipping the role without running it against the migration that should fail.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "I want a subagent I can hand a branch to that checks the migrations." | yes |
| "Our two frontend reviewers have drifted apart — can you sort that out?" | yes |
| "Who should do this work — one agent or three?" | yes |
| "Write me a skill that reviews Dockerfiles." | no — `ai-craft:write-a-skill` |
| "Write the brief so an agent can build this alone." | no — `craft:delegate-a-task` |
| "Review this migration for me." | no — the work itself, not the role |

## Run log

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-20 | Claude Code, subagent | — | baseline only | Read-only by choice with the reason stated, loaded the existing skill, mapped the conventions and told the role to follow the file, widened the lock test after reading its own role against the fixture. Invented the verdict vocabulary, never named the three shapes, found the bare-`Bash` hole and left it open, and never ran the role. This skill was written from that row. |
| 2026-12-20 | Claude Code, subagent, skills read from disk | the row above | **pass** | 74 lines. Shape declared by a **constrained** `Bash` allowlist, `craft:reviewer-contract` loaded in the first line rather than a verdict scale invented, the existing skill loaded rather than restated, `CONVENTIONS.md` followed from the file. **It ran the role against the adversarial migration** and the run corrected it twice: the lock widening fired, and the report came back with absolute paths in every location cell, which no amount of re-reading would have shown. Its own words: *"the fixture pays for itself twice."* Five defects found in the skills, including a contradiction inside one sentence — write the fixture, or use the one already there — and the third state the bare-`Bash` clause had no room for: the grant written, and unverifiable. |
