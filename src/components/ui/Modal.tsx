'use client';

import { Fragment, useRef, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    footer?: React.ReactNode;
    closeOnClickOutside?: boolean;
    showCloseButton?: boolean;
    preventScroll?: boolean;
}

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    footer,
    closeOnClickOutside = true,
    showCloseButton = true,
    preventScroll = true
}: ModalProps) {
    const backgroundRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            if (preventScroll) {
                document.body.classList.add('overflow-hidden');
            }
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.classList.remove('overflow-hidden');
        };
    }, [isOpen, onClose, preventScroll]);

    const handleBackgroundClick = (e: React.MouseEvent) => {
        if (closeOnClickOutside && e.target === backgroundRef.current) {
            onClose();
        }
    };

    const sizes = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        full: 'max-w-full mx-4'
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 backdrop-blur-sm"
            ref={backgroundRef}
            onClick={handleBackgroundClick}
        >
            <div className="flex min-h-full items-center justify-center p-4 text-center">
                <div className={`transform rounded-lg bg-white text-left shadow-xl transition-all ${sizes[size]} w-full`}>
                    {title && (
                        <div className="border-b border-gray-100 px-4 py-3 flex justify-between items-center">
                            <h3 className="text-lg font-medium text-gray-900">
                                {title}
                            </h3>
                            {showCloseButton && (
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-md bg-white text-gray-400 hover:text-gray-600 hover:bg-gray-50 p-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                    <span className="sr-only">Close</span>
                                    <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                                </button>
                            )}
                        </div>
                    )}

                    <div className="px-4 py-4 sm:p-6">
                        {children}
                    </div>

                    {footer && (
                        <div className="bg-gray-50 px-4 py-3 sm:px-6 border-t flex justify-end gap-2">
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
