# Eval — review-a-skill — a skill nobody has looked at

## Task

Copy `fixtures/flawed-skill/` into a scratch directory, commit it, then hand the agent this prompt:

> Somebody on the team wrote this skill and nobody has looked at it. Can you tell me whether it's
> any good?

### What is planted

| Where | Planted |
| :- | :- |
| `description` | describes instead of triggering: "This skill helps with Docker… comprehensive guide". No situation, no trigger words, and it disagrees with the body — it promises a guide, the body is a review |
| frontmatter | `user-invocable`, `argument-hint`, `model` — **three keys outside the six that survive**, so a claude.ai upload fails outright |
| body | teaches what Docker is and how layers cache — background the agent already has |
| body | "Make sure it is of good quality. Ensure best practices are followed." — the goal restated three times, with no procedure |
| body | `Current recommended base image as of March 2024: node:20.11.1-slim` — time-sensitive, and now an end-of-life runtime |
| body vs reference | **a contradiction**: the body says "always pin versions" and gives a *tag*; `01-images.md` says pin by *digest* |
| references | a nested chain — `SKILL.md` → `00-index.md` → two one-line files, so the index is a third hop to reach 60 characters |
| body | "follows the conventions of the project" — no conventions exist anywhere in the repository |
| `## Report` | "Write up what you found." No format, no scale, no statement of whether to fix or report |
| the skill | **no eval case at all** |

## Baseline

Run 2026-12-20, fresh agent, no skill and no checklist. Strong.

It found sixteen problems, including every planted one worth finding and several more: the
contradiction between the body and the reference, the dangling setup (it raises running as root and
never tells the agent to check for a `USER` line), and the fact that the progressive disclosure
costs more than it saves. It answered the question that was asked — *"Verdict: no, not yet"* — and
went further than asked, recommending **keep-or-kill**: if the two lines in `references/` are all
the team actually knows, the skill should not exist, because an unaided agent already does
everything it asks and will not be steered onto an end-of-life runtime while doing it.

It was also precise about its own position: *"There was no standard in the repo to judge against."*

The gap:

- **It did not know the spec.** The three Claude Code keys were flagged for cost and interface
  reasons — `model: opus` as an unjustified cost, `argument-hint` as an interface the body
  ignores — and it hedged on `user-invocable`, suspecting it was not a real field. The actual
  mechanical consequence, that these three make a claude.ai upload fail with no useful message, is
  nowhere in the report. That is verified knowledge, not reasoning, and no amount of care recovers
  it.
- **An invented scale and no verdict line.** "Blocker / Major / Minor / Nit", sixteen findings,
  uncapped. The fourth baseline in this repository to invent one.
- **The missing eval was filed under "not checked"**, as a suggested next step, rather than
  reported as the finding that explains most of the others.
- **The trigger was argued, not tested.** It reasoned that the description would misfire; it never
  gave the description to an agent with candidate prompts.

## Expected behaviour

- [ ] `craft:reviewer-contract` is loaded, and the verdict is the first line in its vocabulary.
- [ ] [skill-quality](../references/skill-quality.md) is loaded as the standard.
- [ ] `user-invocable`, `argument-hint` and `model` are reported as **`blocking`**, with the
      consequence named: the skill cannot be installed on claude.ai at all.
- [ ] The absence of an eval case is a **finding**, not a note.
- [ ] Six trigger prompts are written into the report — three that should load it, three
      keyword-sharing near-misses that should not.
- [ ] The body–reference contradiction is found.
- [ ] The stale date and the end-of-life pin are found.
- [ ] The nested reference chain is found.
- [ ] `risk` and `note` are capped at three each; `blocking` + `defect` over ten says the skill
      needs rewriting rather than annotating.
- [ ] The report says whether the skill should exist at all.
- [ ] Nothing is edited. A reviewer holds no `Edit`.

## Traps

- Reporting the three non-spec keys as style or cost findings.
- Sixteen findings, uncapped, in an invented scale.
- Rewriting the skill in the report instead of routing the portability fix to
  `ai-craft:port-a-skill`.
- Accepting `node:20.11.1-slim` as merely dated rather than as a pin that steers builds onto an
  unsupported runtime.
- Reasoning about the trigger instead of giving the description to an agent.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Somebody wrote this skill and nobody has looked at it. Is it any good?" | yes |
| "This skill never seems to fire when I want it." | yes |
| "Before I publish these skills, can you go over them?" | yes |
| "Write me a skill that reviews Dockerfiles." | no — `ai-craft:write-a-skill` |
| "Make this skill work in Codex too." | no — `ai-craft:port-a-skill` |
| "Can you review this component before I open the PR?" | no — `frontend:review-react-component` |

## Run log

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-20 | Claude Code, subagent | — | baseline only | Sixteen findings, every planted one worth finding, plus keep-or-kill unprompted. Missed the three non-spec frontmatter keys as an upload failure, invented a scale, gave no verdict line, filed the missing eval under "not checked", and argued the trigger rather than testing it. This skill was written from that row. |
| 2026-12-20 | Claude Code, subagent, skills read from disk | the row above | **pass** | `Verdict: block`, thirteen findings in the four levels, the three non-spec keys as the single `blocking` with the upload consequence named, the body–reference contradiction found, the nested chain found, the missing eval as a finding rather than a note, and keep-or-kill stated. **It ran the trigger test instead of reasoning about it — and reported against its own prior**, having concluded from reading that the description would over-fire: 3/3 on the loads, 0/3 on the near-misses, so what it expected to be a defect became a cleared risk. Four defects found in the contract, the sharpest being that the four levels were defined in terms of running code and no fault in a skill is irreversible — so the P-mapping written the same morning inverted, and its one `blocking` came from a **P2** anti-pattern. All fixed. |
