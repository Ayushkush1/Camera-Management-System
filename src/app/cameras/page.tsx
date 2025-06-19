'use client';

import { useState, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { getCameras } from '@/lib/api';
import CameraCard from '@/components/cameras/CameraCard';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { Camera } from '@/types';
import { MagnifyingGlassIcon, VideoCameraIcon, AdjustmentsHorizontalIcon, PlusIcon } from '@heroicons/react/24/outline';
import Skeleton from '@/components/ui/Skeleton';
import AppLayout from '../app-layout';
import Input from '@/components/ui/Input';

export default function CamerasPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Use useEffect for debouncing search term
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
    } = useInfiniteQuery({
        queryKey: ['cameras', debouncedSearchTerm, itemsPerPage],
        queryFn: ({ pageParam }) => {
            return getCameras({
                page: pageParam as number,
                size: itemsPerPage,
                camera_name: debouncedSearchTerm || undefined,
            });
        },
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.pages) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // No need to manually set debounced term here, handled by useEffect
    };

    const handlePerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemsPerPage(Number(e.target.value));
    };

    const handleClearSearch = () => {
        setSearchTerm('');
        setDebouncedSearchTerm('');
    };

    // Flatten our camera data from all pages
    const cameras = data?.pages.flatMap((page) => page.items) || [];

    const totalCameras = data?.pages[0]?.total || 0;

    if (isError) {
        return (
            <div className="text-center py-10">
                <p className="text-red-500">Error loading cameras. Please try again later.</p>
            </div>
        );
    } return (
        <AppLayout>
            <PageHeader
                title="Camera Management"
                subtitle={`Manage and monitor your cameras - ${isLoading ? 'Loading...' : `${totalCameras} total cameras found`}`}
                icon={<VideoCameraIcon className="h-6 w-6" />}
            >
                <Button
                    variant="primary"
                    size="md"
                    icon={<PlusIcon className="h-5 w-5" />}
                    iconPosition="left"
                >
                    Add Camera
                </Button>
            </PageHeader>

            <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    {/* Search bar */}
                    <div className="w-full md:max-w-md">
                        <form onSubmit={handleSearch} className="flex gap-2">
                            <div className="relative flex-grow">
                                <Input
                                    label=""
                                    type="search"
                                    placeholder="Search cameras by name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    leftIcon={<MagnifyingGlassIcon className="h-5 w-5" />}
                                    className="m-0"
                                />
                                {searchTerm && (
                                    <button
                                        type="button"
                                        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                                        onClick={handleClearSearch}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Filter options */}
                    <div className="flex items-center gap-3 self-end">
                        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gray-300 text-sm">
                            <AdjustmentsHorizontalIcon className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-700 whitespace-nowrap">Show per page:</span>
                            <select
                                className="border-none bg-transparent text-gray-700 focus:ring-0 p-0 pl-1"
                                value={itemsPerPage}
                                onChange={handlePerPageChange}
                            >
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </select>
                        </div>

                        {/* View mode toggle buttons */}
                        <div className="bg-gray-100 rounded-lg p-1 flex">
                            <button
                                className={`p-1 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                                onClick={() => setViewMode('grid')}
                                title="Grid view"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            </button>
                            <button
                                className={`p-1 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                                onClick={() => setViewMode('list')}
                                title="List view"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {debouncedSearchTerm && (
                    <div className="mb-4 flex items-center">
                        <span className="text-sm text-gray-500">
                            Search results for: <span className="font-medium text-gray-900">&quot;{debouncedSearchTerm}&quot;</span>
                        </span>
                        <button
                            onClick={handleClearSearch}
                            className="ml-2 text-sm text-indigo-600 hover:text-indigo-800"
                        >
                            Clear search
                        </button>
                    </div>
                )}

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="border border-gray-200 rounded-xl p-4">
                                <div className="flex items-center">
                                    <Skeleton className="h-12 w-12 rounded-lg mr-4" />
                                    <div>
                                        <Skeleton className="h-5 w-36 mb-2" />
                                        <Skeleton className="h-3 w-24" />
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Skeleton className="h-4 w-full mb-2" />
                                    <Skeleton className="h-4 w-3/4 mb-2" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : cameras.length > 0 ? (
                    <div className={`${viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
                        : 'space-y-3'}`}>
                        {cameras.map((camera: Camera) => (
                            <CameraCard key={camera.id} camera={camera} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-12 text-center">
                        <div className="mx-auto h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                            <VideoCameraIcon className="h-10 w-10 text-indigo-500" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-1">No cameras found</h3>
                        <p className="text-gray-500 mb-6">{debouncedSearchTerm ? 'Try a different search term' : 'Add a camera to get started'}</p>
                        <Button variant="outline" icon={<PlusIcon className="h-5 w-5" />}>Add your first camera</Button>
                    </div>
                )}

                {hasNextPage && (
                    <div className="flex justify-center mt-8">
                        <Button
                            onClick={() => fetchNextPage()}
                            disabled={!hasNextPage || isFetchingNextPage}
                            variant={isFetchingNextPage ? 'secondary' : 'primary'}
                            className="px-6"
                        >
                            {isFetchingNextPage
                                ? 'Loading more...'
                                : hasNextPage
                                    ? 'Load More Cameras'
                                    : 'No more cameras'}
                        </Button>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
