import React from 'react';

export const Alert = ({ message, type = 'error' }) => {
  if (!message) return null;

  const isError = type === 'error';

  return (
    <div
      className={`p-3 mb-4 rounded-lg text-xs font-medium text-center transition-all ${
        isError
          ? 'bg-rose-50 border border-rose-200 text-rose-700'
          : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
      }`}
    >
      {message}
    </div>
  );
};