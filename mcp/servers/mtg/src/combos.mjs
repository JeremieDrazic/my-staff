/**
 * The deckbuilding question, which is not a legality question: what does this list
 * already do, and what is it one card away from doing?
 *
 * Commander Spellbook is a community database of combos, each one broken into its
 * prerequisites, the steps, and what you get. It answers `find-my-combos` from a list of
 * cards, which is exactly the shape a decklist already has.
 *
 * Nothing is stored here. The data is theirs, fetched at the moment it is asked for.
 */
import { USER_AGENT } from './sources.mjs'
import { parseDecklist } from './deck.mjs'

const ENDPOINT = 'https://backend.commanderspellbook.com/find-my-combos'

/** Their payload splits the commanders out of the main deck, as the format does. */
function payload(entries, commanders) {
  const lowered = new Set(commanders.map((name) => name.toLowerCase()))
  return {
    main: entries
      .filter((entry) => !lowered.has(entry.name.toLowerCase()))
      .map((entry) => ({ card: entry.name, quantity: entry.quantity })),
    commanders: commanders.map((name) => ({ card: name, quantity: 1 })),
  }
}

/** Their combo shape is verbose; a reader wants the cards, the steps and the result. */
function summarise(variant) {
  const uses = (variant.uses ?? []).map((use) => use.card?.name ?? use.card).filter(Boolean)
  const produces = (variant.produces ?? []).map((feature) => feature.feature?.name ?? feature.name).filter(Boolean)
  return {
    id: variant.id,
    cards: uses,
    produces,
    prerequisites: variant.easyPrerequisites || variant.notablePrerequisites || null,
    steps: variant.description || null,
    url: variant.id ? `https://commanderspellbook.com/combo/${variant.id}/` : null,
  }
}

export async function findCombos(decklist, commanders = [], { limit = 10 } = {}) {
  const { entries, unreadable } = parseDecklist(decklist)
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload(entries, commanders)),
  })
  if (!response.ok) {
    throw new Error(`Commander Spellbook answered ${response.status} ${response.statusText}`)
  }
  const body = await response.json()
  const results = body.results ?? body

  const group = (list) => (list ?? []).slice(0, limit).map(summarise)
  return {
    source: 'Commander Spellbook, commanderspellbook.com',
    // Theirs, and computed from the cards submitted — illegal ones included. A list with an
    // off-identity card reports a wider identity than its commander allows, which reads as a
    // legality verdict and is not one. `check_deck` answers that question.
    colorIdentityOfSubmittedCards: results.identity ?? null,
    unreadableLines: unreadable,
    included: { count: (results.included ?? []).length, combos: group(results.included) },
    oneCardAway: { count: (results.almostIncluded ?? []).length, combos: group(results.almostIncluded) },
    wouldNeedAnotherColour: {
      count: (results.almostIncludedByAddingColors ?? []).length,
      combos: group(results.almostIncludedByAddingColors),
    },
  }
}
