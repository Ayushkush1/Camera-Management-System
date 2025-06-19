'use client';

import { Camera } from '@/types';
import { format } from 'date-fns';
import {
    VideoCameraIcon,
    CalendarIcon,
    ClockIcon,
    LinkIcon,
    PhotoIcon,
    TagIcon
} from '@heroicons/react/24/outline';

interface CameraDetailsProps {
    camera: Camera;
}

export default function CameraDetails({ camera }: CameraDetailsProps) {
    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100 py-3 px-4 flex items-center">
                <VideoCameraIcon className="h-5 w-5 text-indigo-600 mr-2" />
                <h3 className="text-lg font-medium text-gray-900">Camera Details</h3>
            </div>
            <div className="p-4 sm:p-6">
                <dl className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 bg-white">                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/40 p-4 rounded-lg">
                    <dt className="flex items-center text-sm font-medium text-indigo-600 mb-2">
                        <VideoCameraIcon className="h-4 w-4 mr-1.5" />
                        Name
                    </dt>
                    <dd className="mt-1 text-base text-gray-900 font-medium">{camera.name}</dd>
                </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100/40 p-4 rounded-lg">
                        <dt className="flex items-center text-sm font-medium text-blue-600 mb-2">
                            <LinkIcon className="h-4 w-4 mr-1.5" />
                            RTSP URL
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 font-mono bg-white/80 p-2 rounded break-all border border-blue-100">{camera.rtsp_url}</dd>
                    </div>                {camera.stream_frame_width && camera.stream_frame_height && (
                        <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                            <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                                <PhotoIcon className="h-4 w-4 mr-1.5" />
                                Resolution
                            </dt>
                            <dd className="mt-1 text-sm font-mono text-gray-900 bg-gray-50 inline-block px-2 py-1 rounded">{camera.stream_frame_width}x{camera.stream_frame_height}</dd>
                        </div>
                    )}
                    {camera.stream_fps && (
                        <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                            <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                                <ClockIcon className="h-4 w-4 mr-1.5" />
                                FPS
                            </dt>
                            <dd className="mt-1 text-sm font-mono text-gray-900 bg-gray-50 inline-block px-2 py-1 rounded">{camera.stream_fps}</dd>
                        </div>
                    )}
                    {camera.stream_quality && (
                        <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                            <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                                <VideoCameraIcon className="h-4 w-4 mr-1.5" />
                                Stream Quality
                            </dt>
                            <dd className="mt-1 text-sm font-mono text-gray-900 bg-gray-50 inline-block px-2 py-1 rounded">{camera.stream_quality}</dd>
                        </div>
                    )}                {camera.stream_max_length != null && (
                        <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                            <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                                <VideoCameraIcon className="h-4 w-4 mr-1.5" />
                                Stream Max Length
                            </dt>
                            <dd className="mt-1 text-sm font-mono text-gray-900 bg-gray-50 inline-block px-2 py-1 rounded">{camera.stream_max_length}</dd>
                        </div>
                    )}
                    {camera.stream_skip_frames != null && (
                        <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                            <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                                <VideoCameraIcon className="h-4 w-4 mr-1.5" />
                                Stream Skip Frames
                            </dt>
                            <dd className="mt-1 text-sm font-mono text-gray-900 bg-gray-50 inline-block px-2 py-1 rounded">{camera.stream_skip_frames}</dd>
                        </div>
                    )}
                    <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                        <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                            <CalendarIcon className="h-4 w-4 mr-1.5" />
                            Created
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">{format(new Date(camera.created_at), 'PPpp')}</dd>
                    </div>
                    <div className="p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                        <dt className="flex items-center text-sm font-medium text-gray-500 mb-1">
                            <ClockIcon className="h-4 w-4 mr-1.5" />
                            Last Updated
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">{format(new Date(camera.updated_at), 'PPpp')}</dd>
                    </div>                <div className="sm:col-span-2 p-4 rounded-lg border border-gray-100 bg-gradient-to-br from-gray-50 to-gray-100/40">
                        <dt className="flex items-center text-sm font-medium text-gray-700 mb-3">
                            <TagIcon className="h-4 w-4 mr-1.5" />
                            Tags
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                            {camera.tags && camera.tags.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {camera.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="bg-white border border-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full shadow-sm hover:shadow-md hover:bg-indigo-50 transition-all cursor-pointer"
                                        >
                                            {typeof tag === 'string' ? tag : tag.name}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-gray-500 italic">No tags</span>
                            )}
                        </dd>
                    </div>                <div className="sm:col-span-2 p-4 rounded-lg border border-gray-100 hover:border-indigo-100 transition-colors bg-white shadow-sm hover:shadow-md">
                        <dt className="flex items-center text-sm font-medium text-gray-700 mb-2">
                            <VideoCameraIcon className="h-5 w-5 mr-1.5" />
                            Demographics Configuration
                        </dt>
                        <dd className="mt-2 text-sm text-gray-900">
                            {camera.demographics_config ? (
                                <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 shadow-sm border border-green-200">
                                    <span className="h-2 w-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                                    Configured
                                </div>
                            ) : (
                                <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 shadow-sm border border-yellow-200">
                                    <span className="h-2 w-2 bg-yellow-500 rounded-full mr-1.5"></span>
                                    Not Configured
                                </div>
                            )}
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    );
}
