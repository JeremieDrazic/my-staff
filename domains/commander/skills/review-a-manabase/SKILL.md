---
name: review-a-manabase
description: Work out whether a deck's lands actually do what its plan needs — the colours, the turn, and what would change if you altered them. Use when somebody asks whether their mana base is good enough, when a commander is not arriving on the turn it was built for, or when a deck's colours feel unreliable. Not for the rest of the list, which is review-a-commander-deck; not for building one from scratch, which is build-a-commander-deck.
---

Measured on 2026-12-22, and this is the baseline that went best. Asked whether a mana base was
good enough for a turn-two commander, an agent with no network wrote a Monte Carlo simulation of
300,000 shuffles, cross-checked it with a second implementation at 200,000 and a different seed
agreeing to 0.001, bracketed it between a deliberately pessimistic line-check and a deliberately
generous necessary-condition check, and confirmed the result sat between them in all four deck
variants it tried.

It **rejected the published source-count table it half-remembered** and computed the quantity
itself, because it could not verify the table offline. It answered the question asked — turn-two
commander — rather than substituting a general consistency standard. And it separated *"I would
stake money on the Monte Carlo being a correct reading of my model"* from *"I would stake less on
the model equalling reality"*, giving a range rather than a figure.

**Its arithmetic is better than this repository's own tool.** `manabase_odds` answers a
single-colour hypergeometric; that run built a solver. So the division of labour here is not what
it is elsewhere, and the skill says so plainly.

## The one thing it got wrong is the input, not the model

Its own account of its weakest link:

> *"I hand-built the per-land colour/enters-tapped table from memory of each card, which is the
> weakest link in the chain — the counting is mechanical, but what each land produces is my
> recall."*

A simulation is exactly as good as the table underneath it, and the table was recalled. One wrong
land changes every number downstream, and nothing in the output would look different.

So: **`deck_profile` and `resolve_cards` first, and the model is built on what they returned.**
What a land produces, whether it enters tapped, what a fetchland can find, and what the commander
costs are all facts with a publisher. The banlist too — the same run flagged two banned cards from
memory, correctly, and said *"please check the current list yourself before you sleeve up"*,
because it could not.

## Use the tool for the floor, your own model for the question

- **`manabase_odds`** answers "at least N of these sources by turn T", exactly, in one call. Use it
  for the simple form, and for sanity-checking anything you build.
- **A simulation** is what answers a real question, because a real question is compound: *this
  card*, by *this turn*, counting accelerants, land-play order, and lands that enter tapped. Write
  it, say what it assumes, and bracket it — a pessimistic check below and a generous one above,
  with the answer between them.

State the assumptions in the answer, not in a footnote: no mulligans, no card selection, no
interaction, and which opponent-dependent lands were counted as live. The measured run did all
three and named the gap between its model and reality as the place its number could be wrong.

## Answer the question that was asked

"Is it good enough" has no meaning without a plan. The player said turn two, so turn two is the
spec — not a general colour-consistency standard, and not a number from a table.

**And answer it with a counterfactual, which is what actually settles it.** The measured run did
not merely report 23%: it replaced the five colourless lands with untapped duals and got 24.6%,
replaced eight and got 24.5%, and concluded that **the lands were not the bottleneck and fixing
them would barely help**. That turned a review into a decision. A number alone tells the player
where they are; a counterfactual tells them whether the thing they were about to buy is worth
buying.

## Report

Per `craft:reviewer-contract`, with two lines it does not carry:

- **the plan the mana base was judged against**, in the player's own words;
- **which card facts came from a lookup and which from recall.** After this measurement the
  honest default is none from recall — the table under a simulation is where an unverified fact
  does the most damage, because it is invisible in the output.

## What makes a mana base review fail

- **A simulation built on a recalled table.** The measured failure, and the one the output cannot
  show.
- **A number from a remembered guideline** rather than from the deck in front of you.
- **A percentage with no stated assumptions**, which reads as a measurement of the game rather
  than of a model.
- **A verdict with no counterfactual**, which tells the player where they are and not what to do.
- **Judging a mana base against general consistency** when the player named a turn.
