import React, { useState } from 'react'

const initial = { nombre: '', ciudad: '', nivel: 'fácil' }

export default function SpotForm({ onAdd }) {
  const [form, setForm] = useState(initial)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nombre.trim() || !form.ciudad.trim()) return
    onAdd({ nombre: form.nombre.trim(), ciudad: form.ciudad.trim(), nivel: form.nivel })
    setForm(initial)
  }

  return (
    <form className="spot-form" onSubmit={handleSubmit}>
      <input name="nombre" placeholder="Nombre del spot" value={form.nombre} onChange={handleChange} />
      <input name="ciudad" placeholder="Ciudad" value={form.ciudad} onChange={handleChange} />
      <select name="nivel" value={form.nivel} onChange={handleChange}>
        <option value="fácil">Fácil</option>
        <option value="intermedio">Intermedio</option>
        <option value="avanzado">Avanzado</option>
      </select>
      <button className="btn-primary" type="submit">Agregar</button>
    </form>
  )
}
