import type { CollectionEntry } from 'astro:content';
import { icons } from './lib/icons'; // Ensure icons.jsx is also renamed to .tsx or .ts if possible, otherwise this import is fine.

// 1. Extract the 'data' shape directly from your 'solutions' collection schema
type SolutionEntry = CollectionEntry<'solutions'>['data'];

// 2. Define the Props interface using those exact types
interface Props {
    iconKey: SolutionEntry['icon'];      // Ensures this matches the 'icon' string in your JSON
    title: SolutionEntry['title'];
    painPoint: SolutionEntry['painPoint'];
    solution: SolutionEntry['solution'];
}

const SolutionCard = ({ iconKey, title, painPoint, solution }: Props) => {
    // Helper to get industry icons
    // We cast icons as 'any' here if icons.jsx isn't typed, or strict type it if you migrate that too
    const Icon = (icons as any)[iconKey] || (icons as any).default;

    return (
        <div className="h-full flex flex-col bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm group-hover:shadow-2xl group-hover:border-blue-500/30 transition-all duration-500 overflow-hidden">
            <div className="p-8">
                {/* Icon Container */}
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 text-[#1A73BC] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#1A73BC] group-hover:text-white transition-all duration-500">
                    <span className="w-7 h-7 block">{Icon}</span>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                    {title}
                </h3>

                <div className="space-y-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-red-700 dark:text-red-300 mb-1">
                            The Challenge
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            {painPoint}
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-green-700 dark:text-green-400 mb-1">
                            AutoInSync Solution
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
                            {solution}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SolutionCard;