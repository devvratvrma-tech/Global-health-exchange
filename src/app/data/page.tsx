'use client';

import { useEffect, useState } from 'react';
import { HealthData } from '@/data/mock';
import { Search, ArrowUpDown } from 'lucide-react';

export default function DataCenter() {
  const [data, setData] = useState<HealthData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof HealthData | null, direction: 'asc' | 'desc' }>({ key: null, direction: 'asc' });

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(fetchedData => {
        setData(fetchedData);
        setLoading(false);
      });
  }, []);

  const handleSort = (key: keyof HealthData) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredData = data.filter(item => 
    item.country.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  if (loading) {
    return <div className="loading-state">Loading data center...</div>;
  }

  return (
    <div className="data-center">
      <h1 className="page-title animate-fade-in">Data Center</h1>
      <p className="page-subtitle animate-fade-in delay-100">Explore and filter global public health and environmental datasets.</p>

      <div className="glass-panel table-container animate-fade-in delay-200">
        <div className="table-header">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search country or region..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('country')}>Country <ArrowUpDown size={14} className="sort-icon" /></th>
                <th onClick={() => handleSort('region')}>Region <ArrowUpDown size={14} className="sort-icon" /></th>
                <th onClick={() => handleSort('aqi')}>AQI <ArrowUpDown size={14} className="sort-icon" /></th>
                <th onClick={() => handleSort('temperature')}>Temp (°C) <ArrowUpDown size={14} className="sort-icon" /></th>
                <th onClick={() => handleSort('healthcareAccessIndex')}>Health Index <ArrowUpDown size={14} className="sort-icon" /></th>
                <th onClick={() => handleSort('casesReported')}>Cases <ArrowUpDown size={14} className="sort-icon" /></th>
              </tr>
            </thead>
            <tbody>
              {sortedData.length > 0 ? (
                sortedData.map((row) => (
                  <tr key={row.id}>
                    <td className="fw-500">{row.country}</td>
                    <td><span className="badge">{row.region}</span></td>
                    <td>
                      <span className={`status-indicator ${row.aqi > 100 ? 'warning' : 'safe'}`}>
                        {row.aqi}
                      </span>
                    </td>
                    <td>{row.temperature}°C</td>
                    <td>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${row.healthcareAccessIndex}%` }}></div>
                      </div>
                      <span className="progress-text">{row.healthcareAccessIndex}%</span>
                    </td>
                    <td>{row.casesReported.toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="empty-state">No matching records found.</td>
                </tr>
              )}
            </tbody>
          </table>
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

        .table-container {
          overflow: hidden;
          margin-bottom: 3rem;
        }

        .table-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .search-bar {
          display: flex;
          align-items: center;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          padding: 0.5rem 1rem;
          width: 100%;
          max-width: 400px;
          transition: all 0.2s;
        }

        .search-bar:focus-within {
          border-color: var(--accent-primary);
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.2);
        }

        .search-icon {
          color: var(--text-muted);
          margin-right: 0.5rem;
        }

        .search-input {
          background: transparent;
          border: none;
          color: white;
          outline: none;
          width: 100%;
          font-family: inherit;
          font-size: 0.95rem;
        }

        .search-input::placeholder {
          color: var(--text-muted);
        }

        .table-responsive {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .data-table th {
          padding: 1rem 1.5rem;
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          cursor: pointer;
          user-select: none;
          white-space: nowrap;
          border-bottom: 1px solid var(--glass-border);
          transition: background 0.2s;
        }

        .data-table th:hover {
          background: rgba(255, 255, 255, 0.02);
          color: white;
        }

        .sort-icon {
          display: inline-block;
          vertical-align: middle;
          margin-left: 0.2rem;
          opacity: 0.5;
        }

        .data-table td {
          padding: 1.2rem 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
          font-size: 0.95rem;
          white-space: nowrap;
        }

        .data-table tbody tr {
          transition: background 0.2s;
        }

        .data-table tbody tr:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .fw-500 {
          font-weight: 500;
        }

        .badge {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.3rem 0.6rem;
          border-radius: 4px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .status-indicator {
          display: inline-block;
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .status-indicator.safe {
          color: var(--status-safe);
          background: rgba(16, 185, 129, 0.1);
        }

        .status-indicator.warning {
          color: var(--status-warning);
          background: rgba(245, 158, 11, 0.1);
        }

        .progress-bar-bg {
          width: 80px;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          display: inline-block;
          vertical-align: middle;
          margin-right: 0.8rem;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: var(--accent-primary);
          border-radius: 3px;
        }

        .progress-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .empty-state {
          text-align: center;
          padding: 3rem !important;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}
