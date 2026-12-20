---
name: port-a-skill
description: Make a skill that works in one agent work in the others — which frontmatter keys survive, which body features silently do nothing, and what each one degrades to. Use when a skill has to run on claude.ai, Codex or ChatGPT as well, when an upload is rejected, or when a step quietly does nothing on another platform. Not for writing the skill, which is write-a-skill; not for auditing one, which is review-a-skill.
metadata:
  checklists:
    - skill-quality
---

Measured on 2026-12-20: asked to make a Claude Code skill work elsewhere, an agent with no skill
found all three things that break, built one source with a derived package per platform, and found
two real bugs nobody had planted — an `allowed-tools` grant that did not cover a command the skill
actually runs, and a tagless repository silently producing zero commits. Its account of its own
confidence was better than most documentation: *"I tested none of the three platforms… every
platform claim is memory or guess."*

What it did not have was the one thing that is knowable: **which keys survive.** It said so —
*"claude.ai rejecting unknown frontmatter keys: I do not know. I stripped them defensively rather
than find out."* Stripping defensively reached the right answer and cost a real constraint on the
way.

## The six keys

Only these survive everywhere: `name`, `description`, `license`, `compatibility`, `metadata`,
`allowed-tools`.

**Any other key makes a claude.ai upload fail outright** — not a warning, not a partial import, and
not a message that names the key. `user-invocable`, `argument-hint`, `model`, `effort` and `hooks`
are Claude Code keys: correct there, fatal on upload.

Note what is *in* that list, because the measured run dropped two of them: `allowed-tools` travels,
so a read-only constraint does not have to be surrendered to be portable, and `metadata` travels,
which is where anything else you need goes.

Codex requires `name` and `description` and ignores the rest.

## Declaring beats stripping

The choice is not between portable and powerful. A skill that genuinely needs a Claude Code key
keeps it and **declares `compatibility`**, and the build step pays for it: `staff build claude-ai`
removes the non-spec keys, and refuses outright if the body uses a Claude-Code-only feature that
nothing declared.

So the question for each key is not "can I live without it" but **"is it load-bearing?"** —

- not load-bearing → delete it. `user-invocable` adds nothing in Claude Code, where a skill is
  already invocable, and costs the upload;
- load-bearing → keep it, declare `compatibility`, and let the derived build strip it.

The measured run rewrote the source to drop a Claude Code feature everywhere, and named that as the
decision most likely to matter: the skill became one step slower on the platform it was already
working on. Declaring would have kept both.

## What the body does, platform by platform

Two features do nothing outside Claude Code, and neither fails loudly:

- command injection, written `` !`cmd` `` <!-- example-only -->
- the plugin-root variable `${CLAUDE_PLUGIN_ROOT}` <!-- example-only -->

The skill loads, the step runs, the substitution does not happen. Nothing reports it.

| Feature | Claude Code | Codex | claude.ai | ChatGPT |
| :- | :- | :- | :- | :- |
| runs shell commands | yes | yes | no | no |
| reads a sibling `references/` file | yes | yes | yes, the folder is uploaded | no — inline it |
| command injection | yes | no | no | no |
| plugin-root variable | yes | no | no | no |

So a step that reaches for a shell needs a **degradation**, written into the step itself: run the
command where there is a shell, and ask for its output where there is not. "Never invent the
output" belongs in the same sentence, because the failure otherwise is a plausible answer rather
than an error.

## Derive, never fork

One source, and every platform package generated from it. Four hand-maintained copies is the
two-copies drift this repository was started over, and the measured run reached one-source-plus-a-
build unaided and said the machinery pays off at the second skill.

In this repository that build is `staff build <target>`; elsewhere it is a script that lives beside
the source. Either way the derived files are generated and say so, and nothing edits them by hand.

## Say how you know, and when

A platform claim has a shelf life, and the measured run was the only honest thing in its own
report: it named its knowledge cutoff against the current date and marked its shakiest claim a
guess.

So every platform statement carries **how it was established** — verified on this machine, read in
the documentation, or remembered — **and the date**. `docs/platform-matrix.md` is built that way on
purpose: it says what was tried and what was only read about, because a README that promises an
untested upload costs more than one that promises nothing.

## Before calling it ported

Run the portability section of [skill-quality](references/skill-quality.md) over the result, and
then install it, on at least one platform other than the one it already worked on. The matrix above
is what the documentation and this repository's own runs say; the only thing that settles a port is
the skill loading somewhere it did not before.

## What makes a port fail

- **A non-spec key left in**, which makes the upload fail with nothing useful to read.
- **Stripping a key that travels**, surrendering a constraint for no reason.
- **Rewriting the source to the weakest platform**, when declaring would have kept both.
- **A shell step with no degradation**, which on a platform without a shell produces an invented
  answer rather than a refusal.
- **Four copies**, which disagree within a month.
- **A platform claim with no date and no provenance.**
