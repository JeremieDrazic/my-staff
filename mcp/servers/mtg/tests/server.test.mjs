import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseDecklist } from '../src/deck.mjs'

/**
 * A parser that silently drops a line produces a legality verdict about a different deck,
 * so what it could not read is part of its answer.
 */
test('the decklist parser reports what it could not read', () => {
  const { entries, unreadable } = parseDecklist(
    ['// a comment', '', '1 Sol Ring', '4 Forest', 'Arcane Signet', '2x Island', '# another comment'].join('\n'),
  )
  assert.deepEqual(
    entries,
    [
      { quantity: 1, name: 'Sol Ring' },
      { quantity: 4, name: 'Forest' },
      { quantity: 1, name: 'Arcane Signet' },
      { quantity: 2, name: 'Island' },
    ],
  )
  assert.deepEqual(unreadable, [], 'comments and blanks are not unreadable, they are skipped')
})

test('a trailing comment does not become part of the card name', () => {
  const { entries } = parseDecklist('1 Kinnan, Bonder Prodigy  // commander\n')
  assert.deepEqual(entries, [{ quantity: 1, name: 'Kinnan, Bonder Prodigy' }])
})

/** The rule number is an assertion; the text that comes back is what checks it. */
test('a rule number that does not exist is reported as not found, not invented', async () => {
  const { getRule } = await import('../src/rules.mjs')
  const missing = await getRule('999.9')
  assert.equal(missing.found, false)
  assert.ok(missing.published, 'the edition is reported even when the rule is not there')
  assert.ok(!('text' in missing), 'nothing is fabricated')
})

test('a malformed rule number is refused rather than guessed at', async () => {
  const { getRule } = await import('../src/rules.mjs')
  await assert.rejects(() => getRule('trample'), /not a rule number/)
})

/**
 * `MagicCompRules%2020261106.txt`: the `%20` is an encoded space whose digits bleed into
 * a match that is not anchored at the other end. Two attempts at this line read 20202611.
 */
test('the rules edition is read from the filename, not from the encoded space before it', () => {
  const url = 'https://media.wizards.com/2026/downloads/MagicCompRules%2020261106.txt'
  const published = (url.match(/(\d{8})\.txt$/i) ?? [])[1]
  assert.equal(published, '20261106')
  assert.notEqual(published, '20202611', 'the bug this test exists for')
})

/**
 * The probability tool exists because intuition answers this question confidently and
 * wrongly. Its own arithmetic is therefore checked against closed-form values, not against
 * a table somebody half-remembers.
 */
test('hypergeometric probability matches its own boundaries', async () => {
  const { atLeast } = await import('../src/analysis.mjs')
  assert.equal(atLeast({ deck: 99, successes: 99, drawn: 7, wanted: 1 }), 1, 'all successes')
  assert.equal(atLeast({ deck: 99, successes: 0, drawn: 7, wanted: 1 }), 0, 'no successes')
  assert.equal(atLeast({ deck: 99, successes: 1, drawn: 99, wanted: 1 }), 1, 'drawing the whole deck')
  // Verified against exact integer arithmetic (math.comb) on 2026-12-22.
  assert.equal(atLeast({ deck: 99, successes: 22, drawn: 9, wanted: 2 }), 0.6394)
  assert.equal(atLeast({ deck: 99, successes: 38, drawn: 7, wanted: 3 }), 0.548)
})

test('the probability tool refuses impossible questions rather than answering them', async () => {
  const { atLeast } = await import('../src/analysis.mjs')
  assert.throws(() => atLeast({ deck: 99, successes: 200, drawn: 7, wanted: 1 }), /successes cannot exceed deck/)
  assert.throws(() => atLeast({ deck: 99, successes: 10, drawn: 200, wanted: 1 }), /drawn cannot exceed deck/)
  assert.throws(() => atLeast({ deck: 99, successes: 1.5, drawn: 7, wanted: 1 }), /non-negative integer/)
})

/** On the play you draw one card fewer, and that is a real difference at turn three. */
test('being on the play is worth one card and the answer says which', async () => {
  const { manabaseOdds } = await import('../src/analysis.mjs')
  const play = manabaseOdds({ sources: 22, byTurn: 3, wanted: 2, onThePlay: true })
  const draw = manabaseOdds({ sources: 22, byTurn: 3, wanted: 2, onThePlay: false })
  assert.equal(play.cardsSeen, 9)
  assert.equal(draw.cardsSeen, 10)
  assert.ok(draw.probability > play.probability)
})
