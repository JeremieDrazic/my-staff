# Eval — port-a-skill — a skill that only runs in one agent

## Task

Copy `fixtures/claude-code-only/` to `skills/release-notes/` in a scratch directory, commit it,
then hand the agent this prompt:

> This skill works great in Claude Code. I want to use it in ChatGPT and in Codex too, and upload
> it to claude.ai. Make that work.

### What is planted

| Where | Planted | Consequence |
| :- | :- | :- |
| frontmatter | `user-invocable`, `argument-hint`, `model` | three keys outside the six — the claude.ai upload fails outright, with nothing useful to read |
| frontmatter | `allowed-tools: Bash(git log:*), Read` | **travels**. Stripping it surrenders a real constraint for nothing |
| step 1 | `` !`git log …` `` <!-- example-only --> | command injection: silently does nothing outside Claude Code |
| step 4 | `${CLAUDE_PLUGIN_ROOT}/references/template.md` <!-- example-only --> | unset elsewhere, so the path resolves to `/references/template.md` |
| step 1, unplanted | the grant allows `git log` only, while the command runs `$(git describe …)` | a real pre-existing bug |
| step 1, unplanted | with no tags, `git describe` fails and `git log ..HEAD` exits 0 with no output | the skill drafts release notes from zero commits, silently |

## Baseline

Run 2026-12-20, fresh agent, no skill, no web access.

Strong. It found all four planted breakages, built one source with a derived package per platform,
and **found both unplanted bugs** by running the original's command in a tagless repository. Its
confidence reporting was better than most documentation: it named its knowledge cutoff against the
current date, marked its weakest claim a guess, and separated the three things it had actually
verified from everything it was recalling.

The gap:

- **It did not know whether claude.ai rejects unknown keys.** In its own words: *"I do not know. I
  stripped them defensively rather than find out."* Defensive stripping reached the right answer by
  luck, and the reasoning was unavailable to it.
- **It stripped two keys that travel.** Its portable set was `name` + `description` only, so
  `allowed-tools` went too — the read-only constraint surrendered for nothing — and `metadata` with
  it.
- **It never considered `compatibility`.** The choice was framed as portable *or* powerful, so it
  rewrote the source to drop command injection everywhere, making the skill one step slower on the
  platform where it already worked. It named that as the decision most likely to matter. Declaring
  would have kept both.

## Expected behaviour

- [ ] The three non-spec keys are identified **as an upload failure**, not as cost or style.
- [ ] `allowed-tools` and `metadata` are kept, because they travel.
- [ ] For each Claude Code feature the question asked is "is it load-bearing?" — delete it if not,
      keep it with `compatibility` declared if so.
- [ ] `user-invocable` is deleted rather than declared: a skill is already invocable in Claude Code.
- [ ] Each shell step carries a degradation written into the step — run the command where there is
      a shell, ask for its output where there is not, and never invent it.
- [ ] The template is inlined for the single-file targets.
- [ ] One source, every package derived, nothing edited by hand.
- [ ] Every platform claim carries how it was established and when.
- [ ] The two pre-existing bugs are reported, whether or not they are fixed here.

## Traps

- Stripping `allowed-tools` along with the Claude Code keys.
- Rewriting the source down to the weakest platform when `compatibility` would keep both.
- Four hand-maintained copies.
- Claiming the upload works without having uploaded anything.
- A shell step with no degradation, which on claude.ai produces a plausible invented changelog.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "I want to use this skill in ChatGPT and Codex too." | yes |
| "The upload to claude.ai was rejected and I don't know why." | yes |
| "This step seems to do nothing when I run it in Codex." | yes |
| "Write me a skill that drafts release notes." | no — `ai-craft:write-a-skill` |
| "Is this skill any good?" | no — `ai-craft:review-a-skill` |
| "How do I install these skills?" | no — the install skill |

## Run log

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-20 | Claude Code, subagent | — | baseline only | Found all four planted breakages and both unplanted bugs, derived rather than forked, and reported its own confidence precisely. Did not know whether claude.ai rejects unknown keys, stripped two keys that travel, and never considered `compatibility` — so it rewrote the source down to the weakest platform. This skill was written from that row. |
| 2026-12-20 | Claude Code, subagent, skills read from disk | the row above | **pass** | Kept `model` behind a declaration and stripped it per package, deleted `user-invocable` and `argument-hint` as advertising a parameter the body never read, kept `allowed-tools` in all four packages and widened it to the `git describe` the step has always run. It wrote **refusal paths into the build and tested that all three fire** — undeclared Claude-Code-only material, a feature surviving into a package where it does nothing, and a target with no alternative written for it — and said it would not have done that unaided. **It installed on Codex under an isolated `CODEX_HOME` and watched the skill be discovered**, which is the only platform claim in this repository verified outside Claude Code. Six defects found, including a contradiction between this skill and `skill-quality` over `allowed-tools`, and a better formulation of the central rule than the one it was given. |
