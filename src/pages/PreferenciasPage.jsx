import React from 'react';
import { usePreferencias } from '../context/PreferenciasContext';
import { Card } from '../components/ui/Card';


export const PreferenciasPage = () => {
  const { tema, toggleTema, notificacionesActivas, toggleNotificaciones} = usePreferencias();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-emerald-700 to-teal-600 rounded-2xl p-6 text-white shadow-md">
        <h2 className="text-xl font-bold">⚙️ Preferencias del Sistema</h2>
        <p className="text-xs text-emerald-100 mt-1">
          Personaliza el aspecto del panel y gestiona la experiencia visual de tu cuenta.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">🎨 Apariencia de la Interfaz</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Selecciona el tema de tu preferencia para navegar por la plataforma.
            </p>
          </div>

          <div className="space-y-3">
            <div
              onClick={toggleTema}
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                tema === 'light'
                  ? 'border-emerald-500 bg-emerald-50/50 text-emerald-900 font-semibold'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">☀️</span>
                <div>
                  <p className="text-xs text-slate-800 dark:text-slate-100">Modo Claro</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">Ideal para entornos muy iluminados</p>
                </div>
              </div>
              <input
                type="radio"
                name="tema"
                checked={tema === 'light'}
                onChange={() => {}}
                className="accent-emerald-600"
              />
            </div>

            <div
              onClick={toggleTema}
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                tema === 'dark'
                  ? 'border-emerald-500 bg-emerald-950/20 text-emerald-400 font-semibold'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">🌙</span>
                <div>
                  <p className="text-xs">Modo Oscuro</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">Reduce el cansancio visual en entornos oscuros</p>
                </div>
              </div>
              <input
                type="radio"
                name="tema"
                checked={tema === 'dark'}
                onChange={() => {}}
                className="accent-emerald-600"
              />
            </div>
          </div>
        </Card>
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">🔔 Avisos y Alertadores</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Controla las alertas emergentes de la interfaz.
            </p>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Alertas en pantalla (Toasts)</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                Muestra avisos al guardar cambios, cambiar contraseña o completar acciones.
              </p>
            </div>

            
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notificacionesActivas}
                onChange={toggleNotificaciones}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-emerald-600"></div>
            </label>
          </div>
        </Card>
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">🔔 Notificaciones WebSocket</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Activa o pausa las alertas de auditoría del servidor en tiempo real.
            </p>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Notificaciones en tiempo real
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {notificacionesActivas
                  ? 'Recibiendo eventos de auditoría'
                  : 'Notificaciones emergentes pausadas'}
              </p>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notificacionesActivas}
                onChange={toggleNotificaciones}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-emerald-600"></div>
            </label>
          </div>
        </Card>

        
      </div>
    </div>
  );
};