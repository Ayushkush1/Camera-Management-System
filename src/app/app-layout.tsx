'use client';

import Navbar from '@/components/ui/Navbar';
import { ArrowUpIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
            <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_100%,rgba(79,70,229,0.03)_0%,rgba(79,70,229,0)_100%)] pointer-events-none"></div>
            <Navbar />
            <main className="max-w-7xl mx-auto relative z-0">
                <div className="">
                    <div className="">
                        <div className="p-5 sm:p-8">
                            {children}
                        </div>
                    </div>
                </div>
            </main>

            {/* Scroll to top button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-all z-50 hover:scale-110 transform active:scale-95"
                    aria-label="Scroll to top"
                >
                    <ArrowUpIcon className="h-5 w-5" />
                </button>
            )}
        </div>
    );
}
