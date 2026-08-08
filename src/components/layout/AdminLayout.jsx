// src/components/layout/AdminLayout.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar, SidebarToggle } from './Sidebar';
import { usePreferencias } from '../../context/PreferenciasContext';
import { useAuditoriaSocket } from '../../hooks/useAuditoriaSocket';
import { NotificationBell } from '../NotificationBell';

export const AdminLayout = () => {
  const { agregarAuditoria } = usePreferencias();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useAuditoriaSocket((data) => {
    agregarAuditoria(data);
  });

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex">
      <Sidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onToggleOpen={() => setSidebarOpen((prev) => !prev)}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar>
          <SidebarToggle onClick={() => setSidebarOpen(true)} />
          <NotificationBell />
        </Navbar>
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
