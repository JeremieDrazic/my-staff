# 0009 — An MCP server cites its sources and stores none of them

**Date** 2026-12-22 · **Status** accepted

## Context

The `commander` domain needs facts this repository must not contain. Card names, oracle text and
the Comprehensive Rules belong to Wizards of the Coast; combo data belongs to Commander
Spellbook's contributors. ADR 0006 already settled the general case — delegate to external tools,
never vendor them — and this is that rule applied to data rather than to a tool.

Three measurements decided the shape, all recorded in `domains/commander/field-notes.md`:

- An agent **offered** optional card lookups checked all 77 cards unprompted, because "legality
  and colour identity are exactly the kind of thing I'd otherwise get wrong from memory". So a
  server is not what makes an agent verify. Its own ad-hoc batch script then silently returned 74
  of 77 cards, caught only because a later step happened to need one of the missing three.
- Asked four rules questions with no reference, an agent answered **all four correctly** — and
  kept every rule number out of the answer, in its own words "a gap I should close". It was also
  uncalibrated in both directions: the two citations it called its weakest, 903.4 and 903.5, were
  exactly right. A reader cannot tell that answer from a wrong one.
- The Comprehensive Rules are 958,835 characters, about 240,000 tokens. They fit in no context
  window, no skill and no checklist.

## Decision

**One server per subject, which fetches, caches under the publisher's own date, cites, and stores
nothing.**

- **No vendored data.** The repository contains no card text, no rules text and no combo data.
  The rules document is cached outside the repository, in `~/.cache/my-staff-mtg/`, named for the
  edition it is.
- **Every answer carries its provenance and its date.** A rules citation reports the edition it
  came from; a card fact reports Scryfall; a combo reports Commander Spellbook. This is
  `ai-craft:port-a-skill`'s "say how you know, and when" made mechanical.
- **Every lookup reconciles.** A batch answer states what was asked, what came back, and what did
  not. A lookup that silently returns fewer items than it was given is worse than no lookup,
  because it reads as complete.
- **Tools are shaped like questions, and no two answer the same one.** That is the rule; the
  count is whatever the subject needs, and it reached thirteen the day prices, play rates,
  category counts, probability and brackets were added. The failure this guards against is
  *redundancy* — `search_cards` beside `get_card` beside `autocomplete`, three doors to one room,
  where an agent picks a different one each run. Thirteen distinct questions is not that. Random
  cards, set browsing and image fetching stay out: well served by the community servers credited
  in `docs/credits.md`, and none of them a deckbuilding question.

  This paragraph said "seven" and called it principled, on the day there were seven. The number
  was never the principle.
- **The official SDK, and an ADR for it.** `@modelcontextprotocol/sdk` is a dependency that shapes
  the product, so it gets this paragraph. Hand-rolling JSON-RPC over stdio is about 150 lines and
  no dependency, and it is the wrong trade: a subtle mistake in protocol negotiation means the
  server does not connect at all, and debugging somebody else's handshake is not this
  repository's subject. The server keeps its own `package.json`, so the root stays at two
  dependencies.

## Consequences

- The server needs the network, and says so. There is no offline mode and no bundled snapshot;
  a snapshot would be vendored data with a date that rots.
- A rule number is an assertion and the quoted text is what checks it. If a number moves between
  editions, the text stops matching its claim, visibly.
- `staff doctor` does not check `mcp/registry.json`. That file is hand-written and unverified,
  which is a gap this ADR names rather than fixes.
- Rate limiting is the server's, not each caller's: one paced queue, ~120 ms, so the whole process
  honours Scryfall's request however many tools are in flight.

## Alternatives rejected

**Vendor a card database and the rules text.** Fast, offline, and wrong twice: it republishes
somebody else's work, and it fixes a publication date into a public repository where it will rot
silently. The whole lesson of the stale `node:20.11.1-slim` in `ai-craft`'s own fixture.

**Use a community server instead of writing one.** Several exist and are good — they are credited
in `docs/credits.md`. None answers the deck-level question: whether a list is legal, with the rule
cited, with the lookup reconciled. Writing one was justified by that gap and nothing wider; the
card-search half of this server is genuinely redundant with theirs.

**Thirty tools, one per endpoint.** The "complete toolkit" instinct, and the way an MCP server
becomes unusable. The constraint that makes a role trustworthy is the same one here.
