import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PetTable.css';
import { usePets, deletePet } from '../hooks/usePets';
import { calcAge } from '../utils/helpers';
import { SPECIES_EMOJI } from '../constants/petOptions';
import { showToast } from './Toast';

const BADGE_CLASS = { Dog: 'badge-dog', Cat: 'badge-cat', Bird: 'badge-bird', Other: 'badge-other' };

export default function PetTable() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('');
  const { pets, loading, refetch } = usePets(query, sort);
  const navigate = useNavigate();

  async function handleDelete(id, name) {
    if (!confirm(`Delete ${name}?`)) return;
    await deletePet(id);
    showToast(`${name} removed`);
    refetch();
  }

  return (
    <div className="card">
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Search by pet or owner name..."
            value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort: Default</option>
          <option value="name">Sort: Name A–Z</option>
        </select>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Loading pets...</div>
      ) : pets.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🐾</div>
          <p>No pets found. Try a different search.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Pet</th>
                <th>Owner</th>
                <th>Mobile</th>
                <th>Species</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pets.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="pet-name-cell">
                      <div className="pet-avatar">{SPECIES_EMOJI[p.species] || '🐾'}</div>
                      <div>
                        <div className="pet-name">{p.name}</div>
                        <div className="pet-breed">{p.breed || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.ownerName || '—'}</td>
                  <td>{p.mobile}</td>
                  <td>
                    <span className={`badge ${BADGE_CLASS[p.species] || 'badge-other'}`}>
                      {SPECIES_EMOJI[p.species]} {p.species}
                    </span>
                  </td>
                  <td>{calcAge(p.dob)}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-ghost btn-sm btn-icon" title="View"
                        onClick={() => navigate(`/pets/${p.id}`)}>👁</button>
                      <button className="btn btn-outline btn-sm btn-icon" title="Edit"
                        onClick={() => navigate(`/edit/${p.id}`)}>✏️</button>
                      <button className="btn btn-danger btn-sm btn-icon" title="Delete"
                        onClick={() => handleDelete(p.id, p.name)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
