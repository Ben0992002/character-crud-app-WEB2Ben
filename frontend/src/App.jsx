import { useEffect, useState } from 'react'
import CharacterTable from './components/CharacterTable.jsx'
import CharacterForm from './components/CharacterForm.jsx'

export default function App() {
  const [characters, setCharacters] = useState([])
  const [showForm, setShowForm] = useState(false)

  const fetchCharacters = async () => {
    const res = await fetch('http://localhost:5000/characters')
    const data = await res.json()
    setCharacters(data)
  }

  useEffect(() => { fetchCharacters() }, [])

  const handleAdd = async (character) => {
    await fetch('http://localhost:5000/characters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(character)
    })
    await fetchCharacters()
    setShowForm(false)
  }

  const handleUpdate = async (id, updated) => {
    await fetch(`http://localhost:5000/characters/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })
    fetchCharacters()
  }

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/characters/${id}`, { method: 'DELETE' })
    fetchCharacters()
  }

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Liste des Personnages</h1>

      <CharacterTable characters={characters} onUpdate={handleUpdate} onDelete={handleDelete} />

      <button onClick={() => setShowForm(true)} style={{ marginTop: 12 }}>
        Ajouter un personnage
      </button>

      {showForm && (
        <CharacterForm
          onSubmit={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}
