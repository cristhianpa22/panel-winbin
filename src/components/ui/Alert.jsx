import React from 'react';

export const Alert = ({ message, type = 'error' }) => {
  if (!message) return null;

  const isError = type === 'error';

  return (
    <div
      className={`p-3 mb-4 rounded-lg text-xs font-medium text-center transition-all ${
        isError
          ? 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-400'
          : 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
      }`}
    >
      {message}
    </div>
  );
};