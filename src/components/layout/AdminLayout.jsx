// src/components/layout/AdminLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { usePreferencias } from '../../context/PreferenciasContext';
import { useAuditoriaSocket } from '../../hooks/useAuditoriaSocket';
import { NotificationBell } from '../NotificationBell';

export const AdminLayout = ({ children }) => {
  const { agregarAuditoria } = usePreferencias();
  
  useAuditoriaSocket((data) => {
    agregarAuditoria(data);
  });
  
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex">

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar>
          <NotificationBell />
        </Navbar>
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};