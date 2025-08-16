# Mini App Fullstack - Characters (React + Express)

## Structure
- `backend/`: API Express (JavaScript) avec persistance dans `characters.json`
- `frontend/`: React (Vite)

## Prérequis
- Node.js 18+ et npm

## Démarrage rapide

### 1) Backend
```bash
cd backend
npm install
npm run dev   # ou: npm start
```
Backend: http://localhost:5000

### 2) Frontend
Ouvrez un second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:3000

## Endpoints API
- `GET /characters` : liste des personnages
- `POST /characters` : ajouter `{ name, realName, universe }`
- `PUT /characters/:id` : mettre à jour un personnage
- `DELETE /characters/:id` : supprimer un personnage

## Fonctionnalités côté React
- Liste avec colonnes: Nom, Nom Réel, Univers, Actions (Update/Delete)
- Formulaire **Add Character** avec champs: `name`, `realName`, `universe`
- Boutons **Submit** et **Cancel**
  - `Submit` envoie au backend, réinitialise et cache le formulaire
  - `Cancel` réinitialise et cache le formulaire
