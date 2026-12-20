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
- load-bearing → keep it, declare `compatibility: [claude-code]`, and let the derived build strip
  it. The value names the platforms whose material the **source** carries, not the platforms the
  skill runs on — a skill meant for four platforms still declares `claude-code` if it holds one
  Claude Code feature. The derived packages drop the key, because they no longer carry that
  material.

**This is a judgement per feature, not a rule.** One measured run put it better than this skill
first did: command injection is worth keeping behind a declaration, because deleting it costs a
tool call on the platform that already worked; the plugin-root variable is worth deleting outright,
because a relative path said in words is equal on Claude Code and better everywhere else. The same
advice points opposite ways for the two features it names in one breath. Decide each on what
deleting it costs the platform that already worked.

**Do not route a key through `metadata` to dodge the question.** `metadata` travels and is where
information the skill itself needs goes; putting `model` in it to avoid declaring `compatibility`
hides a Claude Code dependency somewhere nothing checks.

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

**A step that differs by platform is written as explicit alternatives in the source**, marked and
selected by the build — never rewritten by a pattern match. A measured run chose exactly that and
said why: the whole premise of a port is that these failures are silent, and a regex that rewrites
a step produces a silently wrong step the first time somebody rewords it. The cost is a source that
is less pleasant to read and that nothing installs directly, including on the platform it came
from. Pay it.

**The build refuses rather than warns.** It refuses undeclared Claude-Code-only material, it
refuses a feature that survived into a package where it does nothing, and it refuses a target with
no alternative written for it — because a step that silently vanishes from one package is the
failure this whole skill is about. That same run reported writing those refusals, and testing that
they fire, as something it would not have done unaided.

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
is what documentation and this repository's own runs say; the only thing that settles a port is the
skill loading somewhere it did not before.

**An install does not have to leave the working directory.** Most agents take their home from the
environment, so an isolated one — `CODEX_HOME=./scratch/home`, a temporary `--config` — installs
and lists the skill without touching anything of the user's. One measured run reached Codex that
way and confirmed the skill was discovered; it is the only platform claim in this repository
verified outside Claude Code, and it cost two commands.

Then record it where platform claims live: in this repository, `docs/platform-matrix.md`, which
separates what was tried from what was only read about. Elsewhere, the header of the build script —
the place the claims actually act.

## What makes a port fail

- **A non-spec key left in**, which makes the upload fail with nothing useful to read.
- **Stripping a key that travels**, surrendering a constraint for no reason.
- **Rewriting the source to the weakest platform**, when declaring would have kept both.
- **A shell step with no degradation**, which on a platform without a shell produces an invented
  answer rather than a refusal.
- **Four copies**, which disagree within a month.
- **A platform claim with no date and no provenance.**
