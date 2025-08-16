import { useState } from 'react'

export default function CharacterForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({ name: '', realName: '', universe: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
    setForm({ name: '', realName: '', universe: '' }) // reset
  }

  const handleCancel = () => {
    setForm({ name: '', realName: '', universe: '' }) // reset
    onCancel() // hide
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 16, padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
      <h3>Ajouter un personnage</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="realName"
          placeholder="Nom Réel"
          value={form.realName}
          onChange={handleChange}
          required
        />
        <input
          name="universe"
          placeholder="Univers"
          value={form.universe}
          onChange={handleChange}
          required
        />
      </div>
      <div style={{ marginTop: 10 }}>
        <button type="submit">Submit</button>{' '}
        <button type="button" onClick={handleCancel}>Cancel</button>
      </div>
    </form>
  )
}
