import React, { createContext, useContext, useState, useEffect } from "react";

const PreferenciasContext = createContext();

export const PreferenciasProvider = ({ children }) => {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [notificacionesActivas, setNotificacionesActivas] = useState(() => {
    const guardado = localStorage.getItem("notificaciones_activas");
    return guardado !== null ? JSON.parse(guardado) : true;
  });

  const [notificacionesAuditoria, setNotificacionesAuditoria] = useState(() => {
    const guardado = localStorage.getItem("historial_auditoria");
    return guardado ? JSON.parse(guardado) : [];
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("theme", tema);
    if (tema === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [tema]);

  useEffect(() => {
    localStorage.setItem(
      "notificaciones_activas",
      JSON.stringify(notificacionesActivas),
    );
  }, [notificacionesActivas]);

  useEffect(() => {
    localStorage.setItem(
      "historial_auditoria",
      JSON.stringify(notificacionesAuditoria),
    );
  }, [notificacionesAuditoria]);

  const toggleTema = () => {
    setTema((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleNotificaciones = () => {
    setNotificacionesActivas((prev) => !prev);
  };

  const notify = (mensaje, tipo = "info") => {
    if (!notificacionesActivas) return;
    setToast({ mensaje, tipo });
    setTimeout(() => setToast(null), 3500);
  };

  const agregarAuditoria = (evento) => {
    if (!notificacionesActivas) return;

    const nuevaAuditoria = {
      id: Date.now(),
      mensaje: evento.mensaje,
      accion: evento.accion,
      usuario: evento.usuario,
      tabla: evento.tabla,
      fecha: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      leida: false,
    };

    setNotificacionesAuditoria((prev) => [nuevaAuditoria, ...prev]);

    setToast({
      mensaje: evento.mensaje,
      tipo:
        evento.accion === "DELETE"
          ? "error"
          : evento.accion === "INSERT"
            ? "success"
            : "info",
    });
    setTimeout(() => setToast(null), 3500);
  };

  const marcarAuditoriasLeidas = () => {
    setNotificacionesAuditoria((prev) =>
      prev.map((n) => ({ ...n, leida: true })),
    );
  };

  const limpiarAuditorias = () => {
    setNotificacionesAuditoria([]);
  };

  return (
    <PreferenciasContext.Provider
      value={{
        tema,
        toggleTema,
        notificacionesActivas,
        toggleNotificaciones,
        notify,
        notificacionesAuditoria,
        agregarAuditoria,
        marcarAuditoriasLeidas,
        limpiarAuditorias,
      }}
    >
      {children}

      {toast && notificacionesActivas && (
        <div
          className={`fixed bottom-5 right-5 px-4 py-3 rounded-xl shadow-xl text-white font-medium text-sm transition-all duration-300 z-50 flex items-center gap-2 ${
            toast.tipo === "success"
              ? "bg-emerald-600"
              : toast.tipo === "error"
                ? "bg-rose-600 "
                : "bg-slate-800 "
          }`}
        >
          <span>
            {toast.tipo === "success"
              ? "✓"
              : toast.tipo === "error"
                ? "✕"
                : "ℹ"}
          </span>
          <span>{toast.mensaje}</span>
        </div>
      )}
    </PreferenciasContext.Provider>
  );
};

export const usePreferencias = () => useContext(PreferenciasContext);