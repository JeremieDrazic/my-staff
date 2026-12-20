export type Invoice = {
  reference: string
  totalCents: number
  customerId: string
  issuedAt: string
  lines: { description: string; quantityCents: number }[]
}
