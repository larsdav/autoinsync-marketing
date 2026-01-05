import { useState } from 'preact/hooks';
import { icons } from './lib/icons.jsx';

const PricingCalculator = () => {
    const [isAnnual, setIsAnnual] = useState(true);
    const [teamSize, setTeamSize] = useState(5);

    // Standardized pricing values to ensure "accuracy" and tier consistency
    const MONTHLY_PRO_PRICE = 10;
    const ANNUAL_PRO_PRICE = 8; // ~20% discount

    const plans = [
        {
            id: 'solo-starter',
            name: 'Solo Starter',
            description: 'Essentials for technicians just starting out.',
            price: 0,
            certs: 'Up to 2 Certs',
            users: '1 User',
            icon: icons.user,
            features: [
                'Track 2 unique cert types',
                'Automatic expiration alerts',
                'Mobile card wallet',
                'Public verification link'
            ],
            cta: 'Get Started Free',
            highlight: false
        },
        {
            id: 'solo-pro',
            name: 'Solo Pro',
            description: 'For career pros tracking multiple credentials.',
            price: isAnnual ? ANNUAL_PRO_PRICE : MONTHLY_PRO_PRICE,
            certs: 'Unlimited Certs',
            users: '1 User',
            icon: icons.certificate,
            features: [
                'Unlimited certifications',
                'Unlimited unique cert types',
                'High-res document storage',
                'Priority email support'
            ],
            cta: 'Go Pro',
            highlight: true
        },
        {
            id: 'organization',
            name: 'Organization',
            description: 'Full team compliance at any scale.',
            // Logic: Consistent per-user pricing with the Pro tier
            price: teamSize * (isAnnual ? ANNUAL_PRO_PRICE : MONTHLY_PRO_PRICE),
            certs: 'Unlimited Certs',
            users: `${teamSize} Users`,
            icon: icons.users,
            features: [
                'Centralized admin dashboard',
                'Group management & filters',
                'Bulk employee imports',
                'Audit-ready CSV reports',
                'Custom sharing permissions'
            ],
            cta: 'Scale Your Team',
            highlight: false
        }
    ];

    return (
        <div className="py-12">
            {/* Billing Cycle Toggle */}
            <div className="flex justify-center items-center space-x-4 mb-12">
                <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>Monthly</span>
                <button
                    onClick={() => setIsAnnual(!isAnnual)}
                    className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-[#1A73BC]"
                    aria-checked={isAnnual}
                >
                    <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isAnnual ? 'translate-x-5' : 'translate-x-0'}`}
                    />
                </button>
                <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
                    Yearly <span className="text-green-600 font-bold ml-1">Save 20%</span>
                </span>
            </div>

            {/* Plan Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`relative flex flex-col p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl ${
                            plan.highlight ? 'border-[#1A73BC] ring-4 ring-blue-500/10 scale-105 z-10' : 'border-transparent shadow-sm'
                        }`}
                    >
                        {plan.highlight && (
                            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1A73BC] text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                Popular
                            </span>
                        )}

                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-blue-50 dark:bg-gray-700 rounded-lg text-[#1A73BC]">
                                {plan.icon}
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-bold">{plan.certs}</p>
                                <p className="text-xs text-[#1A73BC] font-semibold">{plan.users}</p>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 h-10">{plan.description}</p>

                        <div className="mb-8">
                            <div className="flex items-baseline">
                                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                                    ${plan.price}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400 text-lg ml-1">
                                    {plan.id === 'organization' ? '/mo' : '/mo'}
                                </span>
                            </div>
                            {plan.id === 'organization' && (
                                <p className="text-xs text-gray-400 mt-1">
                                    (${isAnnual ? ANNUAL_PRO_PRICE : MONTHLY_PRO_PRICE} per user)
                                </p>
                            )}
                            {isAnnual && plan.price > 0 && (
                                <p className="text-xs text-green-600 font-medium mt-1">Billed annually</p>
                            )}
                        </div>

                        {/* Organization Specific Team Slider */}
                        {plan.id === 'organization' && (
                            <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">
                                        Team Size
                                    </label>
                                    <span className="text-sm font-bold text-blue-700 dark:text-blue-200 bg-white dark:bg-gray-700 px-2 py-0.5 rounded shadow-sm">
                                        {teamSize} seats
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="2"
                                    max="50"
                                    value={teamSize}
                                    onInput={(e) => setTeamSize(parseInt(e.target.value))}
                                    className="w-full h-1.5 bg-blue-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-[#1A73BC]"
                                />
                                <p className="text-[10px] text-gray-400 mt-2 text-center">Adjust slider to see team cost</p>
                            </div>
                        )}

                        <ul className="space-y-4 mb-8 flex-grow">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                                    <span className="w-5 h-5 text-[#1A73BC] mr-3 shrink-0">
                                        {icons.check}
                                    </span>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button
                            className={`w-full py-4 px-6 rounded-xl font-bold transition-all transform active:scale-95 ${
                                plan.highlight
                                    ? 'bg-[#1A73BC] text-white hover:bg-blue-700 shadow-lg'
                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                            }`}
                        >
                            {plan.cta}
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                    {icons.info && <span className="w-4 h-4 text-[#1A73BC]">{icons.info}</span>}
                    Need more than 50 users? <a href="/contact" className="text-[#1A73BC] font-bold hover:underline">Request a custom quote</a> for high-volume pricing.
                </p>
            </div>
        </div>
    );
};

export default PricingCalculator;