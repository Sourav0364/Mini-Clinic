import { Link } from 'react-router-dom';
import PetForm from '../components/PetForm';

export default function AddPetPage() {
  return (
    <div>
      <Link to="/pets" className="back-link">← Back to Pets</Link>
      <div className="page-header">
        <div>
          <div className="page-title">Add New Pet 🐾</div>
          <div className="page-subtitle">Register a new pet at the clinic</div>
        </div>
      </div>
      <PetForm />
    </div>
  );
}
