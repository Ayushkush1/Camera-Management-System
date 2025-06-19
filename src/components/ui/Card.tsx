'use client';

import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string | React.ReactNode;
    subtitle?: string;
    icon?: React.ReactNode;
    headerActions?: React.ReactNode;
    footer?: React.ReactNode;
    padding?: 'none' | 'small' | 'medium' | 'large';
    borderColor?: string;
    gradient?: boolean;
    hoverable?: boolean;
    onClick?: () => void;
}

export default function Card({
    children,
    className = '',
    title,
    subtitle,
    icon,
    headerActions,
    footer,
    padding = 'medium',
    borderColor = 'border-gray-200',
    gradient = false,
    hoverable = false,
    onClick
}: CardProps) {
    const paddingMap = {
        none: 'p-0',
        small: 'p-3',
        medium: 'p-4 sm:p-5',
        large: 'p-6 sm:p-8',
    };

    const hasHeader = title || subtitle || icon || headerActions;

    return (
        <div
            className={`
                bg-white rounded-xl border ${borderColor} shadow-sm overflow-hidden
                ${gradient ? 'bg-gradient-to-br from-white to-gray-50/80' : ''}
                ${hoverable ? 'hover:shadow-md transition-shadow' : ''}
                ${onClick ? 'cursor-pointer' : ''}
                ${className}
            `}
            onClick={onClick}
        >
            {hasHeader && (
                <div className="flex items-center justify-between border-b border-gray-100 py-3 px-4">
                    <div className="flex items-center space-x-3">
                        {icon && (
                            <div className="flex-shrink-0 text-indigo-600">
                                {icon}
                            </div>
                        )}
                        <div>
                            {title && (
                                <h3 className="text-lg font-medium text-gray-900">
                                    {title}
                                </h3>
                            )}
                            {subtitle && (
                                <p className="text-sm text-gray-500">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>
                    {headerActions && (
                        <div>
                            {headerActions}
                        </div>
                    )}
                </div>
            )}

            <div className={paddingMap[padding]}>
                {children}
            </div>

            {footer && (
                <div className="border-t border-gray-100 bg-gray-50 px-4 py-3">
                    {footer}
                </div>
            )}
        </div>
    );
}
