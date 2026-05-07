# Guide de Démarrage de l'Application

## Problème résolu : Dépendances mises à jour

Les dépendances ont été mises à jour pour résoudre le problème de chargement du modèle :
- ✅ numpy mis à jour vers 2.2.6
- ✅ scikit-learn mis à jour vers 1.7.2  
- ✅ pandas mis à jour vers 2.3.3
- ✅ xgboost déjà installé

Le modèle XGBClassifier se charge maintenant correctement avec 11 features.

## Démarrage manuel

### 1. Démarrer le Backend Flask

Ouvrez un terminal PowerShell et exécutez :

```powershell
cd "C:\Users\FIXITFAST\Desktop\Aya Programs\cardio-app\backend"
python app.py
```

Vous devriez voir :
```
Tentative de chargement du modèle depuis: [chemin]
Fichier trouvé. Taille: 496669 bytes
✅ Modèle chargé avec succès depuis [chemin]
   Type du modèle: XGBClassifier
 * Running on http://0.0.0.0:5000
```

### 2. Démarrer le Frontend React

Ouvrez un **NOUVEAU** terminal PowerShell et exécutez :

```powershell
cd "C:\Users\FIXITFAST\Desktop\Aya Programs\cardio-app\frontend"
npm start
```

Le navigateur devrait s'ouvrir automatiquement sur `http://localhost:3000`

## Vérification

### Vérifier que le backend fonctionne :

Ouvrez un navigateur et allez sur : `http://localhost:5000/api/health`

Vous devriez voir :
```json
{
  "status": "healthy",
  "model_loaded": true,
  "model_path": "...",
  "timestamp": "..."
}
```

### Vérifier que le frontend fonctionne :

Allez sur : `http://localhost:3000`

Vous devriez voir l'interface avec le formulaire de saisie.

## Utilisation

1. Remplissez le formulaire avec les informations du patient
2. Cliquez sur "Analyser le patient"
3. Consultez les résultats avec les probabilités

## Colonnes du modèle (11 features)

1. age - Âge en années
2. gender - Sexe (1=Homme, 2=Femme)
3. height - Taille en cm
4. weight - Poids en kg
5. ap_hi - Pression artérielle systolique (mmHg)
6. ap_lo - Pression artérielle diastolique (mmHg)
7. cholesterol - Niveau de cholestérol (1=Normal, 2=Au-dessus, 3=Beaucoup au-dessus)
8. gluc - Niveau de glucose (1=Normal, 2=Au-dessus, 3=Beaucoup au-dessus)
9. smoke - Fumeur (0=Non, 1=Oui)
10. alco - Consommation d'alcool (0=Non, 1=Oui)
11. active - Activité physique (0=Non, 1=Oui)

## Dépannage

Si le modèle n'est pas chargé :
1. Vérifiez que le fichier `xgb_model_threshold_0.35.pkl` existe dans le dossier `backend/`
2. Vérifiez que toutes les dépendances sont installées : `pip install -r requirements.txt`
3. Redémarrez le backend

Si le frontend ne se connecte pas au backend :
1. Vérifiez que le backend est bien démarré sur le port 5000
2. Vérifiez la console du navigateur (F12) pour les erreurs
3. Vérifiez que CORS est activé dans le backend





