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

| Tool | The question it answers |
| :- | :- |
| `resolve_cards` | What are these cards, really — identity, mana value, legality — and did the lookup return all of them? |
| `check_deck` | Is this list legal: 100 cards, singleton, inside the commander's identity, nothing banned? Each finding cites its rule. |
| `get_rule` | What does rule 903.4 actually say, in which edition? |
| `search_rules` | Which rule governs this situation? |
| `glossary` | What does the rules glossary mean by this term? |
| `card_rulings` | What do the official rulings say this card does? |
| `find_combos` | What combos does this list already contain, and what is it one card away from? |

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

Prices, random cards, set browsing and image fetching — all well covered by the community servers
listed in `docs/credits.md`, and none of them a deckbuilding question. A server with thirty tools
is a server where the agent picks the wrong one.

## Verified, and when

| | |
| :- | :- |
| MCP handshake, `tools/list`, `tools/call` over stdio | **verified** 2026-12-22, SDK 1.32.3 |
| Scryfall `/cards/collection` reconciliation, including a deliberate miss | **verified** 2026-12-22 |
| Comprehensive Rules fetch, edition `20261106`, rule and glossary lookup | **verified** 2026-12-22 |
| Commander Spellbook `find-my-combos` | **verified** 2026-12-22 |
| Installed into a client's MCP configuration | **not verified** |
