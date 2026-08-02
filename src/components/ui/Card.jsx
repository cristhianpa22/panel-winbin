import React from 'react';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`w-full max-w-sm bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50 border border-slate-100 dark:border-slate-800 ${className}`}>
      {children}
    </div>
  );
};