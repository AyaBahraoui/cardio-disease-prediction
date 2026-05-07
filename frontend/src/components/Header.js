import React from 'react';
import './Header.css';

const Header = ({ apiStatus }) => {
  const getStatusText = () => {
    if (!apiStatus) return 'Vérification...';
    if (apiStatus.status === 'healthy' && apiStatus.model_loaded) {
      return 'Système opérationnel';
    }
    if (apiStatus.status === 'healthy' && !apiStatus.model_loaded) {
      return 'API connectée - Modèle non chargé';
    }
    return 'Système indisponible';
  };

  const getStatusClass = () => {
    if (!apiStatus) return 'checking';
    if (apiStatus.status === 'healthy' && apiStatus.model_loaded) {
      return 'online';
    }
    return 'offline';
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>
            <span className="header-icon">🫀</span>
            Système de Détection Cardiaque
          </h1>
          <p className="header-subtitle">Application médicale assistée par IA</p>
        </div>
        <div className="header-right">
          <div className="status-container">
            <div className={`status-indicator ${getStatusClass()}`}>
              <span className="status-dot"></span>
              <div className="status-info">
                <span className="status-label">Statut:</span>
                <span className="status-text">{getStatusText()}</span>
              </div>
            </div>
            {apiStatus?.model_loaded && (
              <div className="model-badge">
                <span className="badge-icon">✓</span>
                Modèle IA chargé
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
