import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PetForm.css';
import { SPECIES, GENDERS, COLORS, SPECIES_EMOJI } from '../constants/petOptions';
import { savePet } from '../hooks/usePets';
import { showToast } from './Toast';

const COLOR_DOTS = {
  Black: '#1a1a1a', White: '#e5e5e5', Brown: '#92400e',
  Golden: '#d97706', Grey: '#9ca3af', Mixed: 'linear-gradient(135deg,#6c63ff,#ff6584)',
};

const EMPTY = {
  name: '', species: '', breed: '', gender: '',
  color: [], dob: '', ownerName: '', mobile: '', notes: '',
};

export default function PetForm({ initial = EMPTY, petId = null }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  }

  function toggleColor(c) {
    set('color', form.color.includes(c) ? form.color.filter((x) => x !== c) : [...form.color, c]);
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Pet name is required';
    if (!form.species) e.species = 'Species is required';
    if (!form.mobile.trim()) e.mobile = 'Mobile number is required';
    else if (!/^\d{10}$/.test(form.mobile.trim())) e.mobile = 'Enter a valid 10-digit number';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSaving(true);
    try {
      await savePet(form, petId);
      showToast(petId ? 'Pet updated!' : 'Pet added!');
      navigate('/pets');
    } catch {
      showToast('Something went wrong', 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-card card">
      <div className="form-grid">
        {/* Pet Name */}
        <div className="form-group">
          <label className="form-label">Pet Name <span className="req">*</span></label>
          <input className={`form-input${errors.name ? ' error' : ''}`} value={form.name}
            onChange={(e) => set('name', e.target.value)} placeholder="e.g. Buddy" />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        {/* Species */}
        <div className="form-group">
          <label className="form-label">Species <span className="req">*</span></label>
          <select className={`form-select${errors.species ? ' error' : ''}`} value={form.species}
            onChange={(e) => set('species', e.target.value)}>
            <option value="">Select species</option>
            {SPECIES.map((s) => <option key={s}>{SPECIES_EMOJI[s]} {s}</option>)}
          </select>
          {errors.species && <span className="error-msg">{errors.species}</span>}
        </div>

        {/* Breed */}
        <div className="form-group">
          <label className="form-label">Breed</label>
          <input className="form-input" value={form.breed}
            onChange={(e) => set('breed', e.target.value)} placeholder="e.g. Golden Retriever" />
        </div>

        {/* Gender */}
        <div className="form-group">
          <label className="form-label">Gender</label>
          <select className="form-select" value={form.gender} onChange={(e) => set('gender', e.target.value)}>
            <option value="">Select gender</option>
            {GENDERS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>

        {/* Date of Birth */}
        <div className="form-group">
          <label className="form-label">Date of Birth</label>
          <input type="date" className="form-input" value={form.dob}
            onChange={(e) => set('dob', e.target.value)} max={new Date().toISOString().split('T')[0]} />
        </div>

        {/* Owner Name */}
        <div className="form-group">
          <label className="form-label">Owner Name</label>
          <input className="form-input" value={form.ownerName}
            onChange={(e) => set('ownerName', e.target.value)} placeholder="e.g. John Doe" />
        </div>

        {/* Mobile */}
        <div className="form-group">
          <label className="form-label">Mobile Number <span className="req">*</span></label>
          <input className={`form-input${errors.mobile ? ' error' : ''}`} value={form.mobile}
            onChange={(e) => set('mobile', e.target.value)} placeholder="10-digit number" maxLength={10} />
          {errors.mobile && <span className="error-msg">{errors.mobile}</span>}
        </div>

        {/* Color */}
        <div className="form-group">
          <label className="form-label">Color</label>
          <div className="color-checkboxes">
            {COLORS.map((c) => (
              <label key={c} className={`color-chip${form.color.includes(c) ? ' checked' : ''}`}
                onClick={() => toggleColor(c)}>
                <span className="color-dot"
                  style={{ background: COLOR_DOTS[c], border: c === 'White' ? '1px solid #ccc' : undefined }} />
                {c}
              </label>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="form-group full">
          <label className="form-label">Notes</label>
          <textarea className="form-textarea" value={form.notes}
            onChange={(e) => set('notes', e.target.value)} placeholder="Any additional notes..." />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? '⏳ Saving...' : petId ? '✓ Update Pet' : '➕ Add Pet'}
        </button>
      </div>
    </form>
  );
}
