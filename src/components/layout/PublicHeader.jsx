import React, {useEffect, useState} from 'react';
import Button from '../ui/Button.jsx';
import { icons } from '../lib/icons.jsx';

// If you haven't set up image aliases, standard relative imports work in Astro too
import AutoInSyncLogo from '../../assets/AutoInSync_Logo.jpg';

const PublicHeader = ({ currentPath = '/' }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSolutionsOpen, setIsSolutionsOpen] = useState(false); // Mobile sub-menu state
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const industries = [
        { label: 'Electrical', to: '/solutions/electrical/' },
        { label: 'HVAC', to: '/solutions/hvac/' },
        { label: 'Plumbing', to: '/solutions/plumbing/' },
        { label: 'General Contracting', to: '/solutions/general-contracting/' },
        { label: 'Heavy Equipment', to: '/solutions/heavy-equipment/' },
        { label: 'Welding', to: '/solutions/welding/' },
        { label: 'Healthcare', to: '/solutions/healthcare/' },
        { label: 'Pharmacy', to: '/solutions/pharmacy/' },
        { label: 'IT Professionals', to: '/solutions/it-professionals/' },
        { label: 'Low Voltage', to: '/solutions/low-voltage/' },
        { label: 'Fire Safety', to: '/solutions/fire-safety/' },
        { label: 'Construction Mgmt', to: '/solutions/construction-management/' },
        { label: 'Landscaping', to: '/solutions/landscaping/'}
    ];


    // Hardcoded links for the Marketing Site
    const navLinks = [
        { label: 'Features', to: '/features/' },
        { label: 'Pricing', to: '/pricing/' },
        { label: 'Blog', to: '/blog/' }, // Added Blog Link
        { label: 'About', to: '/about/' },
        { label: 'FAQ', to: '/faqs/' },
        { label: 'Contact', to: '/contact/' }
    ];

    // External Links to your App
    const APP_URL = import.meta.env.PUBLIC_APP_URL || "https://app.autoinsync.com";
    const LOGIN_URL = `${APP_URL}/login`;
    const REGISTER_URL = `${APP_URL}/signup`;

    // Helper to check active state
    const isActive = (path) => currentPath === path || (path !== '/' && currentPath.startsWith(path));
    const isSolutionsActive = currentPath.startsWith('/solutions');

    return (
        <header
            className={`fixed top-0 z-50 w-full transition-all duration-300 border-b ${
                isScrolled
                    ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-gray-200 dark:border-gray-700 py-3 shadow-sm'
                    : 'bg-transparent border-transparent py-5'
            }`}
        >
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
                <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
                    {/* Solutions Dropdown */}
                    <div className="relative group">
                        <button
                            className={`flex items-center gap-1 text-sm font-semibold transition-colors duration-200 py-2 ${
                                isSolutionsActive
                                    ? 'text-[#2196F3] dark:text-blue-400'
                                    : 'text-gray-600 dark:text-gray-300 hover:text-[#2196F3]'
                            }`}
                        >
                            Solutions
                            <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M19 9l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                            </svg>
                        </button>

                        <div className="absolute top-full left-0 w-64 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 p-2">
                            {industries.map((ind) => (
                                <a
                                    key={ind.to}
                                    href={ind.to}
                                    className="block px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-[#2196F3] rounded-xl transition-colors"
                                >
                                    {ind.label}
                                </a>
                            ))}
                        </div>
                    </div>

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
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-xl overflow-y-auto max-h-[calc(100vh-70px)]">
                    <nav className="flex flex-col space-y-1 px-4 py-4">

                        {/* Mobile Solutions Section */}
                        <div>
                            <button
                                onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                                className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-gray-600 dark:text-gray-300"
                            >
                                Solutions
                                <svg className={`w-5 h-5 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 9l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </button>
                            {isSolutionsOpen && (
                                <div className="pl-6 space-y-1 mt-1 border-l-2 border-gray-100 dark:border-gray-700 ml-3">
                                    {industries.map((ind) => (
                                        <a
                                            key={ind.to}
                                            href={ind.to}
                                            className="block px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-[#2196F3]"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {ind.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        {navLinks.map(({ label, to }) => (
                            <a
                                key={to}
                                href={to}
                                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                                    isActive(to)
                                        ? 'bg-[#2196F3]/10 text-[#2196F3]'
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