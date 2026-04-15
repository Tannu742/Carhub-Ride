import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import DashboardLayout from './layout/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import OverviewPage from './pages/OverviewPage';
import BookingBoardPage from './pages/BookingBoardPage';
import DriverManagementPage from './pages/DriverManagementPage';
import RideDeskPage from './pages/RideDeskPage';
import FareCalculatorPage from './pages/FareCalculatorPage';
import BookingHistoryPage from './pages/BookingHistoryPage';
import { startRealtimeSimulation } from './features/cab/cabSlice';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const stop = dispatch(startRealtimeSimulation());
    return () => stop();
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
        >
        <Route index element={<Navigate to="/overview" replace />} />
        <Route path="overview" element={<OverviewPage />} />
        <Route path="bookings" element={<BookingBoardPage />} />
        <Route path="drivers" element={<DriverManagementPage />} />
        <Route path="rides" element={<RideDeskPage />} />
        <Route path="fares" element={<FareCalculatorPage />} />
        <Route path="history" element={<BookingHistoryPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/overview" replace />} />
    </Routes>
  );
}

export default App;
