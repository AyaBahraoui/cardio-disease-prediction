import React, { useState } from 'react';
import './PredictionForm.css';

const PredictionForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    ap_hi: '',
    ap_lo: '',
    cholesterol: '',
    gluc: '',
    smoke: '',
    alco: '',
    active: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convertir les valeurs en nombres
    const numericData = {};
    Object.keys(formData).forEach(key => {
      numericData[key] = formData[key] === '' ? 0 : parseFloat(formData[key]);
    });
    onSubmit(numericData);
  };

  const handleReset = () => {
    setFormData({
      age: '',
      gender: '',
      height: '',
      weight: '',
      ap_hi: '',
      ap_lo: '',
      cholesterol: '',
      gluc: '',
      smoke: '',
      alco: '',
      active: ''
    });
  };

  // Calculer l'IMC si height et weight sont remplis
  const calculateBMI = () => {
    if (formData.height && formData.weight) {
      const heightInMeters = parseFloat(formData.height) / 100;
      const weightInKg = parseFloat(formData.weight);
      if (heightInMeters > 0) {
        return (weightInKg / (heightInMeters * heightInMeters)).toFixed(1);
      }
    }
    return null;
  };

  const bmi = calculateBMI();

  return (
    <form onSubmit={handleSubmit} className="prediction-form">
      <div className="form-section">
        <h3 className="section-title">📋 Informations démographiques</h3>
        <div className="form-row">
          <div className="form-group">
            <label>
              <span className="label-text">Âge</span>
              <span className="label-unit">(années)</span>
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Ex: 45"
              min="0"
              max="120"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <span className="label-text">Sexe</span>
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="select-input"
            >
              <option value="">Sélectionner</option>
              <option value="1">Homme</option>
              <option value="2">Femme</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">📏 Caractéristiques physiques</h3>
        <div className="form-row">
          <div className="form-group">
            <label>
              <span className="label-text">Taille</span>
              <span className="label-unit">(cm)</span>
            </label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="Ex: 175"
              min="100"
              max="250"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <span className="label-text">Poids</span>
              <span className="label-unit">(kg)</span>
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="Ex: 75"
              min="30"
              max="300"
              step="0.1"
              required
            />
          </div>
        </div>
        {bmi && (
          <div className="bmi-indicator">
            <span className="bmi-label">IMC calculé:</span>
            <span className={`bmi-value ${bmi < 18.5 ? 'underweight' : bmi < 25 ? 'normal' : bmi < 30 ? 'overweight' : 'obese'}`}>
              {bmi} kg/m²
            </span>
          </div>
        )}
      </div>

      <div className="form-section">
        <h3 className="section-title">🩺 Pression artérielle</h3>
        <div className="form-row">
          <div className="form-group">
            <label>
              <span className="label-text">Pression systolique</span>
              <span className="label-unit">(mmHg)</span>
            </label>
            <input
              type="number"
              name="ap_hi"
              value={formData.ap_hi}
              onChange={handleChange}
              placeholder="Ex: 120"
              min="70"
              max="250"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <span className="label-text">Pression diastolique</span>
              <span className="label-unit">(mmHg)</span>
            </label>
            <input
              type="number"
              name="ap_lo"
              value={formData.ap_lo}
              onChange={handleChange}
              placeholder="Ex: 80"
              min="40"
              max="150"
              required
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">🧪 Analyses médicales</h3>
        <div className="form-row">
          <div className="form-group">
            <label>
              <span className="label-text">Cholestérol</span>
            </label>
            <select
              name="cholesterol"
              value={formData.cholesterol}
              onChange={handleChange}
              required
              className="select-input"
            >
              <option value="">Sélectionner</option>
              <option value="1">Normal</option>
              <option value="2">Au-dessus de la normale</option>
              <option value="3">Beaucoup au-dessus de la normale</option>
            </select>
          </div>
          <div className="form-group">
            <label>
              <span className="label-text">Glucose</span>
            </label>
            <select
              name="gluc"
              value={formData.gluc}
              onChange={handleChange}
              required
              className="select-input"
            >
              <option value="">Sélectionner</option>
              <option value="1">Normal</option>
              <option value="2">Au-dessus de la normale</option>
              <option value="3">Beaucoup au-dessus de la normale</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">💊 Mode de vie</h3>
        <div className="form-row">
          <div className="form-group">
            <label>
              <span className="label-text">Fumeur</span>
            </label>
            <select
              name="smoke"
              value={formData.smoke}
              onChange={handleChange}
              required
              className="select-input"
            >
              <option value="">Sélectionner</option>
              <option value="0">Non</option>
              <option value="1">Oui</option>
            </select>
          </div>
          <div className="form-group">
            <label>
              <span className="label-text">Consommation d'alcool</span>
            </label>
            <select
              name="alco"
              value={formData.alco}
              onChange={handleChange}
              required
              className="select-input"
            >
              <option value="">Sélectionner</option>
              <option value="0">Non</option>
              <option value="1">Oui</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group full-width">
            <label>
              <span className="label-text">Activité physique</span>
            </label>
            <select
              name="active"
              value={formData.active}
              onChange={handleChange}
              required
              className="select-input"
            >
              <option value="">Sélectionner</option>
              <option value="0">Non</option>
              <option value="1">Oui</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-small"></span>
              Analyse en cours...
            </>
          ) : (
            <>
              <span>🔍</span>
              Analyser le patient
            </>
          )}
        </button>
        <button type="button" className="btn-reset" onClick={handleReset}>
          <span>🔄</span>
          Réinitialiser
        </button>
      </div>
    </form>
  );
};

export default PredictionForm;
