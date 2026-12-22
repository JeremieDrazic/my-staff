# my-staff-mtg

An MCP server for Magic: The Gathering deck work. Seven tools, each shaped like a question
somebody actually has rather than like an endpoint somebody happens to publish.

**It stores no card text, no rules text and no combo data.** Everything is fetched from its
publisher, cached under that publisher's own date, and cited with it. Card names and rules text
belong to Wizards of the Coast; combo data belongs to Commander Spellbook's contributors.

## Why it exists

Three measurements, all in `domains/commander/field-notes.md`:

- An agent offered optional card lookups **checked all 77 cards unprompted**. So this server is
  not what makes an agent verify. Its own batch script then silently returned **74 of 77** — a
  lookup that quietly loses cards reads as complete. Every lookup here reconciles what was asked
  against what came back, and names what it could not find.
- Asked four rules questions with no reference, an agent answered **all four correctly** and kept
  **every citation out of the answer**. Right, and unverifiable. It also could not tell its correct
  recall from its incorrect recall: the two rule numbers it called its weakest were both exactly
  right. So the rules tools exist to supply the *citation*, not the answer.
- The Comprehensive Rules are about **240,000 tokens**. They cannot be held in a context window,
  a skill or a checklist. They can only be quoted.

## Tools

Thirteen, and the rule is **one tool per question, never two doors to one room**. The failure a
small tool list guards against is redundancy, not breadth.

**About a card**

| Tool | The question |
| :- | :- |
| `resolve_cards` | What are these cards really — identity, mana value, legality — and did the lookup return all of them? |
| `card_rulings` | What do the official rulings say this card does? |
| `played_most` | What do people actually play, in this identity, in this slot? |

**About the rules**

| Tool | The question |
| :- | :- |
| `get_rule` | What does rule 903.4 actually say, in which edition? |
| `search_rules` | Which rule governs this situation? |
| `glossary` | What does the glossary mean by this term? |
| `refresh_rules` | Has a new edition come out since I last looked? |

**About a deck**

| Tool | The question |
| :- | :- |
| `check_deck` | Is this list legal — 100 cards, singleton, inside the identity, nothing banned? Each finding cites its rule. |
| `deck_profile` | What is this made of — ramp, draw, interaction, curve, colour sources? |
| `manabase_odds` | What are the odds of two green sources by turn three? |
| `deck_prices` | What does this cost, and what are the dearest cards in it? |
| `find_combos` | What combos does it contain, and what is it one card from? |
| `estimate_bracket` | Roughly where does this sit, and which cards are Game Changers? |

## Running it

```bash
cd mcp/servers/mtg && npm install
node src/server.mjs           # speaks MCP over stdio
npm test
```

In Claude Code, as a project server:

```json
{ "mcpServers": { "mtg": { "command": "node", "args": ["mcp/servers/mtg/src/server.mjs"] } } }
```

## What it deliberately does not do

Random cards, set browsing and image fetching — well covered by the community servers listed in
`docs/credits.md`, and none of them a deckbuilding question.

It also does not read EDHREC. Their per-commander JSON is reachable and undocumented, which means
it breaks without notice and puts every user of this server on infrastructure nobody offered.
Scryfall's `order=edhrec` is the same ranking from a sanctioned endpoint, and it is what
`played_most` uses.

And it does not hold a collection. A list of cards somebody owns is personal data; `played_most`
and `check_deck` take cards as arguments and this repository stores none of them.

## Verified, and when

| | |
| :- | :- |
| MCP handshake, `tools/list`, `tools/call` over stdio | **verified** 2026-12-22, SDK 1.32.3 |
| Scryfall `/cards/collection` reconciliation, including a deliberate miss | **verified** 2026-12-22 |
| Comprehensive Rules fetch, edition `20261106`, rule and glossary lookup | **verified** 2026-12-22 |
| Commander Spellbook `find-my-combos` | **verified** 2026-12-22 |
| Commander Spellbook `estimate-bracket` | **verified** 2026-12-22 — returned bracket `B`, 2 banned, 3 Game Changers on the fixture deck |
| Scryfall prices, totalled and dated | **verified** 2026-12-22 — the fixture deck at €559.84 |
| Hypergeometric probability | **verified** 2026-12-22 against exact integer arithmetic, to four decimal places |
| Installed into a client's MCP configuration | **not verified** |
