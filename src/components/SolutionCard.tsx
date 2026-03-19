import type { CollectionEntry } from 'astro:content';

// 1. Extract the 'data' shape directly from your 'solutions' collection schema
type SolutionEntry = CollectionEntry<'solutions'>['data'];

// 2. Define the Props interface using those exact types
interface Props {
    iconKey: SolutionEntry['icon']; // SVG string from the JSON file
    title: SolutionEntry['title'];
    painPoint: SolutionEntry['painPoint'];
    solution: SolutionEntry['solution'];
}

const SolutionCard = ({ iconKey, title, painPoint, solution }: Props) => {
    return (
        <div className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-sm transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800">
            <div className="p-8">
                {/* Icon Container */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1A73BC] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#1A73BC] group-hover:text-white dark:bg-blue-900/20">
                    <span className="block h-7 w-7" dangerouslySetInnerHTML={{ __html: iconKey }} />
                </div>

                {/* Content */}
                <h3 className="mb-4 text-2xl font-bold leading-tight text-gray-900 dark:text-white">
                    {title}
                </h3>

                <div className="space-y-4">
                    <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-red-700 dark:text-red-300">
                            The Challenge
                        </p>
                        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                            {painPoint}
                        </p>
                    </div>

                    <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
                            AutoInSync Solution
                        </p>
                        <p className="text-sm font-medium leading-relaxed text-gray-700 dark:text-gray-300">
                            {solution}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SolutionCard;
