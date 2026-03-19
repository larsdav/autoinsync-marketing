import { useState, useEffect, useRef } from 'preact/hooks';
import Button from '../ui/Button.jsx';
import { icons } from '../lib/icons.jsx';

const PublicHeader = ({ currentPath = '/', logo }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDesktopSolutionsOpen, setIsDesktopSolutionsOpen] = useState(false);
    const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const dropdownRef = useRef(null);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setIsScrolled(window.scrollY > 20);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDesktopSolutionsOpen(false);
            }
        };
        if (isDesktopSolutionsOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isDesktopSolutionsOpen]);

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
        { label: 'Landscaping', to: '/solutions/landscaping/' },
    ];

    const navLinks = [
        { label: 'Features', to: '/features/' },
        { label: 'Pricing', to: '/pricing/' },
        { label: 'Blog', to: '/blog/' },
        { label: 'About', to: '/about/' },
        { label: 'FAQ', to: '/faqs/' },
        { label: 'Contact', to: '/contact/' },
    ];

    const APP_URL = import.meta.env.PUBLIC_APP_URL || 'https://app.autoinsync.com';
    const LOGIN_URL = `${APP_URL}/login`;
    const REGISTER_URL = `${APP_URL}/signup`;

    const isActive = (path) =>
        currentPath === path || (path !== '/' && currentPath.startsWith(path));
    const isSolutionsActive = currentPath.startsWith('/solutions');

    return (
        <header
            className={`fixed top-0 z-50 w-full border-b transition-all duration-500 ${
                isScrolled
                    ? 'bg-white/98 dark:bg-slate-950/98 border-slate-200 py-3 shadow-md backdrop-blur-md dark:border-slate-800'
                    : 'border-white/10 bg-white/95 py-5 backdrop-blur-md dark:bg-slate-950/95'
            }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center space-x-2 sm:space-x-3"
                    aria-label="AutoInSync Home"
                >
                    <img
                        src={logo.src}
                        alt="AutoInSync Logo"
                        className="h-8 w-8 rounded-lg sm:h-10 sm:w-10"
                    />
                    <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-2xl">
                        AutoIn<span className="text-[#1A73BC]">Sync</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden items-center space-x-1 md:flex lg:space-x-2">
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsDesktopSolutionsOpen(!isDesktopSolutionsOpen)}
                            className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-bold transition-all duration-200 ${
                                isSolutionsActive || isDesktopSolutionsOpen
                                    ? 'bg-blue-50/50 text-[#1A73BC] dark:bg-blue-900/20'
                                    : 'text-slate-700 hover:bg-white/50 dark:text-slate-200 dark:hover:bg-slate-800/50'
                            }`}
                        >
                            Solutions
                            <svg
                                className={`h-4 w-4 transition-transform duration-300 ${isDesktopSolutionsOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M19 9l-7 7-7-7"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                ></path>
                            </svg>
                        </button>

                        {/* CSS-TRANSITION DROPDOWN */}
                        <div
                            className={`absolute left-0 top-full mt-2 w-72 origin-top transform rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl transition-all duration-300 dark:border-slate-700 dark:bg-slate-800 ${
                                isDesktopSolutionsOpen
                                    ? 'scale-100 opacity-100'
                                    : 'pointer-events-none scale-95 opacity-0'
                            }`}
                        >
                            <div className="custom-scrollbar grid max-h-[400px] grid-cols-1 overflow-y-auto">
                                {industries.map((ind) => (
                                    <a
                                        key={ind.to}
                                        href={ind.to}
                                        className="block rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-blue-50 hover:text-[#1A73BC] dark:text-slate-300 dark:hover:bg-blue-900/30"
                                    >
                                        {ind.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {navLinks.map(({ label, to }) => (
                        <a
                            key={to}
                            href={to}
                            className={`rounded-lg px-4 py-2 text-sm font-bold transition-all duration-200 ${isActive(to) ? 'bg-blue-50/50 text-[#1A73BC] dark:bg-blue-900/20' : 'text-slate-700 hover:bg-white/50 dark:text-slate-200 dark:hover:bg-slate-800/50'}`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-4">
                    <button
                        onClick={() => window.dispatchEvent(new Event('open-search'))}
                        className="group rounded-full p-2 text-gray-500 transition-all hover:bg-blue-50 hover:text-blue-600"
                        aria-label="Search"
                    >
                        <svg
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                        <span className="sr-only">Search</span>
                    </button>
                    {/*          <div className="hidden md:flex items-center gap-3">
                        <a href={LOGIN_URL}
                           className="text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-[#1A73BC] transition-colors px-3">Log
                            in</a>
                        <a href={REGISTER_URL}><Button variant="primary" size="sm"
                                                       className="font-bold shadow-blue-500/20 shadow-lg">Get
                            Started</Button></a>
                    </div>*/}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label={isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
                            className="bg-white/50 text-slate-800 dark:bg-slate-800/50 dark:text-slate-200"
                        >
                            <span className="block h-6 w-6">
                                {isMobileMenuOpen ? icons.close : icons.menu}
                            </span>
                        </Button>
                    </div>
                </div>
            </div>

            {/* CSS-DRIVEN MOBILE DRAWER */}
            <div
                className={`absolute left-0 top-full w-full origin-top transform border-t border-slate-200 bg-white shadow-2xl transition-all duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 md:hidden ${
                    isMobileMenuOpen
                        ? 'visible scale-y-100 opacity-100'
                        : 'invisible scale-y-0 opacity-0'
                }`}
            >
                <nav className="flex max-h-[85vh] flex-col space-y-1 overflow-y-auto px-4 py-6">
                    <div>
                        <button
                            onClick={() => setIsMobileSolutionsOpen(!isMobileSolutionsOpen)}
                            className="flex w-full items-center justify-between px-4 py-3 text-lg font-bold text-slate-800 dark:text-slate-100"
                        >
                            Solutions
                            <svg
                                className={`h-5 w-5 transition-transform duration-300 ${isMobileSolutionsOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M19 9l-7 7-7-7"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                ></path>
                            </svg>
                        </button>
                        <div
                            className={`space-y-1 overflow-hidden pl-6 transition-all duration-300 ${isMobileSolutionsOpen ? 'mt-2 max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            {industries.map((ind) => (
                                <a
                                    key={ind.to}
                                    href={ind.to}
                                    className="block px-4 py-2.5 text-base font-bold text-slate-600 hover:text-[#1A73BC] dark:text-slate-400"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {ind.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Standard Links */}
                    {navLinks.map(({ label, to }) => (
                        <a
                            key={to}
                            href={to}
                            className={`block rounded-xl px-4 py-3 text-lg font-bold transition-colors duration-200 ${isActive(to) ? 'bg-blue-50 text-[#1A73BC] dark:bg-blue-900/30' : 'text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {label}
                        </a>
                    ))}

                    {/* Mobile Login Actions — uncomment when app is live */}
                    {/*<div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                        <a href={LOGIN_URL}
                           className="w-full text-center py-2.5 text-base font-bold text-slate-700 dark:text-slate-300 hover:text-[#1A73BC] transition-colors"
                           onClick={() => setIsMobileMenuOpen(false)}>
                            Log in
                        </a>
                        <a href={REGISTER_URL} onClick={() => setIsMobileMenuOpen(false)}>
                            <Button variant="primary" size="lg" className="w-full justify-center font-bold shadow-blue-500/20 shadow-lg">
                                Get Started
                            </Button>
                        </a>
                    </div>*/}
                </nav>
            </div>
        </header>
    );
};

export default PublicHeader;
