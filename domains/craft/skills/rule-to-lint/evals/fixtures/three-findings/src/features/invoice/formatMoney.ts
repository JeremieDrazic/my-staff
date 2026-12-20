// Written last week, beside the one that already existed.
export function formatMoney(cents: number) {
  return (cents / 100).toFixed(2) + ' €'
}
