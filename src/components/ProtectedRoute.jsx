// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../services/authService';

export const ProtectedRoute = ({ allowedRoles = [] }) => {
  const token = authService.getToken();
  const userRole = authService.getUserRole();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-100 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 text-rose-600 rounded-full text-3xl mb-4">
            🚫
          </div>
          <h1 className="text-xl font-bold text-slate-800 mb-2">Acceso Denegado</h1>
          <p className="text-sm text-slate-600 mb-6">
            No tienes los permisos necesarios para ingresar a este panel.
          </p>
          <button
            onClick={() => authService.logout()}
            className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-lg text-sm transition-all"
          >
            Volver al Login
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;
};