import React from 'react';

export const Input = ({ label, type = 'text', value, onChange, placeholder, required = false,  }) => {
    return (
        <div className='mb-4 flex flex-col gap-1.5'>
            {label && (
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    {label}
                </label>
            )}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
            />
        </div>
    );
};