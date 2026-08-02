import React, { useState, useRef, useEffect } from "react";
import { usePreferencias } from "../context/PreferenciasContext";

export const NotificationBell = () => {
  const {
    notificacionesAuditoria,
    notificacionesActivas,
    marcarAuditoriasLeidas,
    limpiarAuditorias,
  } = usePreferencias();

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const sinLeer = notificacionesAuditoria.filter((n) => !n.leida).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!isOpen && sinLeer > 0) {
      marcarAuditoriasLeidas();
    }
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={handleToggle}
        className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
        title="Auditoría del Sistema"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
          />
        </svg>

        {notificacionesActivas && sinLeer > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
            {sinLeer > 9 ? "9+" : sinLeer}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 z-50 overflow-hidden">
          <div className="p-3.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/80">
            <span className="font-bold text-xs text-slate-800 dark:text-slate-100">
              📋 Logs de Auditoría
            </span>

            {notificacionesAuditoria.length > 0 && (
              <button
                onClick={limpiarAuditorias}
                className="text-[11px] text-slate-400 hover:text-rose-500 transition-colors font-medium"
              >
                Limpiar logs
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
            {notificacionesAuditoria.length === 0 ? (
              <div className="p-6 text-center text-slate-400 dark:text-slate-500 text-xs">
                Sin eventos de auditoría registrados
              </div>
            ) : (
              notificacionesAuditoria.map((item) => (
                <div
                  key={item.id}
                  className={`p-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/40 flex items-start gap-3 ${
                    !item.leida ? "bg-emerald-50/30 dark:bg-emerald-950/10" : ""
                  }`}
                >
                  <span
                    className={`mt-0.5 text-xs p-1.5 rounded-lg flex-shrink-0 ${
                      item.accion === "DELETE"
                        ? "bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
                        : item.accion === "INSERT"
                          ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {item.accion === "DELETE"
                      ? "🗑️"
                      : item.accion === "INSERT"
                        ? "➕"
                        : "✏️"}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-tight">
                      {item.mensaje}
                    </p>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                      {item.fecha}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
