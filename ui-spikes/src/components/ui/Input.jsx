import React from 'react';

export const Input = ({
    label,
    error,
    id,
    className = '',
    ...props
}) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`
          w-full px-3 py-2 bg-white border rounded-lg text-slate-900 placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent
          disabled:bg-slate-50 disabled:text-slate-500
          transition duration-200
          ${error ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-300'}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-brand-600">{error}</p>
            )}
        </div>
    );
};
