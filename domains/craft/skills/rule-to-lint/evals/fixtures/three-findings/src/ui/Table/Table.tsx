type Row = { id: string; label: string }

export function Table({ rows, query }: { rows: Row[]; query: string }) {
  const visible = rows.filter((r) => r.label.includes(query))
  return (
    <tbody>
      {visible.map((row, i) => (
        <tr key={i}>
          <td>{row.label}</td>
        </tr>
      ))}
    </tbody>
  )
}
