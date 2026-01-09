// App.tsx - Bus-ticketing only entry
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import BusTicketsView from './components/bus ticketing/components/BusTicketsView';
import BusSignIn from './components/bus ticketing/BusSignIn';
import BusSignUp from './components/bus ticketing/BusSignUp';
import BusDashboard from './components/bus ticketing/BusDashboard';
import BusForgotPassword from './components/bus ticketing/BusForgotPassword';

function AppLayout() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/bus-signup" replace />} />

      <Route
        path="/bus-signin"
        element={<BusSignIn onBack={() => navigate('/')} onSignIn={() => navigate('/bus-dashboard')} />}
      />

      <Route
        path="/bus-signup"
        element={<BusSignUp onBack={() => navigate('/')} />}
      />

      <Route path="/bus-dashboard" element={<BusDashboard />} />

      <Route path="/bus-forgot" element={<BusForgotPassword />} />

      <Route path="/bus-tickets" element={<BusTicketsView onBack={() => navigate('/bus-dashboard')} />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
