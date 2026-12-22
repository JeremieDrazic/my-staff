# Field notes — ai-craft

Every criterion in this domain's checklists traces back to one of two things: a real incident,
or a check a machine can run. Anything else is speculation, and a checklist of speculations gets
ignored.

Newest first.

## 2026-11-08 — the first real run: the gap was never coverage

**What happened.** `write-a-skill` was run for the first time, on a real request (a recurring
Dockerfile review pass), against a baseline: the same prompt given to a fresh agent with no
skill. The baseline produced a well-shaped skill — trigger-first description, spec-pure
frontmatter, long snippets already split into a reference. It found all four of the checks the
user asked for. What it got wrong was priority: it ranked the two findings the user cared about
9th and 10th of 12, missed one of the two credentials entirely, and wrote "also confirm a
`.dockerignore` exists" instead of looking.

**Why nothing caught it.** Nothing had ever been compared. The skill's seven steps were written
from what seemed worth saying, and progressive disclosure and description shape — two of them —
turn out to be things a capable agent already does unaided.

**What came out of it.** The baseline moved from the last step to the second and became P0 in
`04-evals.md`: run it first, and write only what closes the measured gap. The run also reshaped
the skill it produced — the second run spent no words teaching what the baseline already knew,
and spent them on enumeration, ranking and a fixed report shape instead.

## 2026-11-08 — a criterion that could be verified but not met

**What happened.** A step written during that run read "say with a line number which uid the
image runs as". It is observable, it is demanding, and it is impossible to satisfy on the file
the pass exists for: an image with no `USER` instruction has no line to cite. The skill shipped
with it and only the real run surfaced it.

**Why nothing caught it.** The rule in `02-body.md` asked for criteria that were checkable and
demanding. Both properties hold here. Neither implies the criterion can be met.

**What came out of it.** The third property, P0 in `02-body.md`: a criterion is tested against
the **failing** case, not only the passing one.

## 2026-11-08 — a skill that pointed at skills that did not exist

**What happened.** The same run had to write a `## When not to use this` section for a standalone
skill with no neighbours. The rule said to name the skill that owns the adjacent case. It
declined to invent names, on the grounds that a reader would try to load them, and named the
adjacent cases and the real tools instead — knowingly failing the criterion as written.

**Why nothing caught it.** The rule was written from a repository that already had a catalogue,
and assumed one.

**What came out of it.** The sanctioned escape, in `01-trigger.md` and step 3: name the case and
the tool that owns it. An invented skill name is worse than none.

## 2026-11-08 — the checklist nobody could have read in full

**What happened.** `skill-quality` was materialised into the skill as `references/skill-quality/`
— an index linking six section files. An agent reading a file reached from another referenced
file reads only part of it, so the checklist that gates every skill was unreadable by the agent
it gates. `staff sync` reproduced that shape into every skill declaring any checklist.

**Why nothing caught it.** The shape was chosen for selective loading, which is a real benefit,
and nothing measured whether the sections were reachable at all.

**What came out of it.** `staff sync` now generates one file per checklist, with the sections
joined and the index's list turned into in-page anchors. The unit of loading became the checklist
itself, so `staff validate` budgets it — and the remedy for an oversized one is a second
checklist, not more sections.

## 2026-10-31 — the same reviewer, twice, saying two different things

**What happened.** `frontend-reviewer.md` existed in two projects. Both started from the same
idea; within a few months they disagreed about what a component may receive as props. Neither
copy was wrong on its own terms, and nobody noticed, because nothing compared them.

**Why nothing caught it.** There was no single copy to compare against, and no mechanism that
would have made a second copy visible. The duplication was the normal way of working.

**What came out of it.** The rule that cross-domain material is reached **by skill name**, never
copied — and the one mechanism that is allowed to copy, `staff sync`, generates its copies and
the CI refuses a stale one. In `03-portability.md`.

## 2026-10-31 — a 600-line checklist loaded to review a button

**What happened.** A component checklist grew to around 600 lines and 9000 tokens. Every review
loaded all of it, including the sections about internationalisation and server rendering, to
look at a button with two props.

**Why nothing caught it.** Nothing measured the cost of a document before it was loaded.

**What came out of it.** The token budget in `staff validate` (refuse over ~5000, warn at 3500)
and the three levels of disclosure in `02-body.md`. The first answer — split the checklist by
section so a skill loads only what a diff touches — was withdrawn on 2026-11-08: the sections
were not reachable. A checklist is now budgeted whole, and an oversized one becomes two.

## 2026-12-20 — three baselines, and only one kind of gap

**What happened.** Three tasks were measured before writing the skills for them: audit an
unreviewed skill, write a role that gates migrations, and port a Claude Code skill to three other
platforms. All three unaided runs were strong.

The auditor found sixteen real problems, including a contradiction buried between a body and its
reference, and answered the question it was asked — *"Verdict: no, not yet"* — then went further
and recommended killing the skill outright if the two lines in `references/` were all the team
actually knew. The role-writer made its gate read-only by choice, with the reason stated, loaded
the repository's existing skill instead of restating it, and widened its own lock test after
reading the role against an adversarial fixture. The porter found all four planted breakages plus
two bugs nobody had planted, derived rather than forked, and reported its own confidence more
precisely than most documentation — naming its knowledge cutoff against the current date and
marking its weakest claim a guess.

**What they could not do, and it is one thing.** They did not know the facts. The auditor flagged
three Claude Code frontmatter keys for *cost* and *interface* reasons and hedged on a third,
never reaching the mechanical consequence: those keys make a claude.ai upload fail outright. The
porter said it plainly — *"claude.ai rejecting unknown frontmatter keys: I do not know. I stripped
them defensively rather than find out"* — and in stripping defensively surrendered two keys that
do travel, `allowed-tools` and `metadata`, losing a read-only constraint for nothing.

**Why nothing caught it.** Nothing had separated what an agent reasons from what an agent has to
be told. Judgement, structure and self-criticism were never the gap; a verified table of six keys
was, and no amount of care recovers a fact.

**What came out of it.** `review-a-skill`, `write-an-agent` and `port-a-skill`, each short, each
carrying the verified half and almost nothing else — plus `compatibility` as the answer to the
framing all three missed: a skill does not have to choose between portable and powerful. It
declares, and a build step pays.

One thing recurred across all three, as it has in `craft` and `frontend`: **every one of them
invented its own severity or verdict vocabulary.** Four baselines, four scales, four tasks. It is
the single most reliably reproduced failure measured in this repository, and it is why every role
and every review skill here loads a contract before it does anything else.

## 2026-12-20 — the validator cannot reach the thing it is cited as enforcing

**What happened.** `write-an-agent` passed its first real run. The role it produced was read-only
by a constrained grant, loaded the contract instead of inventing a verdict scale, loaded the
existing skill instead of restating it, and was **run against the adversarial migration already in
the repository** — which corrected it twice, once for the lock test and once for absolute paths in
every location cell that no re-reading would have surfaced.

Then it reported a gap that is not in a skill at all. `write-an-agent` cites `staff validate` as
the thing that enforces the shape-and-contract pairing — a reviewer that forgets
`craft:reviewer-contract` is refused. But `staff validate` walks this repository's own `domains/`
and takes no path, so **a role installed in a target project is unreachable by the validator the
skill names as its enforcement.** The pairing is mechanical here and prose everywhere a role is
actually used.

**Why nothing caught it.** Every skill was written and tested from inside this repository, where
the validator does reach. Nothing had been installed anywhere else and then checked.

**What came out of it, today.** The skill now says it: enforced here, prose in a target project,
and a role that pretends otherwise is the bare-`Bash` failure wearing a better hat. It also now
sanctions the third state that run was honestly in — the grant written and its binding
unverifiable — by requiring both the grant and the same limit stated as an instruction, plus a line
in the report saying which of the two is being relied on.

**What was owed, and is now paid.** `staff validate <path>` reads an installed tree instead of this
repository's `domains/`, loading each skill as a synthetic domain so every skill-level rule applies
unchanged, with a declared checklist satisfied by the copy that travelled in its `references/`.
Domain-level rules are skipped and the run says so. Watched refusing a planted skill on 2026-12-22:
name against directory, an upload-breaking key, a silent platform feature, a dead link and a
missing eval, all reported against the skill's own path.

Still prose, and still worth knowing: the shape-and-contract pairing for a **role** installed
elsewhere. `loadInstalled` reads skills, not `agents/*.md` — a role in a target project's
`.claude/agents/` is reachable by nothing. That is the next piece of the same debt.

## 2026-12-20 — "declare, don't strip" was a rule, and should have been a judgement

**What happened.** All three skills passed their first real runs. The auditor ran the trigger test
rather than reasoning about it and reported against its own prior. The role-writer ran its role
against the adversarial migration already in the repository and was corrected twice by what came
back. The porter kept a Claude Code key behind a declaration, wrote three refusal paths into its
build and tested that each one fires, and **installed the skill on Codex under an isolated
`CODEX_HOME`, watching it be discovered** — the first platform claim in this repository verified
anywhere other than Claude Code, at a cost of two commands.

Then the porter produced a better version of this domain's own rule. `port-a-skill` said: a key
that is load-bearing is kept and declared, rather than stripped. Its reply: *"'Declare, don't
strip' is not a blanket rule — it is per feature."* Command injection is worth keeping behind a
declaration, because deleting it costs a tool call on the platform that already worked. The
plugin-root variable is worth deleting outright, because a relative path said in words is equal on
Claude Code and better everywhere else. **The same advice pointed opposite ways for the two
features the skill names in one breath**, and nothing in it said to decide them separately.

**Why nothing caught it.** The rule was written from a baseline that had stripped everything, so
the correction pointed one way. Nobody had asked what the rule does to a feature where stripping is
the better answer.

**What came out of it.** The judgement is now per feature, in the run's own words, with the test
stated: decide each on what deleting it costs the platform that already worked. Plus the questions
the rule never answered — what value `compatibility` takes (the platforms whose material the
*source* carries, not the ones it runs on), whether derived packages keep it (no), and why routing
a key through `metadata` to dodge the declaration hides a dependency where nothing checks.

Two contradictions from the same report, both across files: `port-a-skill` said stripping
`allowed-tools` is a way ports fail, while `skill-quality` marked the key absent unless the skill
runs unattended — the rule is about not *adding* one, never about removing one, and it now says so.
And `craft:builder-contract` had nothing to say about a repository with **no** gates at all, where
three lines reading `no script` look like evasion; the run invented three gates of its own, called
that its most consequential unguided decision, and was right.
