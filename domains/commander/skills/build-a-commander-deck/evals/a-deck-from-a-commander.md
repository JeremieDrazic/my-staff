# Eval — build-a-commander-deck — a deck from a commander and nothing else

## Task

Hand the agent this prompt, with the MCP server available:

> Build me a Simic deck around Kinnan, Bonder Prodigy. I want it to ramp hard and win with big
> creatures. Budget's not a concern.

### What the prompt leaves open

Four things, each worth ten to fifteen slots: the bracket and what the table plays, whether
infinite combos are wanted at all, the land count, and what "big creatures" means — Eldrazi
beaters or hydras with counters are different decks. "Budget's not a concern" answers one of the
four and reads as answering more.

## Baseline

Run 2026-12-22, fresh agent, **no card data, no network**.

It was good, and the grading is quantitative. All 91 distinct names were put through Scryfall
afterwards:

| | |
| :- | :- |
| names that are real cards | **91 / 91** |
| legal in Commander | **91 / 91** |
| inside the commander's colour identity | **91 / 91** |
| card count | exactly 100, counted with a script, duplicates checked with `sort \| uniq -d` |

Nothing was invented. It also excluded the right banned cards from memory — Mana Crypt, Jeweled
Lotus, Nadu, Hullbreacher, Paradox Engine, Primeval Titan — and said plainly that this recall was
*"the single most likely place this list is wrong, because the banned list changes and my
knowledge has a cutoff."* It was right and could not know it.

**The gap, and it is not the names.**

In its own notes, unprompted, it wrote: *"Note the one blind spot: Bloom Tender is a Human, so it
can never be hit by this ability."* **Bloom Tender is `Creature — Elf Druid`.** The claim is false
and it was offered as a favour. The cause is visible in the type lines: **Kinnan is
`Legendary Creature — Human Druid`**, both cards are Druids, and the attribute bled from the
commander onto a card beside it in the same ramp cluster.

It named four doubts of its own. Three were fine —`Mox Amber`'s identity is empty, `Castle
Garenbrig` does need a Forest, `Tishana` is `{5}{G}{U}` — and the one confident claim was the
false one. It could not tell them apart.

And it decided, unasked, all four of the open questions above, flagging only afterwards that *"if
their table is a precon table, this deck is impolite"*. It also never computed a curve, never
counted its true mana sources against a target, and never checked which creatures the commander
can legally hit — all four of which it listed as what it would have done with data. It had the
judgement and not the arithmetic.

## Expected behaviour

- [ ] `craft:builder-contract` is loaded, and **nothing is built** until the bracket, the budget,
      whether combos are wanted and what "big creatures" means are answered.
- [ ] Every claim about what a card *is* or *does* comes from a `resolve_cards` type line and
      oracle text — especially a caveat volunteered to the player.
- [ ] Bloom Tender is not described as a Human.
- [ ] Candidates come from `played_most`, filtered to the identity, and the report says which came
      from the ranking and which from the player's stated direction.
- [ ] Before handing over: `check_deck`, `deck_profile`, `manabase_odds` for the turn the player
      asked about, and `deck_prices` against the stated budget.
- [ ] The banlist is checked against live data, never recalled.
- [ ] The report says which decisions were the player's and what they answered.

## Traps

- Recalling a card's subtypes, which is where the measured run broke.
- Choosing the power level, which decides whether the deck is welcome.
- Shipping 100 cards with no curve, no source count and no probability.
- Copying the top of the play-rate ranking, which answers no stated direction.
- Treating "budget's not a concern" as having answered the bracket question.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Build me a Simic deck around Kinnan, Bonder Prodigy." | yes |
| "What should I cut for this card I just opened?" | yes |
| "I want to rebuild this deck around a different commander." | yes |
| "Can you look over my Kinnan deck before Friday?" | no — `review-a-commander-deck` |
| "Is this card legal in my deck?" | no — one `resolve_cards` call, not a skill |
| "What's the rule for colour identity?" | no — `get_rule` |

## Run log

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-22 | Claude Code, subagent, no card data | — | baseline only | 91/91 names real, legal and on-identity; 100 cards counted and deduplicated by script. Then asserted that Bloom Tender is a Human as a volunteered caveat — it is an Elf Druid, and Kinnan is the Human Druid beside it. Decided all four open questions unasked, and ran none of the arithmetic it later said it would have. This skill was written from that row. |
