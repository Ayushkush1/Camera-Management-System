import React from 'react';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    children?: React.ReactNode;
    icon?: React.ReactNode;
    centerTitle?: boolean;
}

export default function PageHeader({ title, subtitle, children, icon, centerTitle = false }: PageHeaderProps) {
    return (
        <div className={`flex flex-col ${centerTitle ? 'sm:items-center' : 'sm:flex-row justify-between items-start sm:items-center'} mb-8 pb-5 border-b border-gray-200`}>
            <div className={`flex items-center ${centerTitle ? 'flex-col text-center' : ''}`}>
                {icon && !centerTitle && (
                    <div className="hidden sm:flex mr-4 p-3 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 rounded-lg shadow-sm">
                        {icon}
                    </div>
                )}
                {icon && centerTitle && (
                    <div className="flex mb-3 p-3.5 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 rounded-full shadow-sm">
                        {icon}
                    </div>
                )}
                <div>
                    <h1 className="text-2xl font-bold text-gray-500 flex items-center">
                        {icon && !centerTitle && <span className="sm:hidden mr-2 text-indigo-600">{icon}</span>}
                        {title}
                    </h1>
                    {subtitle && (
                        <p className={`mt-1.5 text-sm text-gray-500 ${centerTitle ? 'text-center' : 'max-w-2xl'}`}>
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
            <div className={`${centerTitle ? 'mt-6' : 'mt-4 sm:mt-0'} flex items-center space-x-2 flex-wrap justify-center gap-y-2`}>
                {children}
            </div>
        </div>
    );
}
