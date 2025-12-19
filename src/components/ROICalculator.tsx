import { useState, useMemo } from 'preact/hooks';

// 2025 Fine Data & Industry Averages
const CONSTANTS = {
    OSHA_SERIOUS: 16550,    // 2025 Max for Serious Violation
    EPA_FINE: 44539,        // Max per day/violation
    NFPA_FINE: 16550,       // Cited under OSHA
    AVG_DOWNTIME: 5000,     // Conservative hourly cost for crew downtime
    SAAS_COST_PER_TECH: 10, // Estimated monthly cost per user for AutoInSync
};

export default function ROICalculator() {
    // Inputs
    const [techs, setTechs] = useState(25);
    const [hourlyRate, setHourlyRate] = useState(72); // Avg Safety Director Rate
    const [adminHours, setAdminHours] = useState(8);  // Hours/week chasing paper

    // Risk Factors (Checkboxes)
    const [risks, setRisks] = useState({
        osha: true,
        epa: false,
        nfpa: false,
        downtime: false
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
        if (risks.downtime) liability += (CONSTANTS.AVG_DOWNTIME * 8); // 1 day downtime

        return { annualAdminCost, annualSaaS, netSavings, roiPercent, liability };
    }, [techs, hourlyRate, adminHours, risks]);

    const toggleRisk = (key: keyof typeof risks) => {
        setRisks(prev => ({ ...prev, [key]: !prev[key] }));
    };

    // Currency Formatter
    const fmt = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
            <div className="grid lg:grid-cols-2">

                {/* LEFT: Inputs */}
                <div className="p-8 md:p-12 bg-gray-50 dark:bg-gray-900/50 space-y-8">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">1. Your Team</h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">Number of Technicians</label>
                                <input
                                    type="range" min="5" max="500" step="5"
                                    value={techs} onInput={(e) => setTechs(Number(e.currentTarget.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1A73BC]"
                                />
                                <div className="mt-2 text-right font-mono font-bold text-[#1A73BC] text-lg">{techs} Techs</div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">Safety Director Hourly Rate ($)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                    <input
                                        type="number"
                                        value={hourlyRate} onInput={(e) => setHourlyRate(Number(e.currentTarget.value))}
                                        className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1A73BC] focus:outline-none font-mono"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-wide mb-2">Hours/Week Spent on Paperwork</label>
                                <input
                                    type="range" min="1" max="40" step="1"
                                    value={adminHours} onInput={(e) => setAdminHours(Number(e.currentTarget.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1A73BC]"
                                />
                                <div className="mt-2 text-right font-mono font-bold text-[#1A73BC] text-lg">{adminHours} Hours / Week</div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Hidden Liabilities</h3>
                        <p className="text-sm text-gray-500 mb-4">Select potential risks relevant to your trade:</p>

                        <div className="space-y-3">
                            <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-colors cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
                                <input type="checkbox" checked={risks.osha} onChange={() => toggleRisk('osha')} className="w-5 h-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">OSHA Serious Violation Risk ($16k+)</span>
                            </label>
                            <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-colors cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
                                <input type="checkbox" checked={risks.epa} onChange={() => toggleRisk('epa')} className="w-5 h-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">EPA 608 Violation Risk ($44k+)</span>
                            </label>
                            <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-colors cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
                                <input type="checkbox" checked={risks.nfpa} onChange={() => toggleRisk('nfpa')} className="w-5 h-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">NFPA 70E / Electrical Hazard ($16k+)</span>
                            </label>
                            <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-colors cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
                                <input type="checkbox" checked={risks.downtime} onChange={() => toggleRisk('downtime')} className="w-5 h-5 rounded text-[#1A73BC] focus:ring-[#1A73BC]" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">Job Site Shutdown (1 Day)</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Results */}
                <div className="p-8 md:p-12 flex flex-col justify-center relative">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

                    <div className="mb-10 text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
                            Projected Annual Savings
                        </span>
                        <div className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
                            {fmt(results.netSavings)}
                        </div>
                        <p className="text-gray-500 dark:text-gray-400">
                            Total Hard Savings (Year 1)
                        </p>
                    </div>

                    <div className="space-y-6 mb-10">
                        <div className="flex justify-between items-center p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                            <div>
                                <div className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wide">Current Admin Waste</div>
                                <div className="text-sm text-red-800/70 dark:text-red-300/70">Manual filing cost</div>
                            </div>
                            <div className="text-xl font-bold text-red-700 dark:text-red-400">{fmt(results.annualAdminCost)}</div>
                        </div>

                        <div className="flex justify-between items-center p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                            <div>
                                <div className="text-xs font-bold text-[#1A73BC] uppercase tracking-wide">AutoInSync Investment</div>
                                <div className="text-sm text-blue-800/70 dark:text-blue-300/70">Estimated annual cost</div>
                            </div>
                            <div className="text-xl font-bold text-[#1A73BC]">{fmt(results.annualSaaS)}</div>
                        </div>

                        {results.liability > 0 && (
                            <div className="flex justify-between items-center p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 relative overflow-hidden">
                                <div className="relative z-10">
                                    <div className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wide">Liability Risk Exposure</div>
                                    <div className="text-sm text-orange-800/70 dark:text-orange-300/70">Potential fines avoided</div>
                                </div>
                                <div className="relative z-10 text-xl font-bold text-orange-700 dark:text-orange-400">{fmt(results.liability)}</div>

                                {/* Strike-through effect to imply "avoided" */}
                                <div className="absolute inset-0 bg-white/0 flex items-center justify-center opacity-10 pointer-events-none">
                                    <div className="w-full h-32 bg-orange-500 -rotate-12"></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="text-center">
                        <a href="/pricing/" className="inline-block w-full py-4 bg-[#1A73BC] hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/30">
                            Lock in these Savings
                        </a>
                        <p className="mt-4 text-xs text-gray-400">
                            *Estimates based on 2025 OSHA/EPA penalty maximums and avg. industry salaries.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}