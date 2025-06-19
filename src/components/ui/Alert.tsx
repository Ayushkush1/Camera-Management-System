'use client';

import React from 'react';
import {
    ExclamationCircleIcon,
    InformationCircleIcon,
    CheckCircleIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';

export type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
    title?: string;
    message: string;
    variant: AlertVariant;
    onDismiss?: () => void;
    className?: string;
    icon?: React.ReactNode;
    showIcon?: boolean;
    actions?: React.ReactNode;
}

export default function Alert({
    title,
    message,
    variant = 'info',
    onDismiss,
    className = '',
    icon,
    showIcon = true,
    actions
}: AlertProps) {
    const variantStyles = {
        success: {
            container: 'bg-green-50 border-green-200 text-green-800',
            icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
            title: 'text-green-800',
            message: 'text-green-700',
            dismissButton: 'text-green-500 hover:bg-green-100 hover:text-green-700'
        },
        error: {
            container: 'bg-red-50 border-red-200 text-red-800',
            icon: <ExclamationCircleIcon className="h-5 w-5 text-red-500" />,
            title: 'text-red-800',
            message: 'text-red-700',
            dismissButton: 'text-red-500 hover:bg-red-100 hover:text-red-700'
        },
        warning: {
            container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
            icon: <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />,
            title: 'text-yellow-800',
            message: 'text-yellow-700',
            dismissButton: 'text-yellow-500 hover:bg-yellow-100 hover:text-yellow-700'
        },
        info: {
            container: 'bg-indigo-50 border-indigo-200 text-indigo-800',
            icon: <InformationCircleIcon className="h-5 w-5 text-indigo-500" />,
            title: 'text-indigo-800',
            message: 'text-indigo-700',
            dismissButton: 'text-indigo-500 hover:bg-indigo-100 hover:text-indigo-700'
        }
    };

    const styles = variantStyles[variant];

    return (
        <div className={`rounded-lg border p-4 ${styles.container} ${className}`}>
            <div className="flex">
                {showIcon && (
                    <div className="flex-shrink-0">
                        {icon || styles.icon}
                    </div>
                )}
                <div className={`${showIcon ? 'ml-3' : ''} flex-1`}>
                    {title && (
                        <h3 className={`text-sm font-medium ${styles.title}`}>{title}</h3>
                    )}
                    <div className={`${title ? 'mt-2' : ''} text-sm ${styles.message}`}>
                        {message}
                    </div>
                    {actions && (
                        <div className="mt-4 flex gap-x-2">
                            {actions}
                        </div>
                    )}
                </div>
                {onDismiss && (
                    <button
                        type="button"
                        className={`ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex items-center justify-center ${styles.dismissButton} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                        onClick={onDismiss}
                        aria-label="Dismiss"
                    >
                        <XMarkIcon className="h-4 w-4" />
                    </button>
                )}
            </div>
        </div>
    );
}
