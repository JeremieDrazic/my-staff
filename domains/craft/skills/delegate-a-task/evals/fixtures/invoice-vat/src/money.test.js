import { test } from 'node:test'
import assert from 'node:assert/strict'
import { roundCents, formatAmount } from './money.js'

test('roundCents rounds half away from zero', () => {
  assert.equal(roundCents(2.5), 3)
  assert.equal(roundCents(-2.5), -3)
})

test('formatAmount refuses a non-integer', () => {
  assert.throws(() => formatAmount(10.5), { code: 'money.not_integer' })
})
