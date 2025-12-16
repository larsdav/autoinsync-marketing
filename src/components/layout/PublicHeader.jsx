import React, { useState } from 'react';
import Button from '../ui/Button.jsx';
import { icons } from '../lib/icons.jsx';

// If you haven't set up image aliases, standard relative imports work in Astro too
import AutoInSyncLogo from '../../assets/AutoInSync_Logo.jpg';

const PublicHeader = ({ currentPath = '/' }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Hardcoded links for the Marketing Site
    const navLinks = [
        { label: 'Features', to: '/features' },
        { label: 'Use Cases', to: '/use-cases' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Blog', to: '/blog' }, // Added Blog Link
        { label: 'About', to: '/about' },
        { label: 'FAQ', to: '/help' },
        { label: 'Contact', to: '/contact' }
    ];

    // External Links to your App
    const APP_URL = import.meta.env.PUBLIC_APP_URL || "https://app.autoinsync.com";
    const LOGIN_URL = `${APP_URL}/login`;
    const REGISTER_URL = `${APP_URL}/signup`;

    // Helper to check active state
    const isActive = (path) => currentPath === path || (path !== '/' && currentPath.startsWith(path));

    return (
        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">

                {/* Logo */}
                <a href="/" className="flex items-center space-x-2 sm:space-x-3" aria-label="AutoInSync Home">
                    <img
                        src={AutoInSyncLogo.src || AutoInSyncLogo} // Astro handles images differently, .src is often needed
                        alt="AutoInSync Logo"
                        className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg shadow-md"
                    />
                    <span className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        AutoInSync
                    </span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6 lg:space-x-8">
                    {navLinks.map(({ label, to }) => (
                        <a
                            key={to}
                            href={to}
                            className={`text-sm font-semibold transition-colors duration-200 ${
                                isActive(to)
                                    ? 'text-[#2196F3] dark:text-blue-400'
                                    : 'text-gray-600 dark:text-gray-300 hover:text-[#2196F3] dark:hover:text-blue-400'
                            }`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                {/* Right Side Buttons */}
                <div className="flex items-center gap-2 sm:gap-4">
                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-2">
                        <a href={LOGIN_URL}>
                            <Button variant="ghost" size="sm">
                                Log in
                            </Button>
                        </a>
                        <a href={REGISTER_URL}>
                            <Button variant="primary" size="sm">
                                Get Started
                            </Button>
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                            className="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            {isMobileMenuOpen ? (
                                <span className="w-6 h-6 block">{icons.close}</span>
                            ) : (
                                <span className="w-6 h-6 block">{icons.menu}</span>
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-xl animate-in slide-in-from-top-2 duration-200">
                    <nav className="flex flex-col space-y-1 px-4 py-4">
                        {navLinks.map(({ label, to }) => (
                            <a
                                key={to}
                                href={to}
                                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                                    isActive(to)
                                        ? 'bg-[#2196F3]/10 dark:bg-[#2196F3]/20 text-[#2196F3] dark:text-white'
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {label}
                            </a>
                        ))}

                        <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                            <a href={LOGIN_URL} className="block w-full">
                                <Button variant="outline" className="w-full justify-center">
                                    Log in
                                </Button>
                            </a>
                            <a href={REGISTER_URL} className="block w-full">
                                <Button variant="primary" className="w-full justify-center">
                                    Start Free Trial
                                </Button>
                            </a>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default PublicHeader;