'use client';

import { Camera } from '@/types';
import Link from 'next/link';
import { CalendarIcon, LinkIcon, TagIcon, VideoCameraIcon, ChevronRightIcon, ClockIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { useState } from 'react';

interface CameraCardProps {
    camera: Camera;
}

export default function CameraCard({ camera }: CameraCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    // Truncate the RTSP URL if it's too long
    const truncateUrl = (url: string, maxLength = 40) => {
        return url.length > maxLength ? `${url.substring(0, maxLength)}...` : url;
    };

    // Generate a random color for the camera indicator based on camera ID
    const generateColorFromId = (id: string) => {
        const hash = id.split('').reduce((acc, char) => {
            return char.charCodeAt(0) + ((acc << 5) - acc);
        }, 0);
        return `hsl(${Math.abs(hash) % 360}, 70%, 60%)`;
    };

    const cameraColor = generateColorFromId(camera.id);
    return (
        <div
            className="border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 bg-white overflow-hidden flex flex-col group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative">
                {/* Visual card header with camera symbol */}
                <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-blue-500 transition-all group-hover:h-2"></div>
                <div className="flex items-center p-4 border-b border-gray-100">
                    <div
                        className="flex-shrink-0 h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center mr-4 transition-all duration-300 group-hover:shadow"
                        style={{ boxShadow: `0 0 0 2px ${cameraColor}30` }}
                    >
                        <div className="relative">
                            <VideoCameraIcon className="h-6 w-6 text-indigo-600" />
                            <span
                                className="absolute -top-1 -right-1 h-3 w-3 rounded-full animate-pulse transition-transform group-hover:scale-110"
                                style={{ backgroundColor: cameraColor }}
                            ></span>
                        </div>
                    </div>                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-indigo-700 transition-colors">
                            <Link href={`/cameras/${camera.id}`} className="hover:text-indigo-600">
                                {camera.name}
                            </Link>
                        </h3>
                        <p className="text-xs text-gray-500 flex items-center">
                            <span className="mr-1.5 w-2 h-2 rounded-full bg-gray-300"></span>
                            ID: {camera.id.substring(0, 8)}...
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-4 flex-grow">
                <div className="flex items-start text-sm text-gray-600 mb-3 group-hover:bg-indigo-50/40 rounded-lg p-2 transition-all -mx-2">
                    <LinkIcon className="h-5 w-5 mr-2 text-gray-400 mt-0.5 group-hover:text-indigo-500" />
                    <div>
                        <p className="font-medium text-xs text-gray-500 mb-0.5 group-hover:text-indigo-600">RTSP URL</p>
                        <p className="break-all text-xs">{truncateUrl(camera.rtsp_url)}</p>
                    </div>
                </div>                <div className="flex items-start text-sm text-gray-600 mb-3 group-hover:bg-indigo-50/40 rounded-lg p-2 transition-all -mx-2">
                    <ClockIcon className="h-5 w-5 mr-2 text-gray-400 mt-0.5 group-hover:text-indigo-500" />
                    <div>
                        <p className="font-medium text-xs text-gray-500 mb-0.5 group-hover:text-indigo-600">Last Updated</p>
                        <p>{format(new Date(camera.updated_at), 'MMM d, yyyy')}</p>
                    </div>
                </div>

                {camera.tags && camera.tags.length > 0 && (
                    <div className="flex items-start text-sm text-gray-600 group-hover:bg-indigo-50/40 rounded-lg p-2 transition-all -mx-2">
                        <TagIcon className="h-5 w-5 mr-2 text-gray-400 mt-0.5 group-hover:text-indigo-500" />
                        <div>
                            <p className="font-medium text-xs text-gray-500 mb-1 group-hover:text-indigo-600">Tags</p>
                            <div className="flex flex-wrap gap-1.5">
                                {camera.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="bg-gray-100 text-gray-700 text-xs px-2.5 py-0.5 rounded-full group-hover:bg-indigo-100 group-hover:text-indigo-700 transition-colors"
                                    >
                                        {typeof tag === 'string' ? tag : tag.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>            <div className={`p-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center transition-all duration-300 ${isHovered ? 'bg-indigo-50' : ''}`}>
                <div className="flex items-center">
                    {camera.demographics_config ? (
                        <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-medium flex items-center shadow-sm shadow-green-100/50 group-hover:shadow-green-200/70 transition-all">
                            <span className="h-2.5 w-2.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                            Configured
                        </span>
                    ) : (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full font-medium flex items-center shadow-sm shadow-yellow-100/50 group-hover:shadow-yellow-200/70 transition-all">
                            <span className="h-2.5 w-2.5 bg-yellow-500 rounded-full mr-1.5"></span>
                            Not Configured
                        </span>
                    )}
                </div>
                <Link
                    href={`/cameras/${camera.id}`}
                    className={`text-sm font-medium flex items-center ${isHovered ? 'text-indigo-700' : 'text-indigo-600'} hover:text-indigo-800 transition-all bg-white rounded-full px-3 py-1 shadow-sm group-hover:shadow`}
                >
                    View Details
                    <ChevronRightIcon className={`h-4 w-4 ml-1 transition-transform duration-300 ${isHovered ? 'transform translate-x-1' : ''}`} />
                </Link>
            </div>
        </div>
    );
}
