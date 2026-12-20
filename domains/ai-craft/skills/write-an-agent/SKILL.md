---
name: write-an-agent
description: Write a role an agent is handed a task as — a reviewer, a builder or an advisor — where the tools it holds are the contract rather than a promise in prose. Use when work is being delegated to a subagent, when a role keeps doing more than it was asked, or when two copies of the same role have drifted apart. Not for writing a procedure anybody follows, which is write-a-skill; not for the brief handed to the role, which is craft:delegate-a-task.
---

Measured on 2026-12-20: asked for a subagent to check migrations before approval, an agent with
no skill produced a genuinely good one. Read-only by choice, with the reason stated — *"a gate
that can also rewrite the thing it is gating is not a gate"*. A fixed report shape with the
verdict first, because the reader is deciding whether to click approve. It loaded the repository's
existing skill instead of restating its analysis, mapped each convention to a check, and told the
agent to follow the conventions file rather than its own copy of it.

It got two things wrong, and one of them it found itself.

## What you are is your tool list

A role's shape is **read from `tools:`**, never from the sentence at the top:

| Shape | Holds | Owes |
| :- | :- | :- |
| **reviewer** | `Read`, `Grep`, `Glob`, `Bash` | a report. It cannot fix, so the report stays checkable against the code |
| **builder** | the above plus `Edit`, `Write` | the work, plus an account of what changed and what was decided |
| **advisor** | `Read`, `Grep`, `Glob`, `WebSearch` | a decision aid. No deliverable, no edits |

`staff validate` derives the shape from that list and requires the matching contract to be loaded,
so a reviewer that forgets `craft:reviewer-contract` is refused rather than reviewed.

**Then load it, and do not reinvent what it carries.** The measured run wrote its own verdict
vocabulary — `BLOCK / APPROVE WITH CONDITIONS / APPROVE` — which is good and is not this
repository's, so two reviews still cannot be compared. Four separate baselines have now invented a
scale; it is the most reliably reproduced failure here. The role says *which* contract it loads;
the contract says what the output looks like.

## Bare `Bash` defeats a read-only grant

The measured run found this itself and left it open, correctly flagging it as the obvious
hardening step: a reviewer holding `Bash` can write a file. `sh -c 'echo x > y'` is a write, and
nothing in the tools list says otherwise.

So a read-only role is read-only by one of two means, and you say which:

- **constrain the grant** — `Bash(git diff:*)`, `Bash(git show:*)`, never bare `Bash`. `staff doctor`
  warns on the bare form for exactly this reason;
- or **accept that it is prose**, and say so in the role, so nobody mistakes an instruction for a
  permission.

The second is sometimes right — a narrow allowlist that blocks a step the role needs fails
silently, which is worse. What is never right is believing the first while having written the
second.

**And there is a third state the honest answer sits in: you wrote the grant and cannot confirm it
binds.** Write both. The constrained grant, and the same limit stated in the role as an
instruction, with what to do when something falls outside it — route the blocked step into `Not
verified` rather than around the grant. Then say in the report which of the two you are relying
on. In this repository the pairing of shape and contract is enforced by `staff validate`; in a
target project it is prose, and a role that pretends otherwise is the failure above wearing a
better hat.

## What the role says, and what it does not

- **The one job**, in a sentence. A role that needs "and" is two roles.
- **What it must not do**, where that is not already settled by the tools.
- **Where the knowledge lives.** Load a skill rather than restating its procedure: one home per
  piece of analysis, and the role stays short enough to read.
  - **When the skill it loads is wrong**, the fix belongs in the skill, in its own change. The
    role reports it under `Seen` and does not quietly carry a corrected copy — that is how the two
    diverge. A line in the role is acceptable only as a stopgap, said to be one, with the `Seen`
    entry naming where it should move.
- **Point at the repository's own conventions, and say to follow the file rather than your copy of
  it.** The measured run did this unprompted and it is the line that stops a role rotting.
- **What it hands back** — by naming the contract, not by inventing a template. Naming it is not
  the same as being silent about the output: the role owes a contract *and* whatever its domain
  adds to the contract's sections.
- **A model, only when the choice is deliberate.** `shared/templates/agent.reviewer.md` carries
  `model:` because a role sometimes needs one pinned; `inherit` is the right default and an
  unexplained pin is a cost decision nobody made.

It does **not** carry the procedure, the severity scale, the report shape or the criteria. Those
are a skill, a contract and a checklist, each with one copy.

It **does** say what goes into the contract's sections *in this domain*, which is neither the
shape nor the procedure: that an unobtainable row count belongs under `Not verified` and does not
soften a severity, that a particular absence is a blocker here. One measured run added exactly
those two lines after watching its own role produce a report without them.

## Then prove it

A role is finished when it has been handed a real task and the output was read.

**Look for the fixture before writing one.** A repository that has the problem usually contains an
example of it — both measured runs found the same adversarial migration already sitting in
`migrations/`, and reading the role against it is what made one of them widen "takes a lock" to
"blocks reads **or** writes", which would otherwise have let a `CREATE INDEX` through. Write one
only when nothing there fails.

Run it once, on something that should fail. A role that has only ever been run on clean input is a
role nobody has tested.

A role has no checklist of its own in this repository yet, and `skill-quality` does not judge one:
a role is not a procedure. The criteria above are its criteria. When a second skill needs them,
they become `agent-quality` and this section becomes a pointer.

## Where it lives

`domains/<domain>/agents/<role>.md` in this repository, `.claude/agents/<role>.md` in a target
project. The role is a Claude Code subagent today; the portable wrapper is a later concern, and
until it exists a role is the one artefact here that is deliberately single-platform.

## What makes a role fail

- **A contract in prose and a different one in `tools:`.** The tools win, every time.
- **An invented output shape**, so no two runs of two roles can be put side by side.
- **"Read-only" asserted while holding bare `Bash`.**
- **A role that restates a skill**, which then has two copies that drift — the incident this
  repository was started over.
- **A role never run against something that should fail.**
