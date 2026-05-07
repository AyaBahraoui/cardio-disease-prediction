import React, { useState, useEffect } from 'react';
import './App.css';
import PredictionForm from './components/PredictionForm';
import ResultDisplay from './components/ResultDisplay';
import Header from './components/Header';

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState(null);

  // Vérifier l'état de l'API au chargement
  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/health', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Backend non accessible');
      }
      const data = await response.json();
      setApiStatus(data);
    } catch (err) {
      setApiStatus({ 
        status: 'unhealthy', 
        model_loaded: false,
        error: 'Backend non accessible. Assurez-vous que le serveur Flask est démarré.'
      });
    }
  };

  const handlePrediction = async (formData) => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la prédiction');
      }

      const data = await response.json();
      setPrediction(data);
    } catch (err) {
      if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
        setError('Impossible de se connecter au serveur backend. Assurez-vous que le serveur Flask est démarré sur http://localhost:5000');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Header apiStatus={apiStatus} />
      <div className="container">
        <div className="main-content">
          <div className="form-section">
            <h2>Entrez les informations du patient</h2>
            <PredictionForm onSubmit={handlePrediction} loading={loading} />
          </div>
          <div className="result-section">
            <h2>Résultat de l'analyse</h2>
            <ResultDisplay 
              prediction={prediction} 
              loading={loading} 
              error={error} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

