import React from 'react';
import './ResultDisplay.css';

const ResultDisplay = ({ prediction, loading, error }) => {
  if (loading) {
    return (
      <div className="result-display">
        <div className="loading-container">
          <div className="loading-spinner-large">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
          </div>
          <h3>Analyse en cours...</h3>
          <p>Veuillez patienter pendant que le système analyse les données du patient.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="result-display">
        <div className="error-container">
          <div className="error-icon-large">⚠️</div>
          <h3>Erreur lors de l'analyse</h3>
          <p className="error-message">{error}</p>
          <div className="error-suggestion">
            <strong>Suggestions:</strong>
            <ul>
              <li>Vérifiez que tous les champs sont correctement remplis</li>
              <li>Assurez-vous que le serveur backend est en cours d'exécution</li>
              <li>Vérifiez votre connexion réseau</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="result-display">
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>Prêt pour l'analyse</h3>
          <p>Remplissez le formulaire avec les informations du patient et cliquez sur "Analyser le patient" pour obtenir une prédiction.</p>
          <div className="info-box">
            <strong>💡 Note:</strong> Cette application utilise l'intelligence artificielle pour aider au diagnostic. 
            Les résultats doivent toujours être interprétés par un professionnel de santé qualifié.
          </div>
        </div>
      </div>
    );
  }

  const hasDisease = prediction.prediction === 1;
  const confidence = (prediction.confidence * 100).toFixed(1);
  const diseaseProb = (prediction.probability.disease * 100).toFixed(1);
  const noDiseaseProb = (prediction.probability.no_disease * 100).toFixed(1);

  return (
    <div className="result-display">
      <div className={`result-card ${hasDisease ? 'disease-detected' : 'no-disease'}`}>
        <div className="result-header">
          <div className={`result-icon-large ${hasDisease ? 'alert' : 'success'}`}>
            {hasDisease ? '🫀' : '✅'}
          </div>
          <h2 className="result-title">{prediction.message}</h2>
        </div>

        <div className="confidence-section">
          <div className="confidence-header">
            <span className="confidence-label">Niveau de confiance</span>
            <span className="confidence-percentage">{confidence}%</span>
          </div>
          <div className="confidence-bar-container">
            <div 
              className={`confidence-bar-fill ${hasDisease ? 'fill-danger' : 'fill-success'}`}
              style={{ width: `${confidence}%` }}
            ></div>
          </div>
        </div>

        <div className="probability-section">
          <h4 className="probability-title">Probabilités détaillées</h4>
          <div className="probability-grid">
            <div className={`probability-card ${hasDisease ? 'highlight-danger' : ''}`}>
              <div className="probability-label">Maladie cardiaque</div>
              <div className="probability-value-large danger">{diseaseProb}%</div>
              <div className="probability-bar">
                <div 
                  className="probability-bar-fill danger-fill"
                  style={{ width: `${diseaseProb}%` }}
                ></div>
              </div>
            </div>
            <div className={`probability-card ${!hasDisease ? 'highlight-success' : ''}`}>
              <div className="probability-label">Aucune maladie</div>
              <div className="probability-value-large success">{noDiseaseProb}%</div>
              <div className="probability-bar">
                <div 
                  className="probability-bar-fill success-fill"
                  style={{ width: `${noDiseaseProb}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {hasDisease && (
          <div className="recommendation-box">
            <div className="recommendation-header">
              <span className="recommendation-icon">⚠️</span>
              <strong>Recommandation médicale</strong>
            </div>
            <div className="recommendation-content">
              <p>
                <strong>Action recommandée:</strong> Il est fortement recommandé de consulter un cardiologue 
                pour un examen approfondi et des tests complémentaires.
              </p>
              <ul className="recommendation-list">
                <li>Examen cardiologique complet</li>
                <li>Électrocardiogramme (ECG)</li>
                <li>Échocardiographie si nécessaire</li>
                <li>Suivi médical régulier</li>
              </ul>
            </div>
          </div>
        )}

        {!hasDisease && (
          <div className="recommendation-box success-box">
            <div className="recommendation-header">
              <span className="recommendation-icon">✅</span>
              <strong>Résultat favorable</strong>
            </div>
            <div className="recommendation-content">
              <p>
                Aucun signe de maladie cardiaque détecté selon les données fournies. 
                Continuez à maintenir un mode de vie sain.
              </p>
            </div>
          </div>
        )}

        <div className="disclaimer">
          <small>
            ⚠️ <strong>Avertissement:</strong> Cette prédiction est basée sur un modèle d'apprentissage automatique 
            et ne remplace pas un diagnostic médical professionnel. Consultez toujours un médecin qualifié.
          </small>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
