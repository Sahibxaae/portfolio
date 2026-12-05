import { Navigate, Route, Routes } from 'react-router-dom';
import PortfolioHome from './PortfolioHome';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

const playAudioClick = () => {};

export function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioHome />} />
      <Route path="/login" element={<LoginPage soundEnabled={false} playAudioClick={playAudioClick} />} />
      <Route path="/dashboard" element={<DashboardPage soundEnabled={false} playAudioClick={playAudioClick} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
