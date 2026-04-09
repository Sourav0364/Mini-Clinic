import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPet } from '../hooks/usePets';
import PetForm from '../components/PetForm';

export default function EditPetPage() {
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
      <Link to={`/pets/${id}`} className="back-link">← Back to Details</Link>
      <div className="page-header">
        <div>
          <div className="page-title">Edit Pet ✏️</div>
          <div className="page-subtitle">Update information for {pet.name}</div>
        </div>
      </div>
      <PetForm initial={pet} petId={id} />
    </div>
  );
}
