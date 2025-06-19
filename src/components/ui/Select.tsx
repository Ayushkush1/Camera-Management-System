'use client';

import React from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: { value: string; label: string; disabled?: boolean; }[];
    error?: string;
    hint?: string;
    icon?: React.ReactNode;
    fullWidth?: boolean;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, options, error, hint, icon, fullWidth = true, className = '', ...props }, ref) => {
        const id = props.id || props.name;
        const isRequired = props.required;

        return (
            <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
                <div className="flex justify-between">                    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
                    {label} {isRequired && <span className="text-red-500">*</span>}
                </label>
                    {props.multiple && (
                        <span className="text-xs text-gray-500">Hold Ctrl/Cmd to select multiple</span>
                    )}
                </div>
                <div className="relative">
                    {icon && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                            {icon}
                        </div>
                    )}
                    <select
                        ref={ref}
                        id={id}
                        className={`appearance-none block ${fullWidth ? 'w-full' : ''} ${icon ? 'pl-10' : 'pl-3'
                            } pr-10 py-2.5 text-base border ${error
                                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                                : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'
                            } focus:outline-none sm:text-sm rounded-md shadow-sm 
                        hover:border-indigo-300 focus:shadow-sm focus:shadow-indigo-100/50 transition-all
                        bg-white ${className}`}
                        {...props}
                    >
                        {options.map((option) => (
                            <option
                                key={`${option.value}-${option.label}`}
                                value={option.value}
                                disabled={option.disabled}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <ChevronDownIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                </div>
                {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
                {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
            </div>
        );
    }
);

Select.displayName = 'Select';

export default Select;
