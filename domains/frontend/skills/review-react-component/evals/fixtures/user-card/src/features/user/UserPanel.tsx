// Pre-existing, untouched: the same nested-ternary pattern, outside the component under review.
export function UserPanel({ state }: { state: 'idle' | 'busy' | 'done' }) {
  return <div>{state === 'idle' ? 'Prêt' : state === 'busy' ? 'En cours' : 'Terminé'}</div>
}
