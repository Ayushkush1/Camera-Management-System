'use client';

import React, { useState } from 'react';

interface TabItem {
    id: string;
    label: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
    icon?: React.ReactNode;
}

interface TabGroupProps {
    tabs: TabItem[];
    defaultActiveTab?: string;
    onChange?: (tabId: string) => void;
    className?: string;
    tabClassName?: string;
    contentClassName?: string;
    variant?: 'underline' | 'pills' | 'enclosed' | 'tabs';
    size?: 'sm' | 'md' | 'lg';
}

export default function TabGroup({
    tabs,
    defaultActiveTab,
    onChange,
    className = '',
    tabClassName = '',
    contentClassName = '',
    variant = 'underline',
    size = 'md',
}: TabGroupProps) {
    const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id || '');

    const handleTabChange = (tabId: string) => {
        setActiveTab(tabId);
        if (onChange) onChange(tabId);
    };

    const variantClasses = {
        underline: {
            container: 'border-b border-gray-200',
            tab: {
                active: 'border-b-2 border-indigo-600 text-indigo-600',
                inactive: 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
                disabled: 'border-b-2 border-transparent text-gray-300 cursor-not-allowed',
            },
            content: 'py-5'
        },
        pills: {
            container: 'flex gap-x-1',
            tab: {
                active: 'bg-indigo-100 text-indigo-700 rounded-md font-medium',
                inactive: 'text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md',
                disabled: 'text-gray-300 cursor-not-allowed',
            },
            content: 'py-5'
        },
        enclosed: {
            container: 'flex border-b border-gray-200',
            tab: {
                active: 'bg-white border-l border-t border-r border-gray-200 rounded-t-lg -mb-px text-indigo-700 font-medium',
                inactive: 'bg-gray-50 text-gray-500 hover:text-gray-700 hover:bg-gray-100 border border-transparent rounded-t-lg',
                disabled: 'bg-gray-50 text-gray-300 cursor-not-allowed border border-transparent',
            },
            content: 'p-5 border-l border-r border-b border-gray-200 rounded-b-lg bg-white'
        },
        tabs: {
            container: 'flex bg-gray-50 p-1 rounded-lg',
            tab: {
                active: 'bg-white text-gray-900 shadow-sm rounded-md font-medium',
                inactive: 'text-gray-500 hover:text-gray-900',
                disabled: 'text-gray-300 cursor-not-allowed',
            },
            content: 'py-5'
        }
    };

    const sizeClasses = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2.5 text-sm',
        lg: 'px-5 py-3 text-base',
    };

    return (
        <div className={className}>
            <div className={`${variantClasses[variant].container}`}>
                <nav className={`flex ${variant === 'underline' ? 'space-x-8' : 'space-x-2'}`} aria-label="Tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => !tab.disabled && handleTabChange(tab.id)}
                            className={`
                                ${sizeClasses[size]}
                                ${tab.id === activeTab
                                    ? variantClasses[variant].tab.active
                                    : tab.disabled
                                        ? variantClasses[variant].tab.disabled
                                        : variantClasses[variant].tab.inactive}
                                focus:outline-none transition-all
                                ${tabClassName}
                            `}
                            disabled={tab.disabled}
                            aria-current={tab.id === activeTab ? 'page' : undefined}
                        >
                            <div className="flex items-center">
                                {tab.icon && (
                                    <span className="mr-2">{tab.icon}</span>
                                )}
                                {tab.label}
                            </div>
                        </button>
                    ))}
                </nav>
            </div>
            <div className={`${variantClasses[variant].content} ${contentClassName}`}>
                {tabs.find(tab => tab.id === activeTab)?.content}
            </div>
        </div>
    );
}
