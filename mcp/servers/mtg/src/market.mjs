/**
 * Price, play rate and bracket — the three questions about a deck that are answered by
 * somebody else's live data, and that rot fastest.
 *
 * Every answer here is stamped with the day it was fetched, because a price quoted without
 * a date is a price that will be wrong and will not look wrong.
 */
import { USER_AGENT } from './sources.mjs'
import { parseDecklist } from './deck.mjs'

const SCRYFALL = 'https://api.scryfall.com'
const GAP_MS = 120
let last = 0
async function paced(url, init) {
  const wait = Math.max(0, last + GAP_MS - Date.now())
  if (wait > 0) await new Promise((r) => setTimeout(r, wait))
  last = Date.now()
  const response = await fetch(url, {
    ...init,
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json', ...(init?.headers ?? {}) },
  })
  if (!response.ok) throw new Error(`${url} answered ${response.status} ${response.statusText}`)
  return response.json()
}

/**
 * What a list costs, per card and in total, in both currencies Scryfall carries.
 * The measured deck review recommended sixteen cards without ever asking the budget, and
 * said so itself afterwards. This is the tool that makes asking cheap.
 */
export async function deckPrices(decklist, { currency = 'eur' } = {}) {
  const { entries, unreadable } = parseDecklist(decklist)
  const distinct = [...new Set(entries.map((e) => e.name))]
  const quantities = new Map()
  for (const entry of entries) quantities.set(entry.name.toLowerCase(), (quantities.get(entry.name.toLowerCase()) ?? 0) + entry.quantity)

  const priced = []
  const unpriced = []
  const notFound = []

  for (let i = 0; i < distinct.length; i += 75) {
    const batch = distinct.slice(i, i + 75)
    const page = await paced(`${SCRYFALL}/cards/collection`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifiers: batch.map((name) => ({ name })) }),
    })
    for (const card of page.data ?? []) {
      const unit = card.prices?.[currency] ?? card.prices?.[currency === 'eur' ? 'usd' : 'eur'] ?? null
      const quantity = quantities.get(card.name.toLowerCase()) ?? 1
      if (unit === null) unpriced.push(card.name)
      else priced.push({ name: card.name, quantity, unit: Number(unit), line: Number((Number(unit) * quantity).toFixed(2)) })
    }
    for (const miss of page.not_found ?? []) notFound.push(miss.name ?? JSON.stringify(miss))
  }

  const total = priced.reduce((sum, row) => sum + row.line, 0)
  const dearest = [...priced].sort((a, b) => b.line - a.line).slice(0, 10)

  return {
    currency,
    asOf: new Date().toISOString().slice(0, 10),
    source: 'Scryfall, relaying market data',
    lookup: { asked: distinct.length, priced: priced.length, reconciled: priced.length + unpriced.length + notFound.length === distinct.length, notFound },
    unpricedCards: unpriced,
    unreadableLines: unreadable,
    total: Number(total.toFixed(2)),
    dearest,
    caveat:
      'A market price on one day, not what you will pay. Reprints and spikes move these by the week, which is why the date is here.',
  }
}

/**
 * What people actually play, from Scryfall's own `order=edhrec` ranking — a sanctioned
 * endpoint, unlike scraping the site that ranking is named after. Filter by colour
 * identity and by anything else Scryfall's query language takes.
 */
export async function playedMost({ identity, query = '', limit = 25 }) {
  const parts = ['legal:commander', '-is:extra']
  if (identity) parts.push(`id<=${identity}`)
  if (query) parts.push(query)
  const url = new URL(`${SCRYFALL}/cards/search`)
  url.searchParams.set('q', parts.join(' '))
  url.searchParams.set('order', 'edhrec')
  url.searchParams.set('unique', 'cards')

  const page = await paced(url.toString())
  return {
    query: parts.join(' '),
    order: 'edhrec — Scryfall\'s own play-rate ranking',
    totalMatching: page.total_cards,
    cards: (page.data ?? []).slice(0, limit).map((card) => ({
      name: card.name,
      manaValue: card.cmc,
      manaCost: card.mana_cost ?? null,
      colorIdentity: card.color_identity,
      typeLine: card.type_line,
      oracleText: card.oracle_text ?? null,
    })),
    caveat:
      'A ranking, not a recommendation: popular is not the same as right for this deck, and the tail of the list is where a deck stops looking like everybody else\'s.',
  }
}

/**
 * The bracket, from Commander Spellbook's own estimator.
 *
 * This is deliberately delegated rather than implemented. The bracket system is an
 * official beta whose Game Changers list was last revised on 14 December 2026; a copy of
 * that list in this repository would be wrong within a season and wrong with the authority
 * of something written down. Theirs is maintained.
 */
export async function estimateBracket(decklist, commanders = []) {
  const { entries, unreadable } = parseDecklist(decklist)
  const lowered = new Set(commanders.map((name) => name.toLowerCase()))
  const body = {
    main: entries.filter((e) => !lowered.has(e.name.toLowerCase())).map((e) => ({ card: e.name, quantity: e.quantity })),
    commanders: commanders.map((name) => ({ card: name, quantity: 1 })),
  }
  const response = await fetch('https://backend.commanderspellbook.com/estimate-bracket', {
    method: 'POST',
    headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`Commander Spellbook answered ${response.status} ${response.statusText}`)
  const data = await response.json()

  const flagged = { banned: [], gameChanger: [], massLandDenial: [], extraTurn: [] }
  for (const entry of data.cards ?? []) {
    for (const flag of Object.keys(flagged)) if (entry[flag]) flagged[flag].push(entry.card?.name ?? '?')
  }

  return {
    estimatedBracket: data.bracketTag ?? null,
    source: 'Commander Spellbook estimate-bracket',
    asOf: new Date().toISOString().slice(0, 10),
    flagged: Object.fromEntries(Object.entries(flagged).map(([k, v]) => [k, { count: v.length, cards: v }])),
    combosFound: (data.combos ?? []).length,
    unreadableLines: unreadable,
    caveat:
      'An estimate from somebody else\'s reading of an official beta that is still changing. It answers "roughly where does this sit", never "what will your table accept" — ask the table.',
  }
}
