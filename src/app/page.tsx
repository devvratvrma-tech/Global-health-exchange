'use client';

import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { HealthData } from '@/data/mock';

export default function Dashboard() {
  const [data, setData] = useState<HealthData[]>([]);
  const [aggregated, setAggregated] = useState<{name: string, value: number}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/data').then(res => res.json()),
      fetch('/api/data?type=aggregated').then(res => res.json())
    ]).then(([mainData, aggData]) => {
      setData(mainData);
      setAggregated(aggData);
      setLoading(false);
    });
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  if (loading) {
    return <div className="loading-state">Loading dashboard...</div>;
  }

  const totalCases = data.reduce((acc, curr) => acc + curr.casesReported, 0);
  const avgAqi = Math.round(data.reduce((acc, curr) => acc + curr.aqi, 0) / data.length);
  const avgHealth = Math.round(data.reduce((acc, curr) => acc + curr.healthcareAccessIndex, 0) / data.length);

  return (
    <div className="dashboard">
      <h1 className="page-title animate-fade-in">Global Overview</h1>
      <p className="page-subtitle animate-fade-in delay-100">Live analytics of public health and environmental metrics.</p>

      <div className="grid-cards animate-fade-in delay-200">
        <div className="glass-panel stat-card">
          <h3>Total Reported Cases</h3>
          <div className="stat-value">{totalCases.toLocaleString()}</div>
          <p className="stat-label">Global total</p>
        </div>
        <div className="glass-panel stat-card">
          <h3>Global Avg AQI</h3>
          <div className="stat-value" style={{ color: avgAqi > 100 ? 'var(--status-warning)' : 'var(--status-safe)' }}>
            {avgAqi}
          </div>
          <p className="stat-label">Air Quality Index</p>
        </div>
        <div className="glass-panel stat-card">
          <h3>Healthcare Index</h3>
          <div className="stat-value" style={{ color: 'var(--accent-primary)' }}>{avgHealth}%</div>
          <p className="stat-label">Global average access</p>
        </div>
      </div>

      <div className="charts-container animate-fade-in delay-300">
        <div className="glass-panel chart-card">
          <h2>Health Cases by Country</h2>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                <XAxis dataKey="country" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
                <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--glass-border)', color: 'white', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--accent-primary)' }}
                />
                <Area type="monotone" dataKey="casesReported" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCases)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel chart-card">
          <h2>Regional Distribution</h2>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={aggregated}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {aggregated.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--glass-border)', color: 'white', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="legend">
              {aggregated.map((entry, index) => (
                <div key={entry.name} className="legend-item">
                  <span className="dot" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .loading-state {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 50vh;
          font-size: 1.2rem;
          color: var(--text-secondary);
        }

        .stat-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .stat-card h3 {
          font-size: 0.95rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .charts-container {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
          margin-top: 1.5rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 900px) {
          .charts-container {
            grid-template-columns: 1fr;
          }
        }

        .chart-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .chart-card h2 {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
        }

        .chart-wrapper {
          height: 300px;
          position: relative;
        }

        .legend {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          margin-top: 1rem;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
}
