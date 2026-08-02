import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginForm } from './components/LoginForm';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLayout } from './components/layout/AdminLayout';
import { PerfilPage } from './pages/PerfilPage';

const DashboardPage = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 mb-2">🌱 Resumen General</h2>
    <p className="text-sm text-slate-600">Bienvenido al panel de control de WinBin.</p>
  </div>
);

const UsuariosPage = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 mb-2">👥 Gestión de Usuarios</h2>
    <p className="text-sm text-slate-600">Lista y administración de usuarios del sistema.</p>
  </div>
);

const RegistrosPage = () => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 mb-2">♻️ Registros de Reciclaje</h2>
    <p className="text-sm text-slate-600">Histórico de material reciclado recolectado.</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <LoginForm
              onLoginSuccess={() => (window.location.href = '/dashboard')}
            />
          }
        />|
        <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ADMIN']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/usuarios" element={<UsuariosPage />} />
            <Route path="/registros" element={<RegistrosPage />} />
            <Route path="/Perfil" element={<PerfilPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}