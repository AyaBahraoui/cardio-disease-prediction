from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import joblib
import numpy as np
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Permet les requêtes cross-origin depuis React

# Chemin vers le modèle XGBoost et le scaler
# Utiliser le chemin absolu basé sur le répertoire du script
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_FILENAME = 'xgb_model.pkl'
SCALER_FILENAME = 'scaler.pkl'
PRIMARY_MODEL_PATH = os.path.join(BASE_DIR, MODEL_FILENAME)
ALT_MODEL_PATH = os.path.join(BASE_DIR, 'models', MODEL_FILENAME)
SCALER_PATH = os.path.join(BASE_DIR, SCALER_FILENAME)
ALT_SCALER_PATH = os.path.join(BASE_DIR, 'models', SCALER_FILENAME)

# Déterminer les chemins finaux
MODEL_PATH = PRIMARY_MODEL_PATH if os.path.exists(PRIMARY_MODEL_PATH) else ALT_MODEL_PATH
SCALER_PATH_FINAL = SCALER_PATH if os.path.exists(SCALER_PATH) else ALT_SCALER_PATH

# Charger le modèle et le scaler au démarrage
model = None
scaler = None
model_error = None
scaler_error = None

# Charger le modèle
try:
    print(f"Tentative de chargement du modèle depuis: {MODEL_PATH}")
    if os.path.exists(MODEL_PATH):
        print(f"Fichier trouvé. Taille: {os.path.getsize(MODEL_PATH)} bytes")
        try:
            # Essai avec joblib (recommandé pour les modèles scikit-learn / xgboost)
            model = joblib.load(MODEL_PATH)
            print("Chargement via joblib réussi.")
        except Exception:
            # Fallback pickle
            with open(MODEL_PATH, 'rb') as f:
                model = pickle.load(f)
            print("Chargement via pickle réussi.")

        print(f"✅ Modèle chargé avec succès depuis {MODEL_PATH}")
        print(f"   Type du modèle: {type(model).__name__}")
    else:
        error_msg = f"❌ Le modèle n'a pas été trouvé à {MODEL_PATH}"
        print(error_msg)
        model_error = error_msg
except Exception as e:
    error_msg = f"❌ Erreur lors du chargement du modèle: {str(e)}"
    print(error_msg)
    import traceback
    traceback.print_exc()
    model_error = error_msg

# Charger le scaler
try:
    print(f"Tentative de chargement du scaler depuis: {SCALER_PATH_FINAL}")
    if os.path.exists(SCALER_PATH_FINAL):
        print(f"Fichier trouvé. Taille: {os.path.getsize(SCALER_PATH_FINAL)} bytes")
        try:
            # Essai avec joblib (recommandé pour les scalers scikit-learn)
            scaler = joblib.load(SCALER_PATH_FINAL)
            print("Chargement du scaler via joblib réussi.")
        except Exception:
            # Fallback pickle
            with open(SCALER_PATH_FINAL, 'rb') as f:
                scaler = pickle.load(f)
            print("Chargement du scaler via pickle réussi.")

        print(f"✅ Scaler chargé avec succès depuis {SCALER_PATH_FINAL}")
        print(f"   Type du scaler: {type(scaler).__name__}")
    else:
        error_msg = f"❌ Le scaler n'a pas été trouvé à {SCALER_PATH_FINAL}"
        print(error_msg)
        scaler_error = error_msg
except Exception as e:
    error_msg = f"❌ Erreur lors du chargement du scaler: {str(e)}"
    print(error_msg)
    import traceback
    traceback.print_exc()
    scaler_error = error_msg

