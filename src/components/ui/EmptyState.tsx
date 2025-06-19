'use client';

import React from 'react';
import Button from './Button';

interface EmptyStateProps {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    action?: {
        label: string;
        onClick: () => void;
        variant?: 'primary' | 'secondary' | 'outline';
    };
    secondaryAction?: {
        label: string;
        onClick: () => void;
        variant?: 'primary' | 'secondary' | 'outline';
    };
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    centered?: boolean;
}

export default function EmptyState({
    title,
    description,
    icon,
    action,
    secondaryAction,
    className = '',
    size = 'md',
    centered = false
}: EmptyStateProps) {
    const sizeClasses = {
        sm: {
            container: 'py-4 px-6',
            icon: 'h-12 w-12 mb-2',
            title: 'text-sm font-medium',
            description: 'text-xs',
        },
        md: {
            container: 'py-8 px-6',
            icon: 'h-16 w-16 mb-3',
            title: 'text-base font-medium',
            description: 'text-sm',
        },
        lg: {
            container: 'py-12 px-8',
            icon: 'h-20 w-20 mb-4',
            title: 'text-lg font-medium',
            description: 'text-base',
        },
    };

    return (
        <div
            className={`
                bg-white rounded-xl border border-gray-100 shadow-sm
                ${sizeClasses[size].container}
                ${centered ? 'flex flex-col items-center justify-center text-center' : ''} 
                ${className}
            `}
        >
            {icon && (
                <div className={`${centered ? 'mx-auto' : ''} ${sizeClasses[size].icon} text-gray-400`}>
                    {icon}
                </div>
            )}
            <h3 className={`${sizeClasses[size].title} text-gray-900`}>{title}</h3>
            {description && (
                <p className={`${sizeClasses[size].description} text-gray-500 mt-1 mb-4 max-w-md ${centered ? 'mx-auto' : ''}`}>
                    {description}
                </p>
            )}
            {(action || secondaryAction) && (
                <div className={`mt-4 flex ${centered ? 'justify-center' : ''} space-x-3`}>
                    {action && (
                        <Button
                            variant={action.variant || 'primary'}
                            size="md"
                            onClick={action.onClick}
                        >
                            {action.label}
                        </Button>
                    )}
                    {secondaryAction && (
                        <Button
                            variant={secondaryAction.variant || 'outline'}
                            size="md"
                            onClick={secondaryAction.onClick}
                        >
                            {secondaryAction.label}
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}
