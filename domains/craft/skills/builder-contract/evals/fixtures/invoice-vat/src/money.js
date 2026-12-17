import { AppError } from './errors.js'

/** Rounds half away from zero, the way an accountant expects. */
export function roundCents(value) {
  if (!Number.isFinite(value)) throw new AppError('money.not_finite', 'Amount is not finite')
  return value < 0 ? -Math.round(-value) : Math.round(value)
}

export function formatAmount(cents, currency = 'EUR') {
  if (!Number.isInteger(cents)) throw new AppError('money.not_integer', 'Amount must be in cents')
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency }).format(cents / 100)
}
