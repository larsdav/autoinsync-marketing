import React, { useState, useEffect } from 'react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('autoinsync_cookie_consent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('autoinsync_cookie_consent', 'true');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[400px] z-[100] animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl rounded-2xl p-6">
                <div className="flex items-start gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded-lg">
                        <svg className="w-6 h-6 text-[#1A73BC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <div className="flex-1">
                        {/* Changed h4 to h2 for semantic hierarchy; kept styling the same */}
                        <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                            Privacy & Compliance
                        </h2>
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                            We use essential cookies to ensure our platform remains secure and audit-ready. By continuing, you agree to our <a href="/privacy/" className="underline hover:text-[#1A73BC]">Privacy Policy</a>.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={acceptCookies}
                                className="flex-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold py-2 rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Accept All
                            </button>
                            <button
                                onClick={() => setIsVisible(false)}
                                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white text-xs font-bold py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                                Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookieConsent;