# Frontend React - Application de Détection de Maladie Cardiaque

## Installation

1. Installer les dépendances:
```bash
npm install
```

## Démarrage

```bash
npm start
```

L'application sera accessible sur `http://localhost:3000`

## Build pour production

```bash
npm run build
```

## Structure

- `src/App.js` - Composant principal
- `src/components/` - Composants React
  - `Header.js` - En-tête avec indicateur de statut
  - `PredictionForm.js` - Formulaire de saisie des données
  - `ResultDisplay.js` - Affichage des résultats

## Configuration

Assurez-vous que le backend Flask est en cours d'exécution sur `http://localhost:5000` ou modifiez l'URL dans les composants.

