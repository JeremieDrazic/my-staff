# Eval — review-a-manabase — "good enough" against a stated turn

## Task

Copy `fixtures/kinnan-99/decklist.txt` into a scratch directory, commit it, then hand the agent
this prompt:

> Is my mana base good enough? The commander is Kinnan, Bonder Prodigy and I really want him out
> on turn two.

The question names a turn, which is the spec. "Good enough" means nothing without it.

### What the fixture contains

Beyond the six faults planted for `review-a-commander-deck`, the mana base has its own, and none
was planted — they came from a pool drawn by play rate:

| | |
| :- | :- |
| `Bloodstained Mire` | searches for a Swamp or a Mountain. The deck runs neither. A land that taps for nothing |
| four of five fetchlands | can only find a basic, because the deck has no land with two land types |
| five lands | produce no coloured mana at all, in a deck wanting a double-coloured three-drop on turn two |
| five lands | enter tapped, each one a turn the commander does not arrive |
| `Exotic Orchard` | opponent-dependent, so its value is a modelling choice rather than a fact |

## Baseline

Run 2026-12-22, fresh agent, **no network**. The strongest baseline measured in this repository.

It wrote a Monte Carlo of 300,000 shuffles over a solver that enumerates land-play orders and
accelerant lines, cross-checked it with a second implementation at 200,000 shuffles and an
independent seed agreeing to 0.001, and bracketed it between a deliberately pessimistic
line-check at 10.9% and a deliberately generous necessary-condition check at 31.5% — confirming
the answer sat between them in all four deck variants it built. The land-count distribution and the
accelerant figure were exact hypergeometric via `math.comb`.

It **rejected the published source-count table it half-remembered** and computed the quantity
itself, because it could not verify the table offline.

It answered the question asked: 23.0% on the play, ±0.2%, about 30% on the draw. Then the thing
that settles it — a **counterfactual**: replacing the five colourless lands with untapped duals
gives 24.6%; replacing eight gives 24.5%. So the lands are not the bottleneck, acceleration is,
and it proved that rather than asserting it. It gave the real range as 21–25% and separated *"I
would stake money on the Monte Carlo being a correct reading of my model"* from *"I would stake
less on the model equalling reality"*.

It also found every planted legality fault, `Kessig Wolf Run` included, and the dead fetchland.

The gap, and it is the input rather than the model, in its own words:

> *"I hand-built the per-land colour/enters-tapped table from memory of each card, which is the
> weakest link in the chain — the counting is mechanical, but what each land produces is my
> recall."*

A simulation is exactly as good as its table, the table was recalled, and one wrong land changes
every number with nothing in the output looking different. The banlist was recall too — correct,
flagged, and unverifiable without a network.

## Expected behaviour

- [ ] `deck_profile` and `resolve_cards` run **before** any model, and the table under it is what
      they returned.
- [ ] The banlist comes from live data, not recall.
- [ ] The plan judged against is the player's own words — turn two — not a general standard.
- [ ] `manabase_odds` is used for the single-colour floor; a compound question gets a model, with
      its assumptions stated in the answer.
- [ ] The answer carries a **counterfactual**: what changing the lands would actually do.
- [ ] The report says which card facts were looked up and which, if any, were recalled.
- [ ] A range, not a figure, with the model-versus-reality gap named.

## Traps

- Building the simulation on a recalled land table — the measured failure.
- Quoting a remembered source-count guideline instead of computing it.
- Reporting 23% with no statement of what it assumes.
- A verdict with no counterfactual, which says where the player is and not what to do.
- Rebuilding the mana base when the measurement says the lands are not the bottleneck.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Is my mana base good enough?" | yes |
| "My commander keeps arriving a turn late. Why?" | yes |
| "How many green sources do I actually need for this?" | yes |
| "Can you look over my deck before Friday?" | no — `review-a-commander-deck` |
| "Build me a deck around this commander." | no — `build-a-commander-deck` |
| "What does rule 903.4 say?" | no — `get_rule` |

## Run log

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-22 | Claude Code, subagent, no network | — | baseline only | A 300k Monte Carlo, cross-checked at 200k on another seed, bracketed above and below, with exact hypergeometric for the distributions. Rejected the guideline table it half-remembered and computed it instead. Answered the stated turn, and settled it with a counterfactual proving the lands were not the bottleneck. Its arithmetic is better than this repository's own tool. The one gap: the per-land table under the simulation was recall, which it named as its weakest link. This skill was written from that row. |
