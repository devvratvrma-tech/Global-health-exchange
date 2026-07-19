'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, LayoutDashboard, Database, ShieldAlert } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Data Center', href: '/data', icon: Database },
    { name: 'Risk Scoring', href: '/risk', icon: ShieldAlert },
  ];

  return (
    <nav className="glass-panel nav-container">
      <div className="nav-logo">
        <Activity className="nav-logo-icon" />
        <span className="nav-logo-text">GlobalHealth</span>
      </div>
      <div className="nav-links">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      <style jsx>{`
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 2rem;
          margin: 1.5rem 2rem;
          position: sticky;
          top: 1.5rem;
          z-index: 100;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .nav-logo-icon {
          color: var(--accent-primary);
          filter: drop-shadow(0 0 8px var(--accent-glow));
        }

        .nav-links {
          display: flex;
          gap: 1rem;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          color: var(--text-secondary);
          transition: all 0.2s ease;
          font-size: 0.95rem;
          font-weight: 500;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-card-hover);
        }

        .nav-link.active {
          color: white;
          background: var(--accent-primary);
          box-shadow: 0 4px 15px var(--accent-glow);
        }
      `}</style>
    </nav>
  );
}
