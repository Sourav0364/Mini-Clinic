import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPet } from '../hooks/usePets';
import { calcAge } from '../utils/helpers';
import { SPECIES_EMOJI } from '../constants/petOptions';
import './PetDetailPage.css';

export default function PetDetailPage() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPet(id).then(setPet).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading"><div className="spinner" /> Loading...</div>;
  if (!pet) return <div className="empty-state"><div className="empty-icon">😿</div><p>Pet not found.</p></div>;

  return (
    <div>
      <Link to="/pets" className="back-link">← Back to Pets</Link>

      <div className="detail-hero">
        <div className="detail-avatar">{SPECIES_EMOJI[pet.species] || '🐾'}</div>
        <div>
          <h2>{pet.name}</h2>
          <p>{pet.breed || pet.species} · {pet.gender || 'Unknown gender'}</p>
          <div className="hero-badges">
            <span className="hero-badge">🐾 {pet.species}</span>
            {pet.dob && <span className="hero-badge">🎂 {calcAge(pet.dob)} old</span>}
            {pet.ownerName && <span className="hero-badge">👤 {pet.ownerName}</span>}
          </div>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <Link to={`/edit/${pet.id}`} className="btn btn-primary">✏️ Edit Pet</Link>
        </div>
      </div>

      <div className="detail-grid">
        <div className="card detail-section">
          <h3>Pet Information</h3>
          {[
            ['Name', pet.name],
            ['Species', `${SPECIES_EMOJI[pet.species]} ${pet.species}`],
            ['Breed', pet.breed || '—'],
            ['Gender', pet.gender || '—'],
            ['Date of Birth', pet.dob ? new Date(pet.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'],
            ['Age', calcAge(pet.dob)],
          ].map(([k, v]) => (
            <div key={k} className="detail-row">
              <span className="detail-key">{k}</span>
              <span className="detail-val">{v}</span>
            </div>
          ))}
          <div className="detail-row">
            <span className="detail-key">Color</span>
            <div className="color-tags">
              {pet.color?.length ? pet.color.map((c) => <span key={c} className="color-tag">{c}</span>) : <span className="detail-val">—</span>}
            </div>
          </div>
        </div>

        <div className="card detail-section">
          <h3>Owner Information</h3>
          {[
            ['Owner Name', pet.ownerName || '—'],
            ['Mobile', pet.mobile],
          ].map(([k, v]) => (
            <div key={k} className="detail-row">
              <span className="detail-key">{k}</span>
              <span className="detail-val">{v}</span>
            </div>
          ))}
          {pet.notes && (
            <>
              <h3 style={{ marginTop: 20 }}>Notes</h3>
              <div className="notes-box">{pet.notes}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
