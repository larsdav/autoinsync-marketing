import React from 'react';
import { icons } from './lib/icons.jsx';

// Simple fallback if a key is typo'd
const FallbackIcon = (
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const SolutionCard = ({ iconKey, title, painPoint, solution }) => {
    // Lookup the icon from your library using the string key
    const selectedIcon = icons[iconKey] || FallbackIcon;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl flex flex-col h-full transition-all duration-300 shadow-xl border-t-4 border-[#2196F3] hover:shadow-2xl hover:-translate-y-1 transform">
            <div className="p-6 sm:p-8 flex flex-col flex-grow">
                {/* Icon Container */}
                <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-[#2196F3] text-white mb-6 flex-shrink-0 shadow-lg shadow-blue-500/30">
                     <span className="h-8 w-8">
                        {/* Clone the icon to force it to fill this container */}
                         {React.cloneElement(selectedIcon, { className: "w-full h-full" })}
                    </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 flex-grow-0">
                    {title}
                </h3>

                <div className="flex-grow space-y-4">
                    <p className="text-base font-medium text-gray-700 dark:text-gray-200">
                        <span className="font-bold text-[#2196F3] dark:text-blue-400">Challenge:</span> {painPoint}
                    </p>
                    <p className="text-base text-gray-600 dark:text-gray-300">
                        <span className="font-bold text-[#2196F3] dark:text-blue-400">Solution:</span> {solution}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SolutionCard;