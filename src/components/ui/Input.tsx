'use client';

import React, { useState } from 'react';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    hint?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    fullWidth?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, hint, className = '', leftIcon, rightIcon, fullWidth = true, ...props }, ref) => {
        const id = props.id || props.name;
        const [showPassword, setShowPassword] = useState(false);
        const isPasswordInput = props.type === 'password';

        // Toggle password visibility
        const togglePasswordVisibility = () => {
            setShowPassword(!showPassword);
        };

        // Determine dynamic type for password fields
        const inputType = isPasswordInput
            ? (showPassword ? 'text' : 'password')
            : props.type;

        return (
            <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
                {label}
            </label>
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                            {leftIcon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        id={id}
                        className={`appearance-none block ${fullWidth ? 'w-full' : ''} px-3 py-2.5 
                        ${leftIcon ? 'pl-10' : ''} 
                        ${(rightIcon || isPasswordInput) ? 'pr-10' : ''} 
                        border ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'} 
                        rounded-md shadow-sm placeholder-gray-400 focus:outline-none transition-all 
                        focus:shadow-sm focus:shadow-indigo-100/50 hover:border-indigo-300
                        sm:text-sm ${className}`}
                        {...props}
                        type={inputType}
                    />
                    {rightIcon && !isPasswordInput && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-500">
                            {rightIcon}
                        </div>
                    )}
                    {isPasswordInput && (
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-indigo-500 focus:outline-none"
                            tabIndex={-1}
                        >
                            {showPassword ? (
                                <EyeSlashIcon className="h-5 w-5" aria-hidden="true" />
                            ) : (
                                <EyeIcon className="h-5 w-5" aria-hidden="true" />
                            )}
                        </button>
                    )}
                </div>
                {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
                {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
