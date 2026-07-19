'use client';

import { useState } from 'react';
import { ShieldAlert, Info, Activity } from 'lucide-react';

export default function RiskScoring() {
  const [aqi, setAqi] = useState(50);
  const [temp, setTemp] = useState(25);
  const [density, setDensity] = useState(100);
  const [score, setScore] = useState<number | null>(null);

  const calculateRisk = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple mock risk algorithm
    // AQI contributes up to 40 points
    let aqiPoints = Math.min((aqi / 300) * 40, 40);
    
    // Extreme temperatures contribute up to 30 points
    let tempDeviation = Math.abs(22 - temp); // optimal temp is 22C
    let tempPoints = Math.min((tempDeviation / 20) * 30, 30);
    
    // Density contributes up to 30 points
    let densityPoints = Math.min((density / 1000) * 30, 30);
    
    const calculatedScore = Math.round(aqiPoints + tempPoints + densityPoints);
    setScore(calculatedScore);
  };

  const getRiskLevel = (score: number) => {
    if (score < 30) return { label: 'Low Risk', color: 'var(--status-safe)', desc: 'Optimal environmental health conditions.' };
    if (score < 60) return { label: 'Moderate Risk', color: 'var(--status-warning)', desc: 'Some parameters indicate potential health concerns.' };
    return { label: 'High Risk', color: 'var(--status-critical)', desc: 'Hazardous environmental conditions detected.' };
  };

  return (
    <div className="risk-scoring">
      <h1 className="page-title animate-fade-in">Risk Scoring</h1>
      <p className="page-subtitle animate-fade-in delay-100">Calculate regional health risk based on environmental parameters.</p>

      <div className="risk-container animate-fade-in delay-200">
        <div className="glass-panel form-card">
          <div className="card-header">
            <Activity className="header-icon" />
            <h2>Parameter Input</h2>
          </div>
          
          <form onSubmit={calculateRisk} className="risk-form">
            <div className="form-group">
              <label>
                Air Quality Index (AQI) 
                <span className="tooltip"><Info size={14} /></span>
              </label>
              <div className="input-with-value">
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  value={aqi} 
                  onChange={(e) => setAqi(Number(e.target.value))} 
                  className="slider"
                />
                <span className="val-badge">{aqi}</span>
              </div>
            </div>

            <div className="form-group">
              <label>Temperature (°C)</label>
              <div className="input-with-value">
                <input 
                  type="range" 
                  min="-20" 
                  max="50" 
                  value={temp} 
                  onChange={(e) => setTemp(Number(e.target.value))} 
                  className="slider"
                />
                <span className="val-badge">{temp}°C</span>
              </div>
            </div>

            <div className="form-group">
              <label>Population Density (per km²)</label>
              <div className="input-with-value">
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="10"
                  value={density} 
                  onChange={(e) => setDensity(Number(e.target.value))} 
                  className="slider"
                />
                <span className="val-badge">{density}</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4">
              Calculate Risk Score
            </button>
          </form>
        </div>

        <div className="glass-panel result-card">
          <div className="card-header">
            <ShieldAlert className="header-icon" />
            <h2>Analysis Result</h2>
          </div>
          
          {score !== null ? (
            <div className="score-display animate-fade-in">
              <div 
                className="score-circle" 
                style={{ borderColor: getRiskLevel(score).color, boxShadow: `0 0 30px ${getRiskLevel(score).color}40` }}
              >
                <span className="score-number">{score}</span>
                <span className="score-max">/100</span>
              </div>
              
              <h3 style={{ color: getRiskLevel(score).color }}>
                {getRiskLevel(score).label}
              </h3>
              <p className="score-desc">{getRiskLevel(score).desc}</p>
            </div>
          ) : (
            <div className="empty-result">
              <ShieldAlert size={48} className="empty-icon" />
              <p>Adjust parameters and click calculate to see the health risk score.</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .risk-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-top: 1rem;
        }

        @media (max-width: 800px) {
          .risk-container {
            grid-template-columns: 1fr;
          }
        }

        .form-card, .result-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 2rem;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 1rem;
        }

        .header-icon {
          color: var(--accent-primary);
        }

        .card-header h2 {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .risk-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .form-group label {
          font-size: 0.95rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .tooltip {
          color: var(--text-muted);
          cursor: help;
        }

        .input-with-value {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .slider {
          flex: 1;
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.1);
          outline: none;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--accent-primary);
          cursor: pointer;
          box-shadow: 0 0 10px var(--accent-glow);
          transition: transform 0.1s;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .val-badge {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-weight: 600;
          min-width: 80px;
          text-align: center;
        }

        .w-full {
          width: 100%;
          justify-content: center;
          padding: 0.8rem;
          font-size: 1rem;
        }

        .score-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          text-align: center;
        }

        .score-circle {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          border: 8px solid;
          display: flex;
          align-items: baseline;
          justify-content: center;
          margin-bottom: 2rem;
          background: rgba(0, 0, 0, 0.2);
          position: relative;
        }

        .score-number {
          font-size: 4.5rem;
          font-weight: 700;
          line-height: 180px;
          color: white;
        }

        .score-max {
          font-size: 1.2rem;
          color: var(--text-muted);
          position: absolute;
          bottom: 30px;
          right: 30px;
        }

        .score-display h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .score-desc {
          color: var(--text-secondary);
          max-width: 80%;
          line-height: 1.5;
        }

        .empty-result {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          color: var(--text-muted);
          text-align: center;
          gap: 1rem;
        }

        .empty-icon {
          opacity: 0.2;
        }
      `}</style>
    </div>
  );
}
