import { useState, useMemo } from 'preact/hooks';

// 2025 Fine Data & Industry Averages
const CONSTANTS = {
    OSHA_SERIOUS: 16550, // 2025 Max for Serious Violation
    EPA_FINE: 44539, // Max per day/violation
    NFPA_FINE: 16550, // Cited under OSHA
    AVG_DOWNTIME: 5000, // Conservative hourly cost for crew downtime
    SAAS_COST_PER_TECH: 10, // Estimated monthly cost per user for AutoInSync
};

export default function ROICalculator() {
    // Inputs
    const [techs, setTechs] = useState(25);
    const [hourlyRate, setHourlyRate] = useState(72); // Avg Safety Director Rate
    const [adminHours, setAdminHours] = useState(8); // Hours/week chasing paper

    // Risk Factors (Checkboxes)
    const [risks, setRisks] = useState({
        osha: true,
        epa: false,
        nfpa: false,
        downtime: false,
    });

    // Calculations
    const results = useMemo(() => {
        // 1. Hard Admin Costs
        const annualAdminCost = adminHours * hourlyRate * 52;

        // 2. AutoInSync Investment (Estimated)
        const annualSaaS = techs * CONSTANTS.SAAS_COST_PER_TECH * 12;

        // 3. Net Savings (Hard)
        const netSavings = annualAdminCost - annualSaaS;
        const roiPercent = Math.round((netSavings / annualSaaS) * 100);

        // 4. Liability Risk (Potential Fines)
        let liability = 0;
        if (risks.osha) liability += CONSTANTS.OSHA_SERIOUS;
        if (risks.epa) liability += CONSTANTS.EPA_FINE;
        if (risks.nfpa) liability += CONSTANTS.NFPA_FINE;
        if (risks.downtime) liability += CONSTANTS.AVG_DOWNTIME * 8; // 1 day downtime

        return { annualAdminCost, annualSaaS, netSavings, roiPercent, liability };
    }, [techs, hourlyRate, adminHours, risks]);

    const toggleRisk = (key: keyof typeof risks) => {
        setRisks((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    // Currency Formatter
    const fmt = (n: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
        }).format(n);

    return (
        <div className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="grid lg:grid-cols-2">
                {/* LEFT: Inputs */}
                <div className="space-y-8 bg-gray-50 p-8 dark:bg-gray-900/50 md:p-12">
                    <div>
                        <h3 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                            1. Your Team
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label
                                    htmlFor="roi-techs"
                                    className="mb-2 block text-sm font-bold uppercase tracking-wide text-gray-500"
                                >
                                    Number of Technicians
                                </label>
                                <input
                                    id="roi-techs"
                                    type="range"
                                    min="5"
                                    max="500"
                                    step="5"
                                    value={techs}
                                    onInput={(e) => setTechs(Number(e.currentTarget.value))}
                                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-[#1A73BC]"
                                />
                                <div className="mt-2 text-right font-mono text-lg font-bold text-[#1A73BC]">
                                    {techs} Techs
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="roi-hourly-rate"
                                    className="mb-2 block text-sm font-bold uppercase tracking-wide text-gray-500"
                                >
                                    Safety Director Hourly Rate ($)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                        $
                                    </span>
                                    <input
                                        id="roi-hourly-rate"
                                        type="number"
                                        value={hourlyRate}
                                        onInput={(e) =>
                                            setHourlyRate(Number(e.currentTarget.value))
                                        }
                                        className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-8 pr-4 font-mono text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1A73BC] dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="roi-admin-hours"
                                    className="mb-2 block text-sm font-bold uppercase tracking-wide text-gray-500"
                                >
                                    Hours/Week Spent on Paperwork
                                </label>
                                <input
                                    id="roi-admin-hours"
                                    type="range"
                                    min="1"
                                    max="40"
                                    step="1"
                                    value={adminHours}
                                    onInput={(e) => setAdminHours(Number(e.currentTarget.value))}
                                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-[#1A73BC]"
                                />
                                <div className="mt-2 text-right font-mono text-lg font-bold text-[#1A73BC]">
                                    {adminHours} Hours / Week
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-8 dark:border-gray-700">
                        <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                            2. Hidden Liabilities
                        </h3>
                        <p className="mb-4 text-sm text-gray-500">
                            Select potential risks relevant to your trade:
                        </p>

                        <div className="space-y-3">
                            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-gray-200 hover:bg-white dark:hover:border-gray-700 dark:hover:bg-gray-800">
                                <input
                                    type="checkbox"
                                    checked={risks.osha}
                                    onChange={() => toggleRisk('osha')}
                                    className="h-5 w-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]"
                                />
                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                    OSHA Serious Violation Risk ($16k+)
                                </span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-gray-200 hover:bg-white dark:hover:border-gray-700 dark:hover:bg-gray-800">
                                <input
                                    type="checkbox"
                                    checked={risks.epa}
                                    onChange={() => toggleRisk('epa')}
                                    className="h-5 w-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]"
                                />
                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                    EPA 608 Violation Risk ($44k+)
                                </span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-gray-200 hover:bg-white dark:hover:border-gray-700 dark:hover:bg-gray-800">
                                <input
                                    type="checkbox"
                                    checked={risks.nfpa}
                                    onChange={() => toggleRisk('nfpa')}
                                    className="h-5 w-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]"
                                />
                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                    NFPA 70E / Electrical Hazard ($16k+)
                                </span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-gray-200 hover:bg-white dark:hover:border-gray-700 dark:hover:bg-gray-800">
                                <input
                                    type="checkbox"
                                    checked={risks.downtime}
                                    onChange={() => toggleRisk('downtime')}
                                    className="h-5 w-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]"
                                />
                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                    Job Site Shutdown (1 Day)
                                </span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Results */}
                <div className="relative flex flex-col justify-center p-8 md:p-12">
                    {/* Background decoration */}
                    <div className="absolute right-0 top-0 -z-10 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl"></div>

                    <div className="mb-10 text-center">
                        <span className="mb-4 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            Projected Annual Savings
                        </span>
                        <div className="mb-2 text-5xl font-black tracking-tight text-gray-900 dark:text-white md:text-7xl">
                            {fmt(results.netSavings)}
                        </div>
                        <p className="text-gray-500 dark:text-gray-400">
                            Total Hard Savings (Year 1)
                        </p>
                    </div>

                    <div className="mb-10 space-y-6">
                        <div className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50 p-4 dark:border-red-900/30 dark:bg-red-900/10">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wide text-red-600 dark:text-red-400">
                                    Current Admin Waste
                                </div>
                                <div className="text-sm text-red-800/70 dark:text-red-300/70">
                                    Manual filing cost
                                </div>
                            </div>
                            <div className="text-xl font-bold text-red-700 dark:text-red-400">
                                {fmt(results.annualAdminCost)}
                            </div>
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/30 dark:bg-blue-900/10">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wide text-[#1A73BC]">
                                    AutoInSync Investment
                                </div>
                                <div className="text-sm text-blue-800/70 dark:text-blue-300/70">
                                    Estimated annual cost
                                </div>
                            </div>
                            <div className="text-xl font-bold text-[#1A73BC]">
                                {fmt(results.annualSaaS)}
                            </div>
                        </div>

                        {results.liability > 0 && (
                            <div className="relative flex items-center justify-between overflow-hidden rounded-xl border border-orange-100 bg-orange-50 p-4 dark:border-orange-900/30 dark:bg-orange-900/10">
                                <div className="relative z-10">
                                    <div className="text-xs font-bold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                                        Liability Risk Exposure
                                    </div>
                                    <div className="text-sm text-orange-800/70 dark:text-orange-300/70">
                                        Potential fines avoided
                                    </div>
                                </div>
                                <div className="relative z-10 text-xl font-bold text-orange-700 dark:text-orange-400">
                                    {fmt(results.liability)}
                                </div>

                                {/* Strike-through effect to imply "avoided" */}
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/0 opacity-10">
                                    <div className="h-32 w-full -rotate-12 bg-orange-500"></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="text-center">
                        <a
                            href="/pricing/"
                            className="inline-block w-full rounded-xl bg-[#1A73BC] py-4 font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-600"
                        >
                            Lock in these Savings
                        </a>
                        <p className="mt-4 text-xs text-gray-400">
                            *Estimates based on 2025 OSHA/EPA penalty maximums and avg. industry
                            salaries.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
