import React from 'react';

export const Card = ({ children }) => {
  return (
    <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
      {children}
    </div>
  );
};