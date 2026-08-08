import React from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faChevronLeft,
  faChevronRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { sidebarNavItems } from "./sidebarNavItems";

export const Sidebar = ({
  isOpen,
  isCollapsed,
  onToggleOpen,
  onToggleCollapse,
  onNavigate,
}) => {
  const sidebarWidth = isCollapsed ? "w-[4.5rem]" : "w-64";

  const linkClass = ({ isActive }) =>
    [
      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
      isActive
        ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/20"
        : "text-slate-600 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-700 dark:hover:text-emerald-400",
    ].join(" ");

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      onNavigate?.();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onToggleOpen}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          "fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col",
          "bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800",
          "transition-all duration-300 ease-in-out shadow-xl lg:shadow-none",
          sidebarWidth,
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        <div className="h-[5.5rem] px-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shrink-0">
          {!isCollapsed && (
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-lg shrink-0">
                🌱
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  WinBin
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  Panel Admin
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden lg:flex p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isCollapsed ? "Expandir menú" : "Contraer menú"}
          >
            <FontAwesomeIcon
              icon={isCollapsed ? faChevronRight : faChevronLeft}
              className="w-5 h-5"
            />
          </button>

          <button
            type="button"
            onClick={onToggleOpen}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Cerrar menú"
          >
            <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-1">
          {sidebarNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={handleNavClick}
              title={isCollapsed ? item.label : undefined}
              className={linkClass}
            >
              <FontAwesomeIcon icon={item.icon} className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {!isCollapsed && (
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 shrink-0">
            <p className="text-[10px] text-center text-slate-400 dark:text-slate-500">
              WinBin © 2026
            </p>
          </div>
        )}
      </aside>
    </>
  );
};

export const SidebarToggle = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
    aria-label="Abrir menú"
  >
    <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
  </button>
);
