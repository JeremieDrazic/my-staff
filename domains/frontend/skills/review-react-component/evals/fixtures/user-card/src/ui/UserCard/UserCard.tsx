import { useEffect, useState } from 'react'
import { useCurrentUser } from '../../api/useCurrentUser'

type Props = {
  isPrimary?: boolean
  isGhost?: boolean
  isInSidebar?: boolean
  badges?: string[]
  onDelete?: (e: React.MouseEvent) => void
}

export function UserCard({ isPrimary, isGhost, isInSidebar, badges = [], onDelete }: Props) {
  const { data: user, isLoading } = useCurrentUser()
  const [name, setName] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    setName(user.name)
  }, [user])

  function Badge({ label }: { label: string }) {
    return <span style={{ color: '#5A7D5A' }}>{label}</span>
  }

  const visible = badges.filter((b) => b.includes(query))

  return (
    <div
      className={isInSidebar ? 'card card-sidebar' : isPrimary ? 'card card-primary' : isGhost ? 'card card-ghost' : 'card'}
      style={{ outline: 'none' }}
    >
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un badge" />
      {visible.length && <p>{visible.length} badges trouvés</p>}
      <ul>
        {visible.map((b, i) => (
          <li key={i}>
            <Badge label={b} />
          </li>
        ))}
      </ul>
      <img src={user.avatarUrl} />
      <h3>{name}</h3>
      {isLoading ? <span>Chargement…</span> : null}
      <div onClick={onDelete} className="danger">
        Supprimer cet utilisateur
      </div>
    </div>
  )
}
