#!/usr/bin/env node
/**
 * my-staff-mtg — an MCP server for Magic: The Gathering deck work.
 *
 * Six tools, each shaped like a question somebody actually has rather than like an
 * endpoint somebody happens to publish. Three measurements decided that list:
 *
 *  · An agent offered optional card lookups checked all 77 cards unprompted — so the
 *    server is not here to make it check. Its own batch script then silently returned
 *    74 of 77, which reads as complete, so every lookup here reconciles what was asked
 *    against what came back.
 *  · Asked four rules questions with no reference, an agent answered all four correctly
 *    and kept every citation out of the answer. Right and unverifiable, and it could not
 *    tell its right recall from its wrong recall. So the rules tools exist to supply the
 *    citation, not the answer.
 *  · The Comprehensive Rules are about 240,000 tokens. They cannot be held; they can
 *    only be quoted.
 *
 * Sources: Scryfall, the Comprehensive Rules as published by Wizards of the Coast, and
 * Commander Spellbook. No card text, rules text or combo data is stored in this
 * repository — it is fetched, cached under its publication date, and cited.
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

import { resolveCards, cardRulings, rulesDocument } from './sources.mjs'
import { getRule, getGlossaryEntry, searchRules } from './rules.mjs'
import { checkDeck } from './deck.mjs'
import { findCombos } from './combos.mjs'
import { deckProfile, manabaseOdds } from './analysis.mjs'
import { deckPrices, playedMost, estimateBracket } from './market.mjs'

const server = new McpServer({ name: 'my-staff-mtg', version: '0.1.0' })

const asJson = (value) => ({ content: [{ type: 'text', text: JSON.stringify(value, null, 2) }] })

server.registerTool(
  'resolve_cards',
  {
    title: 'Resolve card names to verified facts',
    description:
      'Look up cards by exact name and return colour identity, mana value, type line, oracle text and Commander legality. ' +
      'Always reports what was asked for against what came back, and names anything it could not find — a lookup that ' +
      'quietly returns fewer cards than it was given reads as complete. Use this instead of recalling a card.',
    inputSchema: { names: z.array(z.string()).min(1).max(500).describe('Exact card names, as printed') },
  },
  async ({ names }) => asJson(await resolveCards(names)),
)

server.registerTool(
  'check_deck',
  {
    title: 'Check a Commander decklist against the rules',
    description:
      'Decide the mechanical half of a Commander deck: exactly 100 cards, singleton outside basic lands, every card ' +
      "inside the commander's colour identity, nothing on the banned list. Each finding cites the rule that governs it " +
      'and carries that rule as published. Does not judge whether the deck is any good.',
    inputSchema: {
      decklist: z.string().describe('Raw decklist text, one card per line, optional leading quantity'),
      commanders: z.array(z.string()).min(1).max(2).describe('The commander, or both of a partner pair'),
    },
  },
  async ({ decklist, commanders }) => asJson(await checkDeck(decklist, commanders)),
)

server.registerTool(
  'get_rule',
  {
    title: 'Quote a numbered rule',
    description:
      'Return a rule from the Comprehensive Rules verbatim, with the date of the edition it came from. A bare number ' +
      'also returns its lettered sub-rules, because 903.5 without 903.5a answers nothing. Cite this rather than recall one.',
    inputSchema: { rule: z.string().describe('A rule number such as 903.4 or 702.2b') },
  },
  async ({ rule }) => asJson(await getRule(rule)),
)

server.registerTool(
  'search_rules',
  {
    title: 'Find the rule that governs a situation',
    description:
      'Search the Comprehensive Rules for a phrase and return the matching numbered rules, in document order, with the ' +
      "edition date. For when somebody describes what happened and nobody knows which rule covers it.",
    inputSchema: {
      phrase: z.string().min(3).describe('A phrase as it would appear in the rules'),
      limit: z.number().int().min(1).max(40).optional().describe('Maximum matches (default 8)'),
    },
  },
  async ({ phrase, limit }) => asJson(await searchRules(phrase, limit ? { limit } : {})),
)

server.registerTool(
  'glossary',
  {
    title: 'Define a term from the rules glossary',
    description:
      'Return the Comprehensive Rules glossary entry for a term, with the edition date. The glossary is where ' +
      '"color identity" and "commander" are actually defined, and it points at the rule that governs each.',
    inputSchema: { term: z.string().min(2).describe('A glossary term, such as Color Identity') },
  },
  async ({ term }) => asJson(await getGlossaryEntry(term)),
)

server.registerTool(
  'card_rulings',
  {
    title: "Get a card's official rulings",
    description:
      'Return the Gatherer rulings for a card, relayed by Scryfall, each with its publication date. These settle what a ' +
      'card actually does in the cases its own text leaves open.',
    inputSchema: { name: z.string().describe('Exact card name') },
  },
  async ({ name }) => asJson(await cardRulings(name)),
)

server.registerTool(
  'find_combos',
  {
    title: 'Find the combos a decklist contains, and the ones it is one card from',
    description:
      'Ask Commander Spellbook which combos a list already contains, which it is one card away from, and which would ' +
      'need a different colour identity. Returns each combo as its prerequisites, steps and result. This is the ' +
      'deckbuilding question, not a legality question.',
    inputSchema: {
      decklist: z.string().describe('Raw decklist text, one card per line'),
      commanders: z.array(z.string()).min(1).max(2).describe('The commander, or both of a partner pair'),
      limit: z.number().int().min(1).max(50).optional().describe('Maximum combos per group (default 10)'),
    },
  },
  async ({ decklist, commanders, limit }) => asJson(await findCombos(decklist, commanders, limit ? { limit } : {})),
)

server.registerTool(
  'deck_profile',
  {
    title: 'What a decklist is made of',
    description:
      'Count a list by category — ramp, draw, interaction, protection, recursion, tutors — with its mana curve, its ' +
      'average mana value, its land count and how many sources it has of each colour. Categories are read off oracle ' +
      'text with coarse patterns and the answer says so: a count is a question, not a verdict.',
    inputSchema: {
      decklist: z.string().describe('Raw decklist text, one card per line'),
      commanders: z.array(z.string()).max(2).optional().describe('The commander, or both of a partner pair'),
    },
  },
  async ({ decklist, commanders }) => asJson(await deckProfile(decklist, commanders ?? [])),
)

server.registerTool(
  'manabase_odds',
  {
    title: 'The odds of drawing the sources you need, by the turn you need them',
    description:
      'Exact hypergeometric probability: the chance of seeing at least N of your sources by a given turn. This is the ' +
      'one question in deckbuilding that intuition answers confidently and wrongly — "about 20 green sources feels ' +
      'right" is not a number. Assumes no mulligans and no card selection, so it is a floor.',
    inputSchema: {
      sources: z.number().int().min(0).describe('How many cards produce what you need'),
      byTurn: z.number().int().min(1).max(20).optional().describe('Which turn you want it by (default 3)'),
      wanted: z.number().int().min(1).optional().describe('How many you need (default 2)'),
      deckSize: z.number().int().min(1).optional().describe('Cards in the deck, excluding the commander (default 99)'),
      onThePlay: z.boolean().optional().describe('On the play you draw one card fewer (default true)'),
    },
  },
  async (args) => asJson(manabaseOdds(args)),
)

server.registerTool(
  'deck_prices',
  {
    title: 'What a decklist costs',
    description:
      'Total a list at current market prices, with the dearest cards called out and the date the prices were read. ' +
      'Ask this before recommending anything: a list of purchases nobody can make is not advice.',
    inputSchema: {
      decklist: z.string().describe('Raw decklist text, one card per line'),
      currency: z.enum(['eur', 'usd']).optional().describe('Default eur'),
    },
  },
  async ({ decklist, currency }) => asJson(await deckPrices(decklist, currency ? { currency } : {})),
)

server.registerTool(
  'played_most',
  {
    title: 'What people actually play, filtered',
    description:
      "Search cards ranked by Scryfall's own play-rate ordering, scoped to a colour identity and to any Scryfall query " +
      '— `o:/draw a card/`, `t:land`, `mv<=2`. For "what goes in this slot" and "what am I missing". A ranking is not ' +
      'a recommendation; the tail of the list is where a deck stops looking like everybody else\'s.',
    inputSchema: {
      identity: z.string().optional().describe("Colour identity to stay within, e.g. 'gu'"),
      query: z.string().optional().describe('Any additional Scryfall query syntax'),
      limit: z.number().int().min(1).max(100).optional().describe('Default 25'),
    },
  },
  async (args) => asJson(await playedMost(args)),
)

server.registerTool(
  'estimate_bracket',
  {
    title: 'Roughly where a deck sits on the power scale',
    description:
      "Ask Commander Spellbook's estimator which bracket a list reads as, and which of its cards are banned, Game " +
      'Changers, mass land denial or extra turns. Delegated on purpose: the Game Changers list is an official beta ' +
      'revised as recently as December 2026, and a copy of it here would be wrong within a season.',
    inputSchema: {
      decklist: z.string().describe('Raw decklist text, one card per line'),
      commanders: z.array(z.string()).min(1).max(2).describe('The commander, or both of a partner pair'),
    },
  },
  async ({ decklist, commanders }) => asJson(await estimateBracket(decklist, commanders)),
)

server.registerTool(
  'refresh_rules',
  {
    title: 'Re-fetch the Comprehensive Rules',
    description:
      'Discard the cached rules document and fetch the current edition. Card data and prices are never cached, so this ' +
      'is the only thing that can go stale. Returns the edition before and after, so you can see whether anything moved.',
    inputSchema: {},
  },
  async () => {
    const before = await rulesDocument().catch(() => null)
    const after = await rulesDocument({ refresh: true })
    return asJson({
      previousEdition: before?.published ?? null,
      currentEdition: after.published,
      changed: before?.published !== after.published,
      source: after.url,
      fetched: after.fetched,
    })
  },
)

server.registerResource(
  'rules-edition',
  'mtg://rules/edition',
  { title: 'Which edition of the rules this server is quoting', mimeType: 'application/json' },
  async (uri) => {
    const doc = await rulesDocument()
    return {
      contents: [{
        uri: uri.href,
        mimeType: 'application/json',
        text: JSON.stringify({ published: doc.published, source: doc.url, fetched: doc.fetched }, null, 2),
      }],
    }
  },
)

await server.connect(new StdioServerTransport())
