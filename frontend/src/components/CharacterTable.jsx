export default function CharacterTable({ characters, onUpdate, onDelete }) {
  return (
    <table border="1" cellPadding="6" style={{ marginTop: 16, width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: '#f2f2f2' }}>
          <th>Nom</th>
          <th>Nom Réel</th>
          <th>Univers</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {characters.map((c) => (
          <tr key={c.id}>
            <td>{c.name}</td>
            <td>{c.realName}</td>
            <td>{c.universe}</td>
            <td>
              <button
                onClick={() => {
                  const newName = window.prompt('Nouveau nom', c.name);
                  if (newName !== null && newName.trim() !== '') {
                    onUpdate(c.id, { ...c, name: newName });
                  }
                }}
              >
                Update
              </button>{' '}
              <button onClick={() => onDelete(c.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
