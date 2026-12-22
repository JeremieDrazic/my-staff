/**
 * The three sources this server speaks for, and the discipline each one needs.
 *
 * Every answer carries where it came from and when, because a card legality and a
 * rules citation are facts with a publisher — and an agent's memory of them is
 * confidently wrong in exactly the cases that decide a game.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'

export const USER_AGENT = 'my-staff-mtg/0.1 (+https://github.com/JeremieDrazic/my-staff)'

/** Scryfall asks for ~100 ms between requests. One queue, so the whole server obeys. */
const SCRYFALL_GAP_MS = 120
let lastCall = 0

async function paced(url, init) {
  const wait = Math.max(0, lastCall + SCRYFALL_GAP_MS - Date.now())
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
  lastCall = Date.now()
  const response = await fetch(url, {
    ...init,
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json', ...(init?.headers ?? {}) },
  })
  if (!response.ok) {
    throw new Error(`${url} answered ${response.status} ${response.statusText}`)
  }
  return response.json()
}

/** Scryfall takes 75 identifiers per call; the caller should not have to know that. */
const COLLECTION_LIMIT = 75

/**
 * Names to verified facts, **reconciled**. The measured failure this exists for: an
 * ad-hoc batch script mishandled an apostrophe and silently returned 74 of 77 cards,
 * which reads as complete. Every answer therefore states what was asked for, what came
 * back, and what did not.
 */
export async function resolveCards(names) {
  const asked = names.map((name) => String(name).trim()).filter(Boolean)
  const found = []
  const notFound = []

  for (let i = 0; i < asked.length; i += COLLECTION_LIMIT) {
    const batch = asked.slice(i, i + COLLECTION_LIMIT)
    const body = JSON.stringify({ identifiers: batch.map((name) => ({ name })) })
    const page = await paced('https://api.scryfall.com/cards/collection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
    for (const card of page.data ?? []) found.push(card)
    for (const miss of page.not_found ?? []) notFound.push(miss.name ?? JSON.stringify(miss))
  }

  return {
    asked: asked.length,
    returned: found.length,
    reconciled: found.length + notFound.length === asked.length,
    notFound,
    cards: found.map((card) => ({
      name: card.name,
      manaValue: card.cmc,
      manaCost: card.mana_cost ?? null,
      colorIdentity: card.color_identity,
      typeLine: card.type_line,
      oracleText: card.oracle_text ?? null,
      commanderLegal: card.legalities?.commander ?? 'unknown',
      scryfallId: card.id,
    })),
  }
}

export async function cardRulings(name) {
  const card = await paced(`https://api.scryfall.com/cards/named?exact=${encodeURIComponent(name)}`)
  const rulings = await paced(card.rulings_uri)
  return {
    card: card.name,
    source: 'Scryfall, relaying Gatherer',
    rulings: (rulings.data ?? []).map((r) => ({ published: r.published_at, text: r.comment })),
  }
}

/* -------------------------------------------------------------------------- */
/* The Comprehensive Rules                                                      */
/* -------------------------------------------------------------------------- */

const CACHE_DIR = join(process.env.XDG_CACHE_HOME ?? join(homedir(), '.cache'), 'my-staff-mtg')
const RULES_PAGE = 'https://magic.wizards.com/en/rules'

/**
 * ~958,000 characters, about 240,000 tokens. It cannot go in a skill, a checklist or a
 * context window, which is the whole argument for serving it a rule at a time. Cached
 * under its own published date, and that date goes out with every citation.
 */
export async function rulesDocument({ refresh = false } = {}) {
  mkdirSync(CACHE_DIR, { recursive: true })
  const pointer = join(CACHE_DIR, 'current.json')

  if (!refresh && existsSync(pointer)) {
    const meta = JSON.parse(readFileSync(pointer, 'utf8'))
    const file = join(CACHE_DIR, meta.file)
    if (existsSync(file)) return { ...meta, text: readFileSync(file, 'utf8') }
  }

  const page = await fetch(RULES_PAGE, { headers: { 'User-Agent': USER_AGENT } }).then((r) => r.text())
  const match = page.match(/https:\/\/media\.wizards\.com\/[^"']*MagicCompRules[^"']*\.txt/i)
  if (!match) throw new Error('No Comprehensive Rules .txt link found on magic.wizards.com/en/rules')

  const url = match[0].replace(/ /g, '%20')
  // The URL is `…/downloads/MagicCompRules%2020261106.txt`. `%20` is an encoded space whose
  // own digits bleed into any match that is not anchored at the other end — the first two
  // attempts at this line both read 20202611. Anchor on `.txt`.
  const published = (url.match(/(\d{8})\.txt$/i) ?? [])[1] ?? 'unknown'
  const text = await fetch(url, { headers: { 'User-Agent': USER_AGENT } }).then((r) => r.text())

  const file = `MagicCompRules-${published}.txt`
  writeFileSync(join(CACHE_DIR, file), text)
  const meta = { file, published, url, fetched: new Date().toISOString() }
  writeFileSync(pointer, JSON.stringify(meta, null, 2))
  return { ...meta, text }
}

export const cacheDirectory = () => CACHE_DIR
