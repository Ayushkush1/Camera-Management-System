import React from 'react';

interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'ghost';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    disabled?: boolean;
    onClick?: () => void;
    fullWidth?: boolean;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    className = '',
    disabled = false,
    onClick,
    fullWidth = false,
    icon,
    iconPosition = 'left'
}: ButtonProps) {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md focus:outline-none transition-all duration-200 shadow-sm active:scale-97 active:translate-y-0.5';

    const variantClasses = {
        primary: 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:from-indigo-700 hover:to-indigo-800 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 border border-transparent',
        secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:text-indigo-600 hover:border-indigo-300 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500',
        outline: 'bg-transparent text-indigo-600 border border-indigo-500 hover:bg-indigo-50 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500',
        danger: 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 focus:ring-2 focus:ring-offset-2 focus:ring-red-500 border border-transparent',
        success: 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-offset-2 focus:ring-green-500 border border-transparent',
        ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-indigo-600 hover:shadow focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500',
    };

    const sizeClasses = {
        xs: 'px-2.5 py-1 text-xs',
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
    };

    const disabledClasses = disabled ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md hover:shadow-indigo-100';
    const widthClass = fullWidth ? 'w-full' : '';
    const iconSpacing = children ? (iconPosition === 'left' ? 'mr-2' : 'ml-2') : '';

    return (
        <button
            type={type}
            className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${widthClass} ${className}`}
            disabled={disabled}
            onClick={onClick}
        >
            {icon && iconPosition === 'left' && <span className={iconSpacing}>{icon}</span>}
            {children}
            {icon && iconPosition === 'right' && <span className={iconSpacing}>{icon}</span>}
        </button>
    );
}
