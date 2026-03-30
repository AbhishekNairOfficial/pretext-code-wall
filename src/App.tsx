import { Navigate, Route, Routes } from 'react-router-dom';
import { LegacyDashboardPage } from './pages/LegacyDashboardPage';
import { PretextDashboardPage } from './pages/PretextDashboardPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/pretext" replace />} />
      <Route path="/pretext" element={<PretextDashboardPage />} />
      <Route path="/old" element={<LegacyDashboardPage />} />
    </Routes>
  );
}
