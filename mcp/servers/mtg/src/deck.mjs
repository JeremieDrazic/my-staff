/**
 * The mechanical half of a Commander review: the part a machine settles.
 *
 * Each verdict cites the rule that governs it and carries that rule's text as published,
 * so the reader checks the document rather than this file. If a rule number ever moves,
 * the quoted text stops matching its claim, which is the point of quoting it.
 */
import { resolveCards } from './sources.mjs'
import { getRule } from './rules.mjs'

/** The rules each check answers to. Numbers are stable; their text is fetched, never copied. */
const GOVERNED_BY = {
  size: '903.5a',       // exactly 100 cards, including the commander
  singleton: '903.5b',  // other than basic lands, each card has a different English name
  identity: '903.4',    // colour identity comes from mana symbols in cost *or rules text*
}

const BASIC_LAND_NAMES = new Set([
  'Plains', 'Island', 'Swamp', 'Mountain', 'Forest', 'Wastes',
  'Snow-Covered Plains', 'Snow-Covered Island', 'Snow-Covered Swamp',
  'Snow-Covered Mountain', 'Snow-Covered Forest', 'Snow-Covered Wastes',
])

/**
 * `4 Lightning Bolt`, `1 Kinnan, Bonder Prodigy // commander`, `Sol Ring`, `// a comment`.
 * Deliberately forgiving about format and strict about reporting what it could not read:
 * a parser that silently drops a line produces a legality verdict about a different deck.
 */
export function parseDecklist(text) {
  const entries = []
  const unreadable = []
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('//') || line.startsWith('#')) continue
    const match = line.match(/^(?:(\d+)\s*x?\s+)?(.+?)\s*(?:\/\/.*)?$/)
    if (!match || !match[2]) {
      unreadable.push(raw)
      continue
    }
    entries.push({ quantity: Number(match[1] ?? 1), name: match[2].trim() })
  }
  return { entries, unreadable }
}

/**
 * @param {string} decklist raw text, one card per line
 * @param {string[]} commanders names, as written on the cards
 */
export async function checkDeck(decklist, commanders = []) {
  const { entries, unreadable } = parseDecklist(decklist)
  const total = entries.reduce((sum, entry) => sum + entry.quantity, 0)
  const distinct = [...new Set(entries.map((entry) => entry.name))]

  const lookup = await resolveCards([...new Set([...distinct, ...commanders])])
  const byName = new Map(lookup.cards.map((card) => [card.name.toLowerCase(), card]))
  const card = (name) => byName.get(name.toLowerCase())

  const identity = new Set(commanders.flatMap((name) => card(name)?.colorIdentity ?? []))

  const findings = []

  if (total !== 100) {
    findings.push({
      check: 'size', rule: GOVERNED_BY.size, severity: 'blocking',
      detail: `The list totals ${total} cards. A Commander deck is exactly 100, the commander included.`,
    })
  }

  for (const entry of entries) {
    if (entry.quantity > 1 && !BASIC_LAND_NAMES.has(entry.name)) {
      findings.push({
        check: 'singleton', rule: GOVERNED_BY.singleton, severity: 'blocking',
        detail: `${entry.quantity}× ${entry.name}. Only basic lands may repeat.`, card: entry.name,
      })
    }
  }
  for (const name of distinct) {
    const copies = entries.filter((entry) => entry.name === name)
    if (copies.length > 1 && !BASIC_LAND_NAMES.has(name)) {
      findings.push({
        check: 'singleton', rule: GOVERNED_BY.singleton, severity: 'blocking',
        detail: `${name} appears on ${copies.length} separate lines.`, card: name,
      })
    }
  }

  for (const name of distinct) {
    const found = card(name)
    if (!found) continue
    if (found.commanderLegal !== 'legal') {
      findings.push({
        check: 'banlist', rule: 'the format banned list', severity: 'blocking',
        detail: `${found.name} is ${found.commanderLegal} in Commander.`, card: found.name,
      })
    }
    const outside = found.colorIdentity.filter((colour) => !identity.has(colour))
    if (commanders.length > 0 && outside.length > 0) {
      findings.push({
        check: 'identity', rule: GOVERNED_BY.identity, severity: 'blocking',
        detail: `${found.name} has colour identity ${found.colorIdentity.join('') || 'none'}, outside the commander's ${[...identity].join('') || 'colourless'}.`,
        card: found.name,
      })
    }
  }

  const cited = {}
  for (const number of new Set(findings.map((f) => f.rule).filter((r) => /^\d/.test(r)))) {
    cited[number] = await getRule(number)
  }

  return {
    totalCards: total,
    distinctCards: distinct.length,
    commanders,
    colorIdentity: [...identity],
    lookup: { asked: lookup.asked, returned: lookup.returned, reconciled: lookup.reconciled, notFound: lookup.notFound },
    unreadableLines: unreadable,
    legal: findings.length === 0 && lookup.reconciled && unreadable.length === 0,
    findings,
    citedRules: cited,
  }
}
