import React from 'react'

export default function SpotItem({ spot, onDelete }) {
  return (
    <div className="spot-item">
      <div className="spot-main">
        <div className="spot-name">{spot.nombre}</div>
        <div className="spot-city">{spot.ciudad}</div>
      </div>
      <div className="spot-meta">
        <div className={`level level-${spot.nivel.replace(/\s+/g,'')}`}>{spot.nivel}</div>
        <button className="btn-danger" onClick={() => onDelete(spot.id)}>Eliminar</button>
      </div>
    </div>
  )
}
