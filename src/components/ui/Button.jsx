import React from "react";

export const Button = ({
  children,
  type = "button",
  disabled = false,
  loading = false,
  onClick,
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className="w-full mt-2 py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-semibold rounded-lg text-sm transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          <span>Autenticando...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};
