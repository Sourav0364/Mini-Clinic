import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import { Toast } from './components/Toast';
import DashboardPage from './pages/DashboardPage';
import PetListPage from './pages/PetListPage';
import AddPetPage from './pages/AddPetPage';
import PetDetailPage from './pages/PetDetailPage';
import EditPetPage from './pages/EditPetPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/pets" element={<PetListPage />} />
            <Route path="/pets/:id" element={<PetDetailPage />} />
            <Route path="/add" element={<AddPetPage />} />
            <Route path="/edit/:id" element={<EditPetPage />} />
          </Routes>
        </main>
      </div>
      <Toast />
    </BrowserRouter>
  );
}
