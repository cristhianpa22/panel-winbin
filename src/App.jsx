import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginForm } from "./components/LoginForm";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLayout } from "./components/layout/AdminLayout";
import { PerfilPage } from "./pages/PerfilPage";
import { PreferenciasProvider } from "./context/PreferenciasContext";
import { PreferenciasPage } from './pages/PreferenciasPage';

const DashboardPage = () => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
      🌱 Resumen General
    </h2>
    <p className="text-sm text-slate-600 dark:text-slate-400">
      Bienvenido al panel de control de WinBin.
    </p>
  </div>
);

const UsuariosPage = () => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
      👥 Gestión de Usuarios
    </h2>
    <p className="text-sm text-slate-600 dark:text-slate-400">
      Lista y administración de usuarios del sistema.
    </p>
  </div>
);

const RegistrosPage = () => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
      ♻️ Registros de Reciclaje
    </h2>
    <p className="text-sm text-slate-600 dark:text-slate-400">
      Histórico de material reciclado recolectado.
    </p>
  </div>
);

export default function App() {
  return (
    <PreferenciasProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <LoginForm
                onLoginSuccess={() => (window.location.href = "/dashboard")}
              />
            }
          />
          |
          <Route
            element={<ProtectedRoute allowedRoles={["ROLE_ADMIN", "ADMIN"]} />}
          >
            <Route element={<AdminLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/usuarios" element={<UsuariosPage />} />
              <Route path="/registros" element={<RegistrosPage />} />
              <Route path="/Perfil" element={<PerfilPage />} />
              <Route path="/Preferencias" element={<PreferenciasPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </PreferenciasProvider>
  );
}
