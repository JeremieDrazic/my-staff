/**
 * The arithmetic of a decklist: what it is made of, what it costs, and whether its lands
 * actually produce the colours it needs by the turn it needs them.
 *
 * All of this an agent can do by hand, and the measured review did — counting
 * "sixty-five of ninety-eight slots producing mana" correctly. Hypergeometric probability
 * is the exception: an agent that answers "what are the odds of two green sources by turn
 * three" from intuition produces a confident number with nothing behind it.
 */
import { resolveCards } from './sources.mjs'
import { parseDecklist } from './deck.mjs'

const BASICS = new Set(['Plains', 'Island', 'Swamp', 'Mountain', 'Forest', 'Wastes'])

/**
 * Categories read off oracle text. Deliberately coarse, and it says so: a card can land in
 * two, and one that lands in none is not thereby useless. A count is a conversation starter,
 * not a verdict.
 */
const CATEGORIES = {
  ramp: [/add \{[wubrgc0-9]/i, /search your library for an? (?:basic )?(?:land|forest|island|swamp|mountain|plains)/i, /untap target land/i],
  draw: [/draw (?:a|one|two|three|\w+) cards?/i, /draws? a card/i],
  interaction: [
    /destroy target/i, /exile target/i, /counter target/i,
    /return target .*? to (?:its owner|their owner)/i,
    /destroy all/i, /exile all/i, /each (?:opponent|player) sacrifices/i,
    /fights? target/i, /deals? \d+ damage to target/i,
  ],
  protection: [/hexproof/i, /indestructible/i, /protection from/i, /prevent (?:all|the next)/i, /phases? out/i],
  recursion: [/return target .*? card from your graveyard/i, /from your graveyard to your hand/i, /return .*? from your graveyard to the battlefield/i],
  tutor: [/search your library for a card/i, /search your library for an? (?:artifact|creature|enchantment|instant|sorcery|planeswalker)/i],
}

const matches = (text, patterns) => patterns.some((pattern) => pattern.test(text ?? ''))

/** Which colours a land actually produces, from its own text. */
function producedColours(card) {
  const out = new Set()
  for (const match of (card.oracleText ?? '').matchAll(/add ([^.]*)/gi)) {
    for (const symbol of match[1].matchAll(/\{([WUBRG])\}/g)) out.add(symbol[1])
  }
  // A basic produces its own colour whether or not its text says so.
  const basic = { Plains: 'W', Island: 'U', Swamp: 'B', Mountain: 'R', Forest: 'G' }
  for (const [name, colour] of Object.entries(basic)) {
    if (card.typeLine?.includes(name)) out.add(colour)
  }
  // "any color", "one mana of any color", fetchlands by type
  if (/mana of any color/i.test(card.oracleText ?? '')) out.add('any')
  return [...out]
}

export async function deckProfile(decklist, commanders = []) {
  const { entries, unreadable } = parseDecklist(decklist)
  const distinct = [...new Set([...entries.map((e) => e.name), ...commanders])]
  const lookup = await resolveCards(distinct)
  const byName = new Map(lookup.cards.map((c) => [c.name.toLowerCase(), c]))

  const curve = {}
  const categories = Object.fromEntries(Object.keys(CATEGORIES).map((key) => [key, []]))
  const colourSources = { W: 0, U: 0, B: 0, R: 0, G: 0, any: 0 }
  let lands = 0
  let nonlandManaSources = 0

  for (const entry of entries) {
    const card = byName.get(entry.name.toLowerCase())
    if (!card) continue
    const isLand = card.typeLine?.includes('Land')
    if (isLand) {
      lands += entry.quantity
      for (const colour of producedColours(card)) {
        if (colour in colourSources) colourSources[colour] += entry.quantity
      }
    } else {
      const bucket = String(card.manaValue ?? 0)
      curve[bucket] = (curve[bucket] ?? 0) + entry.quantity
      if (matches(card.oracleText, CATEGORIES.ramp)) nonlandManaSources += entry.quantity
    }
    for (const [name, patterns] of Object.entries(CATEGORIES)) {
      if (matches(card.oracleText, patterns) && !categories[name].includes(card.name)) {
        categories[name].push(card.name)
      }
    }
  }

  const spells = entries.reduce((sum, e) => sum + e.quantity, 0) - lands
  const weighted = Object.entries(curve).reduce((sum, [mv, n]) => sum + Number(mv) * n, 0)

  return {
    lookup: { asked: lookup.asked, returned: lookup.returned, reconciled: lookup.reconciled, notFound: lookup.notFound },
    unreadableLines: unreadable,
    totals: { cards: entries.reduce((s, e) => s + e.quantity, 0), lands, spells, nonlandManaSources },
    averageManaValue: spells > 0 ? Number((weighted / spells).toFixed(2)) : 0,
    curve,
    colourSources,
    categories: Object.fromEntries(Object.entries(categories).map(([k, v]) => [k, { count: v.length, cards: v }])),
    caveat:
      'Categories are read off oracle text with coarse patterns. A card can land in two, and a card in none is not thereby useless. Treat a count as a question, not a verdict.',
  }
}

/* -------------------------------------------------------------------------- */

/** Exact hypergeometric: the chance of at least `wanted` hits in `drawn` from `deck`. */
export function atLeast({ deck, successes, drawn, wanted }) {
  for (const [name, value] of Object.entries({ deck, successes, drawn, wanted })) {
    if (!Number.isInteger(value) || value < 0) throw new Error(`${name} must be a non-negative integer`)
  }
  if (successes > deck) throw new Error('successes cannot exceed deck')
  if (drawn > deck) throw new Error('drawn cannot exceed deck')

  // log-gamma keeps 100-card binomials exact enough and never overflows
  const logFactorial = (n) => {
    let total = 0
    for (let i = 2; i <= n; i += 1) total += Math.log(i)
    return total
  }
  const logChoose = (n, k) => (k < 0 || k > n ? -Infinity : logFactorial(n) - logFactorial(k) - logFactorial(n - k))

  let cumulative = 0
  const lowest = Math.max(0, drawn - (deck - successes))
  for (let hits = lowest; hits < Math.min(wanted, drawn + 1); hits += 1) {
    const logP = logChoose(successes, hits) + logChoose(deck - successes, drawn - hits) - logChoose(deck, drawn)
    cumulative += Math.exp(logP)
  }
  return Number(Math.min(1, Math.max(0, 1 - cumulative)).toFixed(4))
}

/**
 * The question people actually ask: by the turn I want to cast this, how likely am I to
 * have the sources? On the play, turn N sees 7 + (N-1) cards.
 */
export function manabaseOdds({ deckSize = 99, sources, byTurn = 3, wanted = 2, onThePlay = true }) {
  const drawn = 7 + (byTurn - 1) + (onThePlay ? 0 : 1)
  return {
    question: `at least ${wanted} of ${sources} sources by turn ${byTurn}`,
    deckSize,
    cardsSeen: drawn,
    onThePlay,
    probability: atLeast({ deck: deckSize, successes: sources, drawn, wanted }),
    caveat: 'Assumes no mulligans, no scry, no card selection and no searching. It is a floor, not a forecast.',
  }
}
