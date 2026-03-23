import React, { useEffect, useState } from 'react'
import SpotForm from './components/SpotForm'
import SpotList from './components/SpotList'

const STORAGE_KEY = 'surfSpots_v1'

export default function App() {
  const [spots, setSpots] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : [
        { id: 1, nombre: 'Playa Grande', ciudad: 'Cádiz', nivel: 'intermedio' },
        { id: 2, nombre: 'Punta Hermosa', ciudad: 'Lima', nivel: 'avanzado' },
        { id: 3, nombre: 'Waikiki', ciudad: 'Honolulu', nivel: 'fácil' }
      ]
    } catch (e) {
      return []
    }
  })

  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(spots))
  }, [spots])

  function addSpot(spot) {
    setSpots(prev => [{ ...spot, id: Date.now() }, ...prev])
  }

  function removeSpot(id) {
    setSpots(prev => prev.filter(s => s.id !== id))
  }

  const filtered = filter === 'all' ? spots : spots.filter(s => s.nivel === filter)

  return (
    <div className="app container">
      <header>
        <h1>Surf Spots Tracker</h1>
        <p className="lead">Guarda y consulta tus spots de surf favoritos.</p>
      </header>

      <section className="panel">
        <SpotForm onAdd={addSpot} />

        <div className="controls">
          <label>Filtrar por nivel:</label>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">Todos</option>
            <option value="fácil">Fácil</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
          </select>
        </div>

        <SpotList spots={filtered} onDelete={removeSpot} />
      </section>
    </div>
  )
}
