---
name: review-a-commander-deck
description: Review a Commander decklist — what a script can decide about legality, and what only judgement can decide about whether the deck does anything. Use when somebody sends a list and asks what you think, before a deck is sleeved for a game night, or when a deck wins the early turns and loses the game. Not for building one from a commander upward, which is build-a-commander-deck; not for a 60-card format, where almost none of this transfers.
---

A Commander review has two halves that are nothing alike. One is arithmetic a machine settles —
exactly 100 cards, singleton, colour identity, the banlist. The other is whether the deck wins a
game, which no amount of card data answers.

Measured on 2026-12-22: given a planted list and told card lookups were optional, an agent checked
**all 77 distinct cards** against Scryfall and found every planted fault, including the one meant to
be missed — a land whose identity is red because of a pip in its activation cost. Its reason:
*"legality and colour identity are exactly the kind of thing I'd otherwise get wrong from memory."*
Then it found faults nobody had planted, including a fetchland that searches for two basic types the
deck does not run.

So this skill does not teach either half. It carries what that run got wrong, and one fact that
expires.

## Load the contract first

`craft:reviewer-contract`. Five separate baselines have now invented a severity scale of their own
and given no verdict — on code, on a diff, on a skill, on a role and now on a decklist. It is the
most reliably reproduced failure measured in this repository.

## Ask what the deck is for, before reviewing it

"I think it's close" names no destination. Three questions, and the review is unexecutable without
them — this is `craft:delegate-a-task`'s stopping rule wearing a different hat:

- **Which bracket, and what does the table actually play?** A deck that is tuned and a deck that is
  welcome are different judgements, and the second one decides whether half your findings matter.
- **What is the budget?** The measured run recommended sixteen cards including several that cost
  more than the rest of the deck, and flagged afterwards that it had never asked. A list of
  purchases nobody can make is not advice.
- **What does the deck want to do?** A fault is only a fault against an intention. The run read the
  list's own header comment — "combo-ramp" — found no combo in it, and made that a finding. That is
  the right instinct and it only worked because the file happened to say.

Ask, then review. Reviewing first and asking afterwards produces a report the player has to
re-read.

## Verify every card. Never recall one.

Colour identity and legality are facts with a source, and an agent's memory of them is confidently
wrong in exactly the cases that matter — a pip inside an activation cost, a card banned here and
legal elsewhere, a card legal here and banned elsewhere.

Check **every** card, not a sample. The run that checked all 77 said it would have waved the red
land through, and it was right to distrust itself.

Scryfall is the source: `POST https://api.scryfall.com/cards/collection` takes up to 75 names at a
time and returns `color_identity`, `legalities.commander`, `cmc` and `type_line`. It wants a
descriptive `User-Agent` and about 100 ms between calls, and it needs no key.

**Reconcile what you sent against what came back.** The measured run's own batch script mishandled
an apostrophe and silently dropped three cards; it caught that only because a later step needed one
of them. A lookup that quietly returns 74 of 77 is worse than no lookup, because it reads as
complete. Compare the counts, and read `not_found` out loud.

## The bracket vocabulary moves, so point at it

The format's power-level language is an official beta that has been revised more than once — most
recently in **December 2026**, eight days before this skill was written, changing both the
Game Changers list and the fast-mana rules.

**Never restate a bracket's contents or the Game Changers list in a skill, a checklist or a
report.** Link the announcement and read it at review time:
<https://magic.wizards.com/Commander>. A skill that carries the list is wrong within a season, and
wrong with the authority of something written down — which is how a stale pin steers somebody onto
a deck their table has already banned.

Say which version you read, and when.

## Then the judgement half

The measured run did this half unaided and well: it found a deck with no win condition, one piece
of interaction, and sixty-five of ninety-eight slots producing mana with nothing to spend it on.
None of that needed a checklist, and a checklist that restated it would cost a review's attention
for nothing.

What a checklist is for here is the part that is **not** general knowledge: the house positions —
how much interaction is too little, how many win conditions, what counts as a mana sink, what
"close" means at this table. Those are opinions with an owner, and this domain does not have them
written down yet. Until it does, a structural finding says **whose judgement it is**, so the player
can disagree with a person rather than with a document.

Report per the contract, with one line it does not carry: **the bracket the deck is for, and the
bracket it reads as.** Every structural finding depends on the gap between those two.

## What makes a deck review fail

- **A recalled colour identity.** It is free to check and embarrassing to get wrong.
- **A lookup that silently returned fewer cards than it was given.**
- **A bracket list copied into the report**, which is wrong by the next update.
- **Purchases recommended without asking the budget.**
- **Structural findings graded against no stated intention**, which the player reads as taste.
- **A fault that is only a fault at a different table**, reported as though it were a rules problem.
