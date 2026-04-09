import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePets } from '../hooks/usePets';
import { SPECIES_EMOJI } from '../constants/petOptions';
import './DashboardPage.css';

export default function DashboardPage() {
  const { pets, loading } = usePets();
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const c = {};
    pets.forEach((p) => { c[p.species] = (c[p.species] || 0) + 1; });
    setCounts(c);
  }, [pets]);

  const stats = [
    { icon: '🐾', label: 'Total Pets', value: pets.length },
    { icon: '🐶', label: 'Dogs',       value: counts.Dog  || 0 },
    { icon: '🐱', label: 'Cats',       value: counts.Cat  || 0 },
    { icon: '🐦', label: 'Birds',      value: counts.Bird || 0 },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Welcome back! 👋</div>
          <div className="page-subtitle">Here's what's happening at Mini Clinic today.</div>
        </div>
        <Link to="/add" className="btn btn-primary">➕ Add New Pet</Link>
      </div>

      <div className="stats-row">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <span className="stat-icon">{s.icon}</span>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{loading ? '—' : s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <div className="page-header" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>Recent Pets</h2>
          <Link to="/pets" className="btn btn-outline btn-sm">View All →</Link>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pets.slice(0, 5).map((p) => (
              <Link key={p.id} to={`/pets/${p.id}`} className="recent-pet-item">
                <div className="pet-avatar">{SPECIES_EMOJI[p.species]}</div>
                <div>
                  <div className="recent-pet-name">{p.name}</div>
                  <div className="recent-pet-sub">{p.breed || p.species} · {p.ownerName || 'No owner'}</div>
                </div>
                <span className="recent-pet-arrow">→</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
