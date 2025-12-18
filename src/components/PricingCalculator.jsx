import { useState } from 'preact/hooks';

import Button from './ui/Button.jsx';

// Inline Icons to avoid dependency issues on the public site
const CheckIcon = () => (
    <svg className="w-5 h-5 text-[#1A73BC]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const tiers = [
    {
        name: 'Starter',
        id: 'free',
        priceMonthly: 0,
        unit: 'for 1 user',
        description: 'Perfect for individual technicians or freelancers.',
        features: [
            '1 user included',
            'Track up to 2 unique cert types',
            'Automated Expiration Alerts',
            'Mobile Photo Proof Upload',
        ],
        isFeatured: false,
    },
    {
        name: 'Team',
        id: 'team',
        priceMonthly: 10,
        unit: 'per user', // We will dynamically update this text
        description: 'Core compliance tracking for your entire team.',
        features: [
            'Unlimited Certifications',
            'Unlimited Unique Cert Types',
            'Centralized Employee Records',
            'Admin Compliance Dashboard',
            'Audit-Ready CSV Reports',
            'Email Notifications',
        ],
        isFeatured: true,
    },
];

export default function PricingCalculator() {
    const [isAnnual, setIsAnnual] = useState(false);
    const [userQuantity, setUserQuantity] = useState(5); // Default to 5 for demo

    // Calculate dynamic costs
    const calculatePrice = (tier) => {
        if (tier.priceMonthly === 0) return 0;

        let basePrice = tier.priceMonthly;
        // Annual discount (e.g. 2 months free = 10x monthly price / 12)
        // Or simple math: $10/mo vs $100/yr
        if (isAnnual) {
            // Show the "Monthly equivalent" price for annual billing?
            // Or the total annual cost? Let's stick to "Per User / Mo" display
            // Usually Annual is ~17% cheaper ($10 -> $8.33)
            return (basePrice * 0.83).toFixed(2);
        }
        return basePrice;
    };

    const calculateTotal = () => {
        // Simple calculator for the user
        const pricePerUser = isAnnual ? 100 : 10; // $100/yr or $10/mo
        return (pricePerUser * userQuantity).toLocaleString();
    };

    return (
        <div className="w-full">

            {/* 1. CONTROLS AREA */}
            <div className="text-center max-w-xl mx-auto mb-12 space-y-8">

                {/* Billing Toggle */}
                <div className="flex justify-center items-center gap-4">
                    <span className={`text-sm font-semibold ${!isAnnual ? 'text-[#1A73BC]' : 'text-gray-500'}`}>
                        Monthly
                    </span>
                    <button
                        onClick={() => setIsAnnual(!isAnnual)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#1A73BC] focus:ring-offset-2 ${isAnnual ? 'bg-[#1A73BC]' : 'bg-gray-200'}`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                    <span className={`text-sm font-semibold ${isAnnual ? 'text-[#1A73BC]' : 'text-gray-500'}`}>
                        Annually <span className="text-green-600 text-xs ml-1">(Save 17%)</span>
                    </span>
                </div>

                {/* Team Size Slider (Calculator) */}
                <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-xl border border-blue-100 dark:border-gray-700">
                    <label htmlFor="seats" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">
                        Estimate your cost: <span className="text-[#1A73BC] text-lg">{userQuantity} Users</span>
                    </label>
                    <input
                        type="range"
                        id="seats"
                        min="1"
                        max="50"
                        value={userQuantity}
                        onChange={(e) => setUserQuantity(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1A73BC]"
                    />
                    <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                        Total estimate: <span className="font-bold text-gray-900 dark:text-white">${calculateTotal()}</span> / {isAnnual ? 'year' : 'month'}
                    </div>
                </div>
            </div>

            {/* 2. CARDS GRID */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
                {tiers.map((tier) => {
                    const isFree = tier.id === 'free';
                    // Generate Deep Link to App Signup
                    // e.g. https://app.autoinsync.com/signup?plan=team&seats=5&interval=year
                    const signupUrl = `https://app.autoinsync.com/signup?plan=${tier.id}&seats=${isFree ? 1 : userQuantity}&interval=${isAnnual ? 'year' : 'month'}`;

                    return (
                        <div
                            key={tier.id}
                            className={`
                                relative rounded-2xl p-8 bg-white dark:bg-gray-800 transition-all duration-300
                                ${tier.isFeatured
                                ? 'ring-4 ring-[#1A73BC] shadow-2xl shadow-blue-900/10 scale-100 md:scale-105 z-10'
                                : 'border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl'
                            }
                            `}
                        >
                            {tier.isFeatured && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1A73BC] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{tier.name}</h3>
                            <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm h-10">{tier.description}</p>

                            <div className="my-6">
                                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                                    ${calculatePrice(tier)}
                                </span>
                                {tier.priceMonthly > 0 && (
                                    <span className="text-gray-500 dark:text-gray-400 font-medium">
                                        /user/mo
                                    </span>
                                )}
                            </div>

                            {/* Action Button */}
                            <a href={signupUrl}>
                                <Button
                                    variant={tier.isFeatured ? 'primary' : 'outline'}
                                    className="w-full"
                                >
                                    {isFree ? 'Start for Free' : `Get Started with ${userQuantity} Users`}
                                </Button>
                            </a>

                            <ul className="mt-8 space-y-4">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <CheckIcon />
                                        </div>
                                        <p className="ml-3 text-sm text-gray-700 dark:text-gray-300">{feature}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>

            <p className="text-center text-gray-500 text-sm mt-12">
                Need more than 50 users? <a href="/contact" className="text-[#1A73BC] font-medium hover:underline">Contact Sales</a> for volume pricing.
            </p>
        </div>
    );
}