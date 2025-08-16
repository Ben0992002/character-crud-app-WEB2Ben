const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'characters.json');

// Ensure file exists
if (!fs.existsSync(DATA_PATH)) {
  fs.writeFileSync(DATA_PATH, JSON.stringify([], null, 2));
}

const readData = () => {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
};

const writeData = (data) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
};

app.get('/characters', (req, res) => {
  res.json(readData());
});

app.post('/characters', (req, res) => {
  const characters = readData();
  const payload = req.body || {};
  const newCharacter = {
    id: Date.now(),
    name: payload.name || '',
    realName: payload.realName || '',
    universe: payload.universe || ''
  };
  characters.push(newCharacter);
  writeData(characters);
  res.status(201).json(newCharacter);
});

app.put('/characters/:id', (req, res) => {
  const id = Number(req.params.id);
  const characters = readData();
  const idx = characters.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Character not found' });
  characters[idx] = { ...characters[idx], ...req.body, id };
  writeData(characters);
  res.json(characters[idx]);
});

app.delete('/characters/:id', (req, res) => {
  const id = Number(req.params.id);
  const characters = readData();
  const next = characters.filter(c => c.id !== id);
  writeData(next);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
