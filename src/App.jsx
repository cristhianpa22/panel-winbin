import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginForm } from './components/LoginForm';
import { ProtectedRoute } from './components/ProtectedRoute';

const DashboardProvisorio = () => (
  <div className="p-8">
    <h1 className="text-2xl font-bold">🌱 Dashboard WinBin - Solo para Administradores</h1>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={<LoginForm onLoginSuccess={() => (window.location.href = '/dashboard')} />} />

        <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ADMIN']} />}>
          <Route path="/dashboard" element={<DashboardProvisorio />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}