# Field notes — commander

Every criterion in this domain's checklists traces back to one of two things: a real incident, or
a check a machine can run. Anything else is speculation, and a checklist of speculations gets
ignored.

Newest first.

## 2026-12-22 — offered the choice, it checked all seventy-seven

**What happened.** This domain exists to test whether the repository's format survives a subject
that is not code. The first measurement was a planted Commander list — six faults verified against
Scryfall before the fixture was built, two traps, and every interaction card deliberately removed —
handed to a fresh agent with no skill, told that card lookups were available and **optional**.

It chose to look, and checked every one of the 77 distinct cards plus the full banned list. Its
reason is the whole finding: *"legality and colour identity are exactly the kind of thing I'd
otherwise get wrong from memory."* On the fault designed to be missed — a land whose colour identity
is red because of a pip inside its activation cost — it said afterwards that it *"could easily have
waved it through."*

Six of six found, both traps avoided, the entire structural half reached unaided, and five faults
nobody planted, including a fetchland searching for two basic types the deck does not run. It then
noticed that the five problem cards sat after the mana-value-sorted block and inferred that they
had been pasted in from another list — which is exactly how the fixture was built.

**What it got wrong.** It invented a severity scale and gave no verdict, which is now five
baselines on five different kinds of artefact. It never asked what the deck was for — no bracket,
no budget, no stated intention — and recommended sixteen cards including several worth more than
the rest of the list, flagging only afterwards that it had never asked. And **its own batch lookup
silently dropped three cards** to an apostrophe-handling bug, caught only because a later step
happened to need one of them.

**What came out of it.** `review-a-commander-deck`, carrying four things and not the two halves it
got right: ask the bracket, the budget and the intention *before* reviewing; reconcile what a lookup
returned against what was sent, because 74 of 77 reads as complete; never restate the bracket
vocabulary, which is an official beta revised twice in fourteen months and most recently eight days
before this note; and say whose judgement a structural finding is.

**What this domain does not have.** The house positions — how much interaction is too little, how
many win conditions, what "close" means. Those are opinions with an owner and they have not been
written down. A checklist of numbers invented to fill the gap would be the failure
`craft:delegate-a-task` names: a default beside a doubt, taken as a decision. So the skill declares
no checklist and says the judgement is a person's until a person decides it.

**The case for a tool, narrower than it looks.** The agent wanted to check and did. What it could
not do reliably was *marshal* the check: two ad-hoc scripts, one silent data loss. A Scryfall MCP
is not what makes an agent verify — this run proves it verifies unprompted. It is what makes the
verification uniform, reconciled and cheap enough to run on every list.

## 2026-12-22 — three more measurements, and the same shape every time

**What happened.** Two more baselines, both with no card data and no network, and both graded
against the real sources afterwards.

**Building a deck.** Asked for a hundred cards from memory, an agent produced exactly 100, counted
them with a script, checked its own duplicates and reconciled its category subtotals. All 91
distinct names were then put through Scryfall: **91 real, 91 legal, 91 inside the colour
identity.** Nothing invented. It excluded the right banned cards from recall and said that recall
was *"the single most likely place this list is wrong, because the banned list changes and my
knowledge has a cutoff."*

Then, unprompted, in the deck's own notes: *"Note the one blind spot: Bloom Tender is a Human, so
it can never be hit by this ability."* Bloom Tender is `Creature — Elf Druid`. False, volunteered,
and offered in the register that reads as expertise. The cause is in the type lines: **Kinnan is
`Legendary Creature — Human Druid`**, both are Druids, and the attribute bled from the commander
onto a card beside it. It named four doubts of its own; three were unfounded and the one confident
claim was the false one.

**Reviewing a mana base.** The strongest baseline measured anywhere in this repository. A Monte
Carlo of 300,000 shuffles over a solver enumerating land-play orders and accelerant lines,
cross-checked at 200,000 on an independent seed agreeing to 0.001, bracketed between a pessimistic
and a generous check, with exact hypergeometric for the distributions. It **rejected the published
guideline table it half-remembered** and computed the quantity itself. It answered the turn the
player named rather than a general standard, gave a range instead of a figure, separated its
model's correctness from its correspondence to reality, and settled the question with a
**counterfactual** — replacing five lands gives 24.6%, eight gives 24.5%, so the lands are not the
bottleneck and fixing them barely helps. It proved that rather than asserting it.

**The shape, now measured five times in this domain.** Facts it looks up: right. Facts it recalls:
right, and it cannot know. **Reasoning it volunteers about card text: wrong, and offered as
help.** The mana base run named its own version of this precisely — *"I hand-built the per-land
colour table from memory, which is the weakest link in the chain"* — and a simulation is exactly as
good as the table under it, with nothing in the output looking different when the table is wrong.

**What came out of it.** `build-a-commander-deck` and `review-a-manabase`, each carrying the input
discipline and the stopping question and almost nothing else. And a correction to this
repository's own tooling claim: `manabase_odds` answers a single-colour hypergeometric, and the
baseline built a solver. The honest division is the tool for the floor and the agent's own model
for the real, compound question — which is the opposite of the story this domain started with.

**`replace-a-card` was not written.** A swap is one slot of a build, so it is a trigger on
`build-a-commander-deck` rather than a skill of its own. Writing a separate one would have meant
shipping an unmeasured skill to satisfy a list.
