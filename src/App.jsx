import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginForm } from "./components/LoginForm";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLayout } from "./components/layout/AdminLayout";
import { PerfilPage } from "./pages/PerfilPage";
import { PreferenciasProvider } from "./context/PreferenciasContext";
import { PreferenciasPage } from "./pages/PreferenciasPage";
import { RecordPage } from "./pages/RecordPage";
import { UsersPage } from "./pages/UsersPage";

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
          <Route
            element={<ProtectedRoute allowedRoles={["ROLE_ADMIN", "ADMIN"]} />}
          >
            <Route element={<AdminLayout />}>
              <Route
                path="/dashboard"
                element={
                  <RecordPage
                    title="Resumen General"
                    icon="🌱"
                    description="Bienvenido al panel de control de WinBin."
                  />
                }
              />
              <Route
                path="/auditoria"
                element={
                  <RecordPage
                    title="Auditoría"
                    icon="📋"
                    description="Registro de acciones y cambios realizados en el sistema."
                  />
                }
              />
              <Route
                path="/categoria-puntaje"
                element={
                  <RecordPage
                    title="Categoría Puntaje"
                    icon="⭐"
                    description="Gestión de categorías y puntajes del sistema de recompensas."
                  />
                }
              />
              <Route
                path="/cursos"
                element={
                  <RecordPage
                    title="Cursos"
                    icon="📚"
                    description="Administración de cursos y grupos académicos."
                  />
                }
              />
              <Route
                path="/detalle-session"
                element={
                  <RecordPage
                    title="Detalle Sesión"
                    icon="🕐"
                    description="Detalle de sesiones de reciclaje y actividad de usuarios."
                  />
                }
              />
              <Route
                path="/historial-ganadores"
                element={
                  <RecordPage
                    title="Historial Ganadores"
                    icon="🏆"
                    description="Histórico de ganadores en rankings y competencias."
                  />
                }
              />
              <Route
                path="/material"
                element={
                  <RecordPage
                    title="Material"
                    icon="♻️"
                    description="Catálogo y gestión de materiales reciclables."
                  />
                }
              />
              <Route
                path="/periodo-ranking"
                element={
                  <RecordPage
                    title="Periodo Ranking"
                    icon="📊"
                    description="Configuración de periodos y rankings del sistema."
                  />
                }
              />
              <Route
                path="/recursos-multimedia"
                element={
                  <RecordPage
                    title="Recursos Multimedia"
                    icon="🎬"
                    description="Gestión de imágenes, videos y recursos educativos."
                  />
                }
              />
              <Route
                path="/registro-ia"
                element={
                  <RecordPage
                    title="Registro IA"
                    icon="🤖"
                    description="Registros generados por el módulo de inteligencia artificial."
                  />
                }
              />
              <Route
                path="/usuarios"
                element={
                  <UsersPage/>
                }
              />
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
