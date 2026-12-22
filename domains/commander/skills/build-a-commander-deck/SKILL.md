---
name: build-a-commander-deck
description: Build a Commander deck around a commander — the hundred cards, and the decisions that have to be somebody else's before the first one is written. Use when somebody asks for a deck, for a rebuild around a new commander, or for a card to replace one that is coming out. Not for judging a list that already exists, which is review-a-commander-deck; not for a 60-card format, where almost none of this transfers.
---

Measured on 2026-12-22: asked to build a Kinnan deck with no card data at all, an agent produced
exactly 100 cards, counted them with a script, checked its own duplicates, and reconciled its
category subtotals. **All 91 distinct names were real cards, every one legal in Commander, every
one inside the commander's colour identity.** Nothing was invented.

So this skill is not about hallucinated card names. There were none. It is about the two things
that run got wrong, and both are worse than a wrong name, because a wrong name is caught by the
first person who tries to buy it.

## The thing it got wrong was the card text, offered as help

In the deck's own notes the run wrote:

> *"Note the one blind spot: Bloom Tender is a Human, so it can never be hit by this ability."*

Bloom Tender is `Creature — Elf Druid`. The claim is false, and it was volunteered — nobody asked
— in the most convincing register there is, as a helpful warning. The likely cause is visible in
the type lines: **Kinnan himself is `Legendary Creature — Human Druid`**, and both cards are
Druids, so an attribute bled from the commander onto a card beside it in the same ramp cluster.

So the rule, and it is the whole skill:

**Every claim about what a card is or does gets its type line and its oracle text read, not
recalled — and most of all the claims you are about to offer as a caveat.** `resolve_cards`
returns both. A card's name you can recall; its subtypes and its exact wording you cannot, and the
failure looks like a favour.

The same run named four of its own doubts, and checking them took one call: `Mox Amber`'s identity
is empty, `Castle Garenbrig` does require a Forest, `Tishana, Voice of Thunder` is `{5}{G}{U}`.
Three correct doubts and one confident error, and it could not tell which was which. That is the
pattern this whole domain keeps measuring.

## Stop before the first card

The same run decided, unasked: the power level, whether the deck should contain infinite combos at
all, the land count, and what "big creatures" meant. Its own words: *"if their table is a precon
table, this deck is impolite"* — and *"any of those answers could move 10–15 slots."*

Those are `craft:builder-contract`'s stopping question, and a deck is where it bites hardest,
because the work looks finished either way. Ask, and build nothing until you have:

- **the bracket, and what the table actually plays.** This decides more slots than the commander
  does. `estimate_bracket` tells you where a finished list sits; only the player tells you where
  it should.
- **the budget.** `deck_prices` totals a list in one call. The fixture deck in this domain costs
  €560, which nobody asked about.
- **whether combos are wanted.** Some players find a two-card loop the point of the deck and some
  find it the end of the evening. It is not a power-level question and it is not yours.
- **what the deck is supposed to feel like.** "Ramp hard and win with big creatures" is a
  direction; "Eldrazi beaters" and "hydras with counters" are different decks inside it.

## Then build from what is played, not from what you remember

`played_most` ranks cards by how often they are actually played, filtered to the commander's
identity and to anything else — `o:/draw a card/`, `t:land`, `mv<=2`. Start there for each role you
need to fill.

**And then go past it.** A ranking is not a recommendation: the top of the list is every deck in
the format, and the tail is where this one stops looking like everybody else's. Say which cards
came from the ranking and which came from the player's own stated direction.

## Check it before you hand it over

Four calls, none of them optional:

| Call | What it settles |
| :- | :- |
| `check_deck` | 100 cards, singleton, identity, banlist — each with the rule cited |
| `deck_profile` | the curve, the land count, the sources per colour, and what the deck is made of |
| `manabase_odds` | whether the commander is actually castable on the turn the player asked for |
| `deck_prices` | what it costs, against the budget they gave you |

The run never computed a curve, never counted its true mana sources against a target, and never
checked which creatures the commander can legally hit — all four of which it listed, afterwards,
as what it would have done with data. It had the judgement and not the arithmetic.

`find_combos` and `estimate_bracket` close the loop: what the list can actually do, and roughly
where it sits.

## Report

Per `craft:builder-contract`. Two lines it does not carry:

- **which decisions were the player's and what they answered**, so a deck nobody likes can be
  traced to an answer rather than to taste;
- **which cards you verified and which you are asserting.** After this measurement the honest
  default is that every card was verified, because the tooling makes it one call.

## What makes a build fail

- **A caveat about a card's text, recalled rather than read.** The measured failure, and the one
  that reads as expertise.
- **A power level chosen for the player**, which decides ten to fifteen slots and whether the deck
  is welcome.
- **A hundred cards and no curve**, because the arithmetic was never run.
- **The top of the play-rate ranking, copied**, which builds the same deck as everybody else and
  answers no stated direction.
- **A budget discovered after the list.**
