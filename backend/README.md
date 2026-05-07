# Backend Flask - Application de Détection de Maladie Cardiaque

## Installation

1. Créer un environnement virtuel:
```bash
python -m venv venv
```

2. Activer l'environnement virtuel:
- Windows: `venv\Scripts\activate`
- Linux/Mac: `source venv/bin/activate`

3. Installer les dépendances:
```bash
pip install -r requirements.txt
```

4. Placer votre modèle sauvegardé dans le dossier `models/` avec le nom `cardio_model.pkl`

## Démarrage

```bash
python app.py
```

L'API sera accessible sur `http://localhost:5000`

## Endpoints

- `GET /api/health` - Vérifie l'état de l'API
- `POST /api/predict` - Fait une prédiction de maladie cardiaque
- `GET /api/model/info` - Retourne des informations sur le modèle

## Format de la requête POST /api/predict

```json
{
  "age": 45,
  "gender": 1,
  "height": 175,
  "weight": 75,
  "ap_hi": 120,
  "ap_lo": 80,
  "cholesterol": 1,
  "gluc": 1,
  "smoke": 0,
  "alco": 0,
  "active": 1
}
```

### Description des colonnes:

- `age`: Âge en années
- `gender`: Sexe (1=Homme, 2=Femme)
- `height`: Taille en cm
- `weight`: Poids en kg
- `ap_hi`: Pression artérielle systolique (mmHg)
- `ap_lo`: Pression artérielle diastolique (mmHg)
- `cholesterol`: Niveau de cholestérol (1=Normal, 2=Au-dessus, 3=Beaucoup au-dessus)
- `gluc`: Niveau de glucose (1=Normal, 2=Au-dessus, 3=Beaucoup au-dessus)
- `smoke`: Fumeur (0=Non, 1=Oui)
- `alco`: Consommation d'alcool (0=Non, 1=Oui)
- `active`: Activité physique (0=Non, 1=Oui)

