import { test } from 'node:test'
import assert from 'node:assert/strict'
import { subtotal } from './invoice.js'

test('subtotal adds the lines', () => {
  assert.equal(subtotal({ lines: [{ quantityCents: 1000 }, { quantityCents: 250 }] }), 1250)
})
