# Application de Détection de Maladie Cardiaque

Application web complète pour la détection de maladies cardiaques chroniques utilisant Flask (backend) et React (frontend).

## Structure du Projet

```
cardio-app/
├── backend/              # API Flask
│   ├── app.py           # Application Flask principale
│   ├── requirements.txt # Dépendances Python
│   ├── models/          # Dossier pour le modèle sauvegardé
│   └── README.md        # Documentation backend
│
└── frontend/            # Application React
    ├── src/
    │   ├── App.js       # Composant principal
    │   ├── components/  # Composants React
    │   └── ...
    ├── package.json     # Dépendances Node.js
    └── README.md        # Documentation frontend
```

## Prérequis

- Python 3.8+
- Node.js 14+
- npm ou yarn
- Modèle de machine learning sauvegardé (format .pkl)

## Installation

### Backend

1. Naviguer vers le dossier backend:
```bash
cd backend
```

2. Créer un environnement virtuel:
```bash
python -m venv venv
```

3. Activer l'environnement virtuel:
- Windows: `venv\Scripts\activate`
- Linux/Mac: `source venv/bin/activate`

4. Installer les dépendances:
```bash
pip install -r requirements.txt
```

5. Placer votre modèle sauvegardé dans `backend/models/cardio_model.pkl`

### Frontend

1. Naviguer vers le dossier frontend:
```bash
cd frontend
```

2. Installer les dépendances:
```bash
npm install
```

## Démarrage

### 1. Démarrer le backend

Dans le terminal, depuis le dossier `backend`:
```bash
python app.py
```

Le backend sera accessible sur `http://localhost:5000`

### 2. Démarrer le frontend

Dans un nouveau terminal, depuis le dossier `frontend`:
```bash
npm start
```

Le frontend sera accessible sur `http://localhost:3000`

## Utilisation

1. Ouvrez votre navigateur sur `http://localhost:3000`
2. Remplissez le formulaire avec les informations du patient (âge, sexe, taille, poids, pression artérielle, etc.)
3. Cliquez sur "Analyser le patient" pour obtenir la prédiction
4. Consultez les résultats détaillés avec les probabilités et recommandations médicales

### Interface Professionnelle

L'interface est conçue pour les médecins et cliniques avec:
- Formulaire organisé par sections (démographie, caractéristiques physiques, pression artérielle, analyses, mode de vie)
- Calcul automatique de l'IMC
- Affichage visuel des résultats avec probabilités détaillées
- Recommandations médicales automatiques
- Design moderne et professionnel adapté à un usage médical

## Colonnes du Dataset

L'application utilise les colonnes suivantes:
- `age` - Âge en années
- `gender` - Sexe (1=Homme, 2=Femme)
- `height` - Taille en cm
- `weight` - Poids en kg
- `ap_hi` - Pression artérielle systolique (mmHg)
- `ap_lo` - Pression artérielle diastolique (mmHg)
- `cholesterol` - Niveau de cholestérol (1=Normal, 2=Au-dessus, 3=Beaucoup au-dessus)
- `gluc` - Niveau de glucose (1=Normal, 2=Au-dessus, 3=Beaucoup au-dessus)
- `smoke` - Fumeur (0=Non, 1=Oui)
- `alco` - Consommation d'alcool (0=Non, 1=Oui)
- `active` - Activité physique (0=Non, 1=Oui)

## API Endpoints

- `GET /api/health` - Vérifie l'état de l'API
- `POST /api/predict` - Fait une prédiction
- `GET /api/model/info` - Informations sur le modèle

## Notes

- Assurez-vous que les colonnes dans `backend/app.py` correspondent à votre modèle
- Le modèle doit être au format `.pkl` (pickle)
- L'application est configurée pour fonctionner en développement

