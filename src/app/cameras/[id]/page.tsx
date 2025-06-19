'use client';

import { useQuery } from '@tanstack/react-query';
import { getCamera } from '@/lib/api';
import { useParams } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader';
import Link from 'next/link';
import CameraDetails from '@/components/cameras/CameraDetails';
import Skeleton from '@/components/ui/Skeleton';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import CameraUpdateForm from '@/components/cameras/CameraUpdateForm';
import DemographicsConfigForm from '@/components/demographics/DemographicsConfigForm';

export default function CameraDetailPage() {
    const { id } = useParams<{ id: string }>();

    const {
        data: camera,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ['camera', id],
        queryFn: () => getCamera(id as string),
    });

    if (isError) {
        return (
            <div className="text-center py-10">
                <p className="text-red-500">Error loading camera: {(error as Error)?.message || 'Unknown error'}</p>
                <Link href="/cameras" className="text-indigo-600 hover:text-indigo-900 mt-4 inline-block">
                    Back to Cameras
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center mb-4">
                <Link href="/cameras" className="text-gray-400 hover:text-gray-500 flex items-center">
                    <ArrowLeftIcon className="h-5 w-5 mr-1" />
                    Back to Cameras
                </Link>
            </div>

            {isLoading ? (
                <>
                    <div className="flex justify-between items-start">
                        <div>
                            <Skeleton className="h-8 w-64 mb-2" />
                            <Skeleton className="h-4 w-40" />
                        </div>
                    </div>
                    <div className="bg-white shadow rounded-lg p-6">
                        <Skeleton className="h-6 w-1/3 mb-4" />
                        <Skeleton className="h-4 w-full mb-3" />
                        <Skeleton className="h-4 w-2/3 mb-3" />
                        <Skeleton className="h-4 w-1/2 mb-6" />
                        <Skeleton className="h-6 w-1/4 mb-4" />
                        <div className="grid grid-cols-2 gap-4">
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-4 w-full mb-2" />
                        </div>
                    </div>
                </>
            ) : camera ? (
                <>
                    <PageHeader
                        title={camera.name}
                        subtitle={`Camera ID: ${camera.id}`}
                    />

                    <div className="bg-white shadow rounded-lg mb-6">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                            <h3 className="text-lg font-medium leading-6 text-gray-900">Camera Details</h3>
                            <p className="mt-1 text-sm text-gray-500">View and update camera information</p>
                        </div>
                        <div className="px-4 py-5 sm:p-6">
                            <CameraDetails camera={camera} />
                        </div>
                    </div>
                    <div className="bg-white shadow rounded-lg mb-6">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                            <h3 className="text-lg font-medium leading-6 text-gray-900">Update Camera</h3>
                            <p className="mt-1 text-sm text-gray-500">Edit the camera details</p>
                        </div>
                        <div className="px-4 py-5 sm:p-6">
                            <CameraUpdateForm camera={camera} />
                        </div>
                    </div>

                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                            <h3 className="text-lg font-medium leading-6 text-gray-900">
                                {camera.demographics_config ? 'Update Demographics Configuration' : 'Create Demographics Configuration'}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {camera.demographics_config ? 'Edit existing configuration' : 'Set up demographics tracking for this camera'}
                            </p>
                        </div>
                        <div className="px-4 py-5 sm:p-6">
                            <DemographicsConfigForm camera={camera} />
                        </div>
                    </div>
                </>
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-500">Camera not found.</p>
                </div>
            )}
        </div>
    );
}
