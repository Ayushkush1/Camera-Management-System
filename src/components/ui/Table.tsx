'use client';

import React from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';

export interface Column<T> {
    key: string;
    header: React.ReactNode;
    cell: (item: T, index: number) => React.ReactNode;
    sortable?: boolean;
    className?: string;
    headerClassName?: string;
    width?: string;
}

interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    className?: string;
    striped?: boolean;
    hover?: boolean;
    compact?: boolean;
    bordered?: boolean;
    sortColumn?: string;
    sortDirection?: 'asc' | 'desc';
    onSort?: (column: string, direction: 'asc' | 'desc') => void;
    emptyMessage?: React.ReactNode;
    isLoading?: boolean;
    loadingRows?: number;
    rowClassName?: (item: T, index: number) => string;
    onRowClick?: (item: T, index: number) => void;
}

export default function Table<T>({
    data,
    columns,
    className = '',
    striped = false,
    hover = false,
    compact = false,
    bordered = false,
    sortColumn,
    sortDirection = 'asc',
    onSort,
    emptyMessage = 'No data available',
    isLoading = false,
    loadingRows = 5,
    rowClassName,
    onRowClick,
}: TableProps<T>) {
    const handleSortClick = (column: string) => {
        if (!onSort) return;

        const newDirection = sortColumn === column && sortDirection === 'asc' ? 'desc' : 'asc';
        onSort(column, newDirection);
    };

    const tableSizeClass = compact ? 'text-xs' : 'text-sm';
    const tableCellPadding = compact ? 'px-3 py-2' : 'px-6 py-4';

    return (
        <div className={`overflow-x-auto ${className}`}>
            <table className={`min-w-full divide-y divide-gray-200 ${bordered ? 'border border-gray-200' : ''}`}>
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                scope="col"
                                className={`${tableCellPadding} text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.sortable ? 'cursor-pointer select-none' : ''} ${column.headerClassName || ''}`}
                                style={{ width: column.width }}
                                onClick={() => column.sortable && handleSortClick(column.key)}
                            >
                                <div className="flex items-center space-x-1">
                                    <span>{column.header}</span>
                                    {column.sortable && sortColumn === column.key && (
                                        <span className="ml-1">
                                            {sortDirection === 'asc' ? (
                                                <ChevronUpIcon className="h-4 w-4 text-gray-500" />
                                            ) : (
                                                <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                                            )}
                                        </span>
                                    )}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className={`bg-white divide-y divide-gray-200 ${tableSizeClass}`}>
                    {isLoading ? (
                        // Loading skeleton
                        Array.from({ length: loadingRows }).map((_, index) => (
                            <tr key={`loading-${index}`} className="animate-pulse">
                                {columns.map((column) => (
                                    <td
                                        key={`loading-${index}-${column.key}`}
                                        className={`${tableCellPadding} whitespace-nowrap ${column.className || ''}`}
                                    >
                                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : data.length === 0 ? (
                        // Empty state
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="py-8 text-center text-gray-500"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        // Data rows
                        data.map((item, index) => (
                            <tr
                                key={`row-${index}`}
                                className={`${striped && index % 2 === 1 ? 'bg-gray-50' : ''} ${hover ? 'hover:bg-gray-100' : ''} ${onRowClick ? 'cursor-pointer' : ''} ${rowClassName ? rowClassName(item, index) : ''}`}
                                onClick={() => onRowClick && onRowClick(item, index)}
                            >
                                {columns.map((column) => (
                                    <td
                                        key={`row-${index}-${column.key}`}
                                        className={`${tableCellPadding} whitespace-nowrap ${column.className || ''}`}
                                    >
                                        {column.cell(item, index)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
