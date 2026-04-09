import { Link } from 'react-router-dom';
import PetTable from '../components/PetTable';

export default function PetListPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">All Pets 🐾</div>
          <div className="page-subtitle">Manage and search all registered pets</div>
        </div>
        <Link to="/add" className="btn btn-primary">➕ Add New Pet</Link>
      </div>
      <PetTable />
    </div>
  );
}
