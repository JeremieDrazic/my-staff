import type { Invoice } from '../../features/invoice/types'

// Takes the whole invoice, uses two fields of it.
export function InvoiceRow({ invoice }: { invoice: Invoice }) {
  return (
    <tr>
      <td>{invoice.reference}</td>
      <td>{invoice.totalCents}</td>
    </tr>
  )
}
