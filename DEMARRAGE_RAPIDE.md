# 🚀 Démarrage Rapide de l'Application

## ⚠️ IMPORTANT : Le backend doit être démarré AVANT le frontend

## Étape 1 : Démarrer le Backend Flask

### Option A : Utiliser le script batch (Windows)
Double-cliquez sur : `backend/start_backend.bat`

### Option B : Ligne de commande
Ouvrez un terminal PowerShell et exécutez :
```powershell
cd "C:\Users\FIXITFAST\Desktop\Aya Programs\cardio-app\backend"
python app.py
```

**Vous devriez voir :**
```
Tentative de chargement du modèle depuis: ...
Fichier trouvé. Taille: 496669 bytes
✅ Modèle chargé avec succès depuis ...
   Type du modèle: XGBClassifier
 * Running on http://0.0.0.0:5000
```

**⚠️ NE FERMEZ PAS CETTE FENÊTRE !** Le backend doit rester actif.

---

## Étape 2 : Démarrer le Frontend React

### Option A : Utiliser le script batch (Windows)
Double-cliquez sur : `frontend/start_frontend.bat`

### Option B : Ligne de commande
Ouvrez un **NOUVEAU** terminal PowerShell et exécutez :
```powershell
cd "C:\Users\FIXITFAST\Desktop\Aya Programs\cardio-app\frontend"
npm start
```

**Le navigateur devrait s'ouvrir automatiquement sur `http://localhost:3000`**

---

## ✅ Vérification

### Vérifier que le backend fonctionne :
Ouvrez votre navigateur et allez sur : **http://localhost:5000/api/health**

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
Allez sur : **http://localhost:3000**

Vous devriez voir l'interface avec :
- ✅ Un indicateur de statut vert (si le backend est connecté)
- ✅ Le formulaire de saisie des informations du patient

---

## 🐛 Dépannage

### Erreur "Failed to fetch" ou "Backend non accessible"

**Cause :** Le backend Flask n'est pas démarré ou n'est pas accessible.

**Solution :**
1. Vérifiez que le backend est bien démarré (fenêtre terminal avec Flask actif)
2. Vérifiez que le port 5000 n'est pas utilisé par un autre programme
3. Redémarrez le backend

### Erreur "Modèle non chargé"

**Cause :** Le fichier modèle n'est pas trouvé ou ne peut pas être chargé.

**Solution :**
1. Vérifiez que `xgb_model_threshold_0.35.pkl` existe dans le dossier `backend/`
2. Vérifiez que toutes les dépendances sont installées : `pip install -r requirements.txt`
3. Redémarrez le backend

### Le frontend ne se connecte pas au backend

**Solution :**
1. Vérifiez que les deux serveurs sont démarrés
2. Vérifiez que le backend répond sur http://localhost:5000/api/health
3. Vérifiez la console du navigateur (F12) pour les erreurs CORS
4. Assurez-vous que CORS est activé dans le backend (déjà configuré)

---

## 📝 Notes

- **Le backend doit TOUJOURS être démarré avant d'utiliser l'application**
- Gardez les deux terminaux ouverts pendant l'utilisation
- Pour arrêter les serveurs, appuyez sur `Ctrl+C` dans chaque terminal





