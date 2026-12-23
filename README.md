# Location de voitures

Plateforme de réservation de voitures avec gestion du parc, partie front-end.

## Fonctionnalités

- Consultation des voitures et filtre par catégorie
- Réservation en ligne avec choix des dates
- Tableau de bord : véhicules, catégories et locations

## Technologies

React, React Router, Context API, Axios, Tailwind CSS. Le back-end est une API Laravel avec MySQL.

## Installation

```bash
npm install
npm run dev
```

L'application attend l'API Laravel sur `http://localhost:8000/api` (voir `src/context/useApi.jsx`).
