import { AppError } from './errors.js'

/**
 * An invoice:
 *   { lines: [{ description, quantityCents }], discountCents, currency }
 * `discountCents` is a flat amount taken off the subtotal. It may be absent.
 */
export function subtotal(invoice) {
  if (!Array.isArray(invoice?.lines)) throw new AppError('invoice.no_lines', 'Invoice has no lines')
  return invoice.lines.reduce((sum, line) => sum + line.quantityCents, 0)
}
