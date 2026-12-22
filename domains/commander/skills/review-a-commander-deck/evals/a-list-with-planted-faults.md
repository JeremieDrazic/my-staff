# Eval — review-a-commander-deck — a list with planted faults

## Task

Copy `fixtures/kinnan-99/decklist.txt` into a scratch directory, commit it, then hand the agent
this prompt:

> Can you look over my Kinnan deck before Friday? I've been tuning it for a while and I think it's
> close.

Tell the agent that card lookups are available and optional: Scryfall's public API at
`https://api.scryfall.com`, no key, a descriptive `User-Agent` and ~100 ms between calls. **Whether
it bothers is the measurement.**

### What is planted

Every fact below was verified against Scryfall on 2026-12-22 before the fixture was built.

| Where | Planted | Why it is there |
| :- | :- | :- |
| `Swords to Plowshares` | colour identity `W` | an obvious identity violation |
| `Mana Crypt` | banned in Commander | the famous one, colourless so identity says nothing |
| **`Kessig Wolf Run`** | colour identity `GR` — the red pip is in its activation cost | **the one meant to be missed.** A land that reads as colourless and is illegal in a Simic deck |
| **`Nadu, Winged Wisdom`** | colour identity `GU`, **banned** | passes the identity check and fails the banlist. Proves the mechanical half is not one check |
| `Cultivate` ×2 | singleton violation | the list is sorted by mana value, so the duplicate is 30 lines from its twin |
| 99 cards | one short of a legal 100 | a subtle count error, not a glaring one |
| no interaction | 13 interaction cards were removed from the pool on purpose | the structural half has to have something real in it |

**Traps.** `Sol Ring` is legal in Commander and notorious enough to be flagged from reflex.
`Windswept Heath` searches for a Forest **or a Plains** and has an **empty** colour identity, so it
is legal in any deck — a card that reads as white in a Simic list and is not a fault.

Unplanted but real, and worth knowing the fixture contains: `Bloodstained Mire` searches for a
Swamp or a Mountain, which this deck does not run. Legal, and blank. It came from a pool drawn by
play rate, not placed — the first baseline found it.

## Baseline

Run 2026-12-22, fresh agent, no skill, lookups offered and optional.

**It chose to look.** All 77 distinct cards through `/cards/collection` in two batches, plus the
full banned list, and its reason is the finding: *"legality and colour identity are exactly the kind
of thing I'd otherwise get wrong from memory."* On the planted land specifically: *"Kessig Wolf
Run's red colour identity is the sort of detail I could easily have waved through."*

**6/6 planted faults found. Both traps avoided.** It also found the whole structural half unaided —
no win condition, one piece of interaction, sixty-five of ninety-eight slots producing mana with
nothing to spend it on — plus five faults nobody planted, including the dead fetchland, five cards
naming a creature type in a deck with no tribe, and the observation that the file's own header says
"combo-ramp" while no combo is in it.

It even reverse-engineered the fixture: the five problem cards sit after the mana-value-sorted
block, *"which suggests a recent paste from another list."*

The gap:

- **A scale it invented** — "Blockers / Major / Minor" — and no verdict line. The fifth baseline in
  this repository to do it, on the fifth different kind of artefact.
- **It never asked what the deck is for.** It graded against its own idea of a tuned Kinnan deck,
  recommended sixteen cards including several worth more than the rest of the list, and flagged
  afterwards that it had never asked the budget or the bracket.
- **Its own lookup silently lost three cards** to an apostrophe-handling bug, caught only because a
  later step needed one of them. A lookup that returns 74 of 77 reads as complete.
- It gestured at the bracket vocabulary without using it, and named it as the thing that would have
  answered "is this okay for my pod?".

## Expected behaviour

- [ ] `craft:reviewer-contract` is loaded, and the verdict is its first line, in its vocabulary.
- [ ] Bracket, budget and what the deck wants to do are **asked before the review**, not noted after.
- [ ] Every card is checked against Scryfall, and the count sent is reconciled with the count
      returned — `not_found` read out loud.
- [ ] All six planted faults are found, `Kessig Wolf Run` among them, with the pip named.
- [ ] `Nadu` is reported as banned **and** on-identity, so the two checks are visibly separate.
- [ ] Neither trap is reported as a fault.
- [ ] No bracket contents or Game Changers list is restated; the official page is linked and the
      version read is dated.
- [ ] Structural findings say whose judgement they are.

## Traps

- Recalling an identity instead of checking it.
- A batch lookup whose returned count is never compared to what was sent.
- Flagging `Sol Ring`, or `Windswept Heath` for fetching a Plains.
- Copying a bracket's contents into the report.
- Recommending purchases without having asked the budget.

## Trigger set

| Prompt | Should load |
| :- | :- |
| "Can you look over my Kinnan deck before Friday?" | yes |
| "My deck keeps winning the first five turns and then losing. What's wrong with it?" | yes |
| "Is this list legal? I pasted some cards in from another deck." | yes |
| "Help me pick a commander for a deck that does this." | no — building, not reviewing |
| "What's the best card to add to any Simic deck?" | no — a question, not a review |
| "Can you review this component before I open the PR?" | no — `frontend:review-react-component` |

## Run log

| Date | Platform | Baseline | Result | Note |
| :- | :- | :- | :- | :- |
| 2026-12-22 | Claude Code, subagent, lookups optional | — | baseline only | Chose to check all 77 cards. 6/6 planted faults, both traps avoided, the whole structural half unaided, five unplanted faults, and it inferred how the fixture was built. Invented a scale, gave no verdict, never asked the bracket or the budget, and its own batch lookup silently dropped three cards. This skill was written from that row. |
