import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';

import MainLayout from './components/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ChoferesPage from './pages/ChoferesPage';
import VehiculosPage from './pages/VehiculosPage';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Ruta de Login (Pública) */}
        <Route path="/login" element={<LoginPage />} />

        {/* Ruta Padre Protegida que renderiza el Layout */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Rutas Hijas (que se cargan en el <Outlet /> del MainLayout) */}
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="choferes" element={<ChoferesPage />} />
          <Route path="vehiculos" element={<VehiculosPage />} />

          {/* --- ¡RUTAS TEMPORALES! --- */}
          {/* Apuntan al Dashboard para que los enlaces no se rompan */}
          <Route path="rutas" element={<DashboardPage />} />
          <Route path="hojas-ruta" element={<DashboardPage />} />

        </Route>

        {/* Redirección por defecto */}
        <Route 
          path="*" 
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} 
        />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;