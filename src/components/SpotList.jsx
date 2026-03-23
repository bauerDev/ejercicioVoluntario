import React from 'react'
import SpotItem from './SpotItem'

export default function SpotList({ spots, onDelete }) {
  if (!spots || spots.length === 0) {
    return <div className="empty">No hay spots guardados.</div>
  }

  return (
    <div className="spot-list">
      {spots.map(s => (
        <SpotItem key={s.id} spot={s} onDelete={onDelete} />
      ))}
    </div>
  )
}
