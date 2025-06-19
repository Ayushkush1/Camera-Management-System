'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getDemographicsResults, getCameras } from '@/lib/api';
import PageHeader from '@/components/ui/PageHeader';
import Skeleton from '@/components/ui/Skeleton';
import { DemographicsQueryParams } from '@/types';
import DemographicsFilters from '@/components/demographics/DemographicsFilters';
import DemographicsCharts from '@/components/demographics/DemographicsCharts';
import AppLayout from '../app-layout';

export default function DemographicsPage() {
    // Create a date range for the last 30 days by default
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    const [filters, setFilters] = useState<DemographicsQueryParams>({
        camera_id: '',
        gender: undefined,
        age: undefined,
        emotion: undefined,
        ethnicity: undefined,
        start_date: startDate.toISOString(),
        end_date: endDate.toISOString(),
    });

    const {
        data: cameras,
        isLoading: camerasLoading,
        isError: camerasError,
    } = useQuery({
        queryKey: ['cameras', { size: 100 }],
        queryFn: () => getCameras({ size: 100 }),
    }); const {
        data: results,
        isLoading: resultsLoading,
        isError: resultsError,
        error,
        refetch,
    } = useQuery({
        queryKey: ['demographics', filters],
        queryFn: () => {
            if (!filters.camera_id) {
                return Promise.resolve([]);
            }
            console.log('Requesting demographic data with filters:', filters);
            return getDemographicsResults(filters);
        },
        enabled: !!filters.camera_id, // Only fetch when a camera is selected
        // Don't refetch automatically when filters change - we'll do it manually with the Apply button
        refetchOnMount: true,
        refetchOnWindowFocus: false,
    });

    const handleFilterChange = (newFilters: Partial<DemographicsQueryParams>) => {
        setFilters((prev) => ({ ...prev, ...newFilters }));
    }; const handleApplyFilters = async () => {
        console.log('Applying filters and refetching data...');
        try {
            const result = await refetch();
            console.log('Refetch result:', result);
        } catch (err) {
            console.error('Error during refetch:', err);
        }
    }; const isLoading = camerasLoading || resultsLoading;
    const isError = camerasError || resultsError;

    // Log results for debugging
    console.log('Demographics query results:', { results, isError, error });

    return (
        <AppLayout>
            <PageHeader
                title="Demographics Analytics"
                subtitle="View and analyze demographic data from cameras"
            />

            <div className="space-y-6">
                {isLoading && camerasLoading ? (
                    <div className="bg-white shadow rounded-lg p-6">
                        <div className="animate-pulse">
                            <Skeleton className="h-10 w-full mb-6" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <Skeleton className="h-8 w-full" />
                                <Skeleton className="h-8 w-full" />
                                <Skeleton className="h-8 w-full" />
                                <Skeleton className="h-8 w-full" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium mb-4">Filters</h2>
                        <DemographicsFilters
                            cameras={cameras?.items || []}
                            filters={filters}
                            onChange={handleFilterChange}
                            onApply={handleApplyFilters}
                        />
                    </div>
                )}

                {isError ? (
                    <div className="bg-white shadow rounded-lg p-6 text-center">
                        <p className="text-red-500">Error loading data. Please try again later.</p>
                    </div>
                ) : !filters.camera_id ? (
                    <div className="bg-white shadow rounded-lg p-6 text-center">
                        <p className="text-gray-500">Please select a camera to view demographics data.</p>
                    </div>
                ) : isLoading && resultsLoading ? (
                    <div className="bg-white shadow rounded-lg p-6">
                        <div className="animate-pulse">
                            <Skeleton className="h-8 w-1/4 mb-4" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <Skeleton className="h-60 w-full" />
                                <Skeleton className="h-60 w-full" />
                                <Skeleton className="h-60 w-full" />
                                <Skeleton className="h-60 w-full" />
                            </div>
                        </div>
                    </div>) : results && Array.isArray(results) && results.length > 0 ? (
                        <div className="bg-white shadow rounded-lg p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-medium">Results</h2>
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Found {results.length} demographic data points
                                    </p>
                                    {results[0]?.id?.startsWith('mock-') && (
                                        <p className="text-xs text-amber-500 mt-1">
                                            Using demonstration data - no real data available from API
                                        </p>
                                    )}
                                </div>
                            </div>
                            <DemographicsCharts results={results} />
                        </div>
                    ) : (
                    <div className="bg-white shadow rounded-lg p-6 text-center">
                        <p className="text-gray-500">
                            No demographic data found for the selected camera and filters.
                            <br />
                            <span className="text-sm mt-2 inline-block">
                                {filters.camera_id ? 'Try removing some filters or selecting a different time range.' : 'Please select a camera to view demographic data.'}
                            </span>
                        </p>
                        {error && (
                            <p className="text-red-500 text-sm mt-2">
                                Error details: {(error as Error).message || 'Unknown error'}
                            </p>
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
