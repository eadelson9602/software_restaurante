import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './presentation/stores/auth.store';
import LoginPage from './presentation/pages/LoginPage';
import DashboardPage from './presentation/pages/DashboardPage';
import MenusPage from './presentation/pages/MenusPage';
import PedidosPage from './presentation/pages/PedidosPage';
import ReservasPage from './presentation/pages/ReservasPage';
import FacturacionPage from './presentation/pages/FacturacionPage';
import ReportesPage from './presentation/pages/ReportesPage';
import UsuariosPage from './presentation/pages/UsuariosPage';
import ProtectedRoute from './presentation/components/ProtectedRoute';
import './App.css';

function App() {
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Verificar si hay token guardado al cargar la app
    const token = localStorage.getItem('token');
    if (token) {
      useAuthStore.setState({ isAuthenticated: true });
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/menus"
          element={
            <ProtectedRoute>
              <MenusPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/pedidos"
          element={
            <ProtectedRoute>
              <PedidosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/reservas"
          element={
            <ProtectedRoute>
              <ReservasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/facturacion"
          element={
            <ProtectedRoute>
              <FacturacionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/reportes"
          element={
            <ProtectedRoute>
              <ReportesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/usuarios"
          element={
            <ProtectedRoute>
              <UsuariosPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
