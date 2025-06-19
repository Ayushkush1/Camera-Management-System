'use client';

import React from 'react';

type BadgeVariant = 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info';
type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    className?: string;
    rounded?: 'full' | 'md';
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    onClick?: () => void;
    removable?: boolean;
    onRemove?: () => void;
    disabled?: boolean;
}

export default function Badge({
    children,
    variant = 'default',
    size = 'sm',
    className = '',
    rounded = 'md',
    icon,
    iconPosition = 'left',
    onClick,
    removable = false,
    onRemove,
    disabled = false,
}: BadgeProps) {
    const variantStyles = {
        default: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
        primary: 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200',
        success: 'bg-green-100 text-green-800 hover:bg-green-200',
        danger: 'bg-red-100 text-red-800 hover:bg-red-200',
        warning: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
        info: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    };

    const sizeStyles = {
        xs: 'px-1.5 py-0.5 text-xs',
        sm: 'px-2.5 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-1.5 text-sm',
    };

    const roundedStyles = {
        full: 'rounded-full',
        md: 'rounded-md',
    };

    const isInteractive = onClick || removable;
    const iconSpacing = children ? (iconPosition === 'left' ? 'mr-1' : 'ml-1') : '';

    return (
        <span
            className={`
                inline-flex items-center font-medium transition-colors
                ${variantStyles[variant]} 
                ${sizeStyles[size]} 
                ${roundedStyles[rounded]}
                ${isInteractive ? 'cursor-pointer' : ''}
                ${disabled ? 'opacity-60 cursor-not-allowed' : ''}
                ${className}
            `}
            onClick={!disabled && onClick ? onClick : undefined}
        >
            {icon && iconPosition === 'left' && (
                <span className={`${iconSpacing} flex-shrink-0`}>{icon}</span>
            )}
            {children}
            {icon && iconPosition === 'right' && (
                <span className={`${iconSpacing} flex-shrink-0`}>{icon}</span>
            )}
            {removable && onRemove && !disabled && (
                <button
                    type="button"
                    className="flex-shrink-0 ml-1.5 -mr-1 h-4 w-4 rounded-full inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemove();
                    }}
                >
                    <span className="sr-only">Remove</span>
                    <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                        <path strokeLinecap="round" strokeWidth="1.5" d="M1 1l6 6m0-6L1 7" />
                    </svg>
                </button>
            )}
        </span>
    );
}