@app.route('/api/health', methods=['GET'])
def health_check():
    """Vérifie l'état de l'API"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'scaler_loaded': scaler is not None,
        'model_path': MODEL_PATH,
        'scaler_path': SCALER_PATH_FINAL,
        'model_error': model_error,
        'scaler_error': scaler_error,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/predict', methods=['POST'])
def predict():
    """Endpoint pour faire une prédiction de maladie cardiaque"""
    try:
        if model is None:
            return jsonify({
                'error': 'Modèle non chargé. Veuillez vérifier que le modèle existe dans le dossier backend/'
            }), 500

        if scaler is None:
            return jsonify({
                'error': 'Scaler non chargé. Veuillez vérifier que le scaler existe dans le dossier backend/'
            }), 500

        # Récupérer les données de la requête
        data = request.get_json()
        
        # Extraire les features selon l'ordre d'entraînement du modèle
        # Ordre attendu: gender, height, weight, ap_hi, ap_lo, cholesterol, gluc, smoke, alco, active, age_years
        features = [
            float(data.get('gender', 0)),  # 1=homme, 2=femme
            float(data.get('height', 0)),  # en cm
            float(data.get('weight', 0)),  # en kg
            float(data.get('ap_hi', 0)),  # pression artérielle systolique
            float(data.get('ap_lo', 0)),  # pression artérielle diastolique
            float(data.get('cholesterol', 0)),  # 1=normal, 2=au-dessus, 3=beaucoup au-dessus
            float(data.get('gluc', 0)),  # 1=normal, 2=au-dessus, 3=beaucoup au-dessus
            float(data.get('smoke', 0)),  # 0=non, 1=oui
            float(data.get('alco', 0)),  # 0=non, 1=oui
            float(data.get('active', 0)),  # 0=non, 1=oui
            float(data.get('age', 0))  # age_years (en dernier)
        ]
        
        # Convertir en numpy array et reshape pour la normalisation
        features_array = np.array(features).reshape(1, -1)
        
        # Normaliser les features avec le scaler
        features_normalized = scaler.transform(features_array)
        
        # Faire la prédiction avec un seuil ajustable
        # PRED_THRESHOLD (env) permet d'ajuster le seuil (par défaut 0.5)
        threshold = float(os.getenv("PRED_THRESHOLD", "0.5"))

        proba = None
        if hasattr(model, "predict_proba"):
            proba = model.predict_proba(features_normalized)[0]
            disease_score = float(proba[1]) if len(proba) > 1 else float(proba[0])
        else:
            # fallback: utilise la prédiction binaire du modèle
            pred_raw = model.predict(features_normalized)[0]
            disease_score = 1.0 if pred_raw == 1 else 0.0
            proba = [1.0 - disease_score, disease_score]

        predicted_class = 1 if disease_score >= threshold else 0

        # Retourner le résultat
        result = {
            'prediction': int(predicted_class),
            'probability': {
                'no_disease': float(proba[0]),
                'disease': float(proba[1]) if len(proba) > 1 else float(proba[0])
            },
            'message': 'Maladie cardiaque détectée' if predicted_class == 1 else 'Aucune maladie cardiaque détectée',
            'confidence': float(max(proba)),
            'threshold_used': threshold,
            'raw_model_prediction': float(disease_score)
        }
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({
            'error': f'Erreur lors de la prédiction: {str(e)}'
        }), 400

@app.route('/api/model/info', methods=['GET'])
def model_info():
    """Retourne des informations sur le modèle"""
    if model is None:
        return jsonify({
            'error': 'Modèle non chargé'
        }), 404
    
    try:
        info = {
            'model_type': type(model).__name__,
            'scaler_type': type(scaler).__name__ if scaler is not None else 'Not loaded',
            'n_features': model.n_features_in_ if hasattr(model, 'n_features_in_') else 'Unknown',
            'model_path': MODEL_PATH,
            'scaler_path': SCALER_PATH_FINAL
        }
        return jsonify(info)
    except Exception as e:
        return jsonify({
            'error': f'Erreur: {str(e)}'
        }), 500

if __name__ == '__main__':
    # Créer le dossier models s'il n'existe pas
    os.makedirs('models', exist_ok=True)
    
    # Démarrer l'application
    app.run(debug=True, host='0.0.0.0', port=5000)

