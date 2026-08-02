// src/components/layout/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { userService } from "../../services/userService";
import { authService } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export const Navbar = (props) => {
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const cargarPerfil = async () => {
      try {
        const data = await userService.getMiPerfil();
        setPerfil(data);
      } catch (error) {
        console.error("Error al cargar el perfil del usuario:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarPerfil();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const obtenerIniciales = (nombre) => {
    if (!nombre) return "A";
    return nombre
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="h-22 bg-white dark:bg-slate-900 px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm border-4 border-[#205427] dark:border-slate-800">
      <div className="flex items-center gap-3 bg-[#4ADE80] dark:bg-emerald-700 p-2 rounded-md border-2 border-[#205427] dark:border-emerald-600 shadow-lg shadow-[#205427]/30">
        <div className="hidden sm:block">
          <p className="font-sans font-bold tracking-wider uppercase text-slate-800 dark:text-white">
            WinBin | Administrator
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3">{props.children}</div>
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 rounded-full text-xs font-semibold">
          <span>Puntos: {perfil?.puntos}</span>
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            {loading ? (
              <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
            ) : perfil?.avatarUrl ? (
              <img
                src={perfil.avatarUrl}
                alt={perfil.nombre}
                className="w-9 h-9 rounded-full object-cover border border-emerald-500"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs shadow-sm">
                {obtenerIniciales(perfil?.nombre)}
              </div>
            )}

            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight">
                {perfil?.nombre || "Cargando..."}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                {perfil?.rol || "ROLE_ADMIN"}
              </span>
            </div>

            <svg
              className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="py-1">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    navigate("/Perfil");
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
                >
                  <span>👤</span>
                  <span>Mi Perfil</span>
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    navigate("/Preferencias");
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
                >
                  <span>⚙️</span>
                  <span>Preferencias</span>
                </button>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>
              <button
                onClick={() => authService.logout()}
                className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2.5 transition-colors"
              >
                <span>🚪</span>
                <span>Cerrar Sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
