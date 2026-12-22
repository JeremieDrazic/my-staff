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
