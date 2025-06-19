'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VideoCameraIcon, ChartPieIcon, HomeIcon, Cog8ToothIcon, UserCircleIcon, BellIcon } from '@heroicons/react/24/outline';

const navigation = [
    { name: 'Dashboard', href: '/', icon: <HomeIcon className="w-5 h-5" /> },
    { name: 'Cameras', href: '/cameras', icon: <VideoCameraIcon className="w-5 h-5" /> },
    { name: 'Demographics', href: '/demographics', icon: <ChartPieIcon className="w-5 h-5" /> },
];

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    // State for dropdowns
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    // Handle scroll effect for navbar
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('[data-dropdown]')) {
                setShowNotifications(false);
                setShowSettings(false);
                setShowUserMenu(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const isActive = (path: string) => {
        if (path === '/') return pathname === '/';
        return pathname === path || pathname.startsWith(`${path}/`);
    };

    return (
        <nav className={`sticky top-0 z-10 transition-all duration-300 backdrop-blur-sm ${scrolled ? 'bg-white/90 shadow-md' : 'bg-white/95 shadow'
            }`}>            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <Link href="/" className="flex items-center gap-2 group">
                                <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-2 rounded-lg shadow-md group-hover:shadow-indigo-200 transition-all">
                                    <VideoCameraIcon className="h-5 w-5" />
                                </div>
                                <span className="text-xl font-bold text-gray-800 group-hover:text-indigo-700 tracking-tight transition-colors">Camera Management System</span>
                            </Link>
                        </div>
                        <div className="hidden sm:ml-10 sm:flex sm:space-x-1">
                            {navigation.map((item) => (<Link
                                key={item.name}
                                href={item.href}
                                className={`${isActive(item.href)
                                    ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600 shadow-sm'
                                    : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-50 border-b-2 border-transparent'
                                    } flex items-center px-4 py-2 rounded-t-md text-sm font-medium transition-all`}
                            >
                                <span className="mr-2">{item.icon}</span>
                                {item.name}
                            </Link>
                            ))}
                        </div>
                    </div>
                    {/* Right side menu */}
                    <div className="hidden sm:flex items-center gap-2">
                        {/* Notifications Dropdown */}
                        <div className="relative" data-dropdown>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowNotifications(!showNotifications);
                                    setShowSettings(false);
                                    setShowUserMenu(false);
                                }}
                                className="p-2 rounded-full text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-sm transition-all relative"
                            >
                                <BellIcon className="h-5 w-5" />
                                <span className="absolute top-0.5 right-0.5 bg-red-500 h-2 w-2 rounded-full"></span>
                            </button>

                            {showNotifications && (
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-50">
                                    <div className="px-4 py-3">
                                        <p className="text-sm font-medium text-gray-900">Notifications</p>
                                    </div>
                                    <div className="py-1 max-h-60 overflow-y-auto">
                                        <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                                            <p className="text-sm font-medium text-gray-900">New camera detected</p>
                                            <p className="text-xs text-gray-500">Camera ID: CAM-452 was added to the system</p>
                                            <p className="text-xs text-gray-400 mt-1">10 minutes ago</p>
                                        </div>
                                        <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                                            <p className="text-sm font-medium text-gray-900">Demographics report ready</p>
                                            <p className="text-xs text-gray-500">Weekly demographics report is ready to view</p>
                                            <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                                        </div>
                                    </div>
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-center text-indigo-600 hover:bg-indigo-50">
                                            View all notifications
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Settings Dropdown */}
                        <div className="relative" data-dropdown>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowSettings(!showSettings);
                                    setShowNotifications(false);
                                    setShowUserMenu(false);
                                }}
                                className="p-2 rounded-full text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-sm transition-all"
                            >
                                <Cog8ToothIcon className="h-5 w-5" />
                            </button>

                            {showSettings && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-50">
                                    <div className="px-4 py-3">
                                        <p className="text-sm font-medium text-gray-900">Settings</p>
                                    </div>
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            System Configuration
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            API Settings
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            Notification Preferences
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            Theme & Display
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Profile Dropdown */}
                        <div className="relative" data-dropdown>
                            <div
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowUserMenu(!showUserMenu);
                                    setShowNotifications(false);
                                    setShowSettings(false);
                                }}
                                className="ml-3 bg-gradient-to-b from-indigo-100 to-indigo-200 text-indigo-700 rounded-full p-1 shadow-sm hover:shadow transition-all cursor-pointer"
                            >
                                <UserCircleIcon className="h-6 w-6" />
                            </div>

                            {showUserMenu && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-50">
                                    <div className="px-4 py-3">
                                        <p className="text-sm font-medium text-gray-900">Admin User</p>
                                        <p className="text-sm text-gray-500 truncate">admin@example.com</p>
                                    </div>
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            Your Profile
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            Account Settings
                                        </a>
                                    </div>
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                                            Sign out
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center sm:hidden">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-indigo-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <span className="sr-only">Open main menu</span>
                            {/* Icon for menu toggle */}
                            <svg
                                className={`${isMobileMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                            <svg
                                className={`${isMobileMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu, show/hide based on menu state */}
            <div
                className={`${isMobileMenuOpen ? 'block' : 'hidden'} sm:hidden`}
                id="mobile-menu"
            >                <div className="pt-2 pb-3 space-y-0.5 border-t border-gray-200 bg-white/95 shadow-lg backdrop-blur-sm">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`${isActive(item.href)
                                ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                                : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-800'
                                } flex items-center pl-3 pr-4 py-3 border-l-4 text-base font-medium transition-all`}
                        >
                            <span className="mr-3 flex-shrink-0">{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}                    <div className="border-t border-gray-100 pt-2 pb-1 px-4 mt-2">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-500">Settings</p>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowSettings(!showSettings);
                                }}
                                className="p-2 rounded-full text-gray-500 hover:text-indigo-600 hover:bg-indigo-50"
                            >
                                <Cog8ToothIcon className="h-5 w-5" />
                            </button>
                            {showSettings && (
                                <div className="absolute right-4 mt-10 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-50">
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            System Configuration
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            API Settings
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            Notification Preferences
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                            Theme & Display
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
