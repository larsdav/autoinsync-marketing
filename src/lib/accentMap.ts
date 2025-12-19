// src/lib/accentMap.ts

export const accentHexMap: Record<string, string> = {
    // Electrical (Yellow/Amber)
    'text-yellow-600': '#CA8A04',
    'text-yellow-700': '#A16207',

    // HVAC & IT (Blue/Indigo)
    'text-blue-600': '#2563EB',
    'text-blue-700': '#1D4ED8',
    'text-indigo-600': '#4F46E5',
    'text-indigo-700': '#4338CA',

    // Plumbing (Cyan)
    'text-cyan-600': '#0891B2',
    'text-cyan-700': '#0E7490',

    // Construction (Stone)
    'text-stone-600': '#57534E',
    'text-stone-700': '#44403C',

    // Fire Safety (Rose)
    'text-rose-600': '#E11D48',
    'text-rose-700': '#BE123C',

    // General Contracting (Orange)
    'text-orange-600': '#EA580C',
    'text-orange-700': '#C2410C',

    // Medical & Landscaping (Emerald/Green)
    'text-emerald-600': '#059669',
    'text-emerald-700': '#047857',
    'text-green-600': '#16A34A',
    'text-green-700': '#15803D',

    // Heavy Equipment (Amber)
    'text-amber-700': '#B45309',
    'text-amber-800': '#92400E',

    // Low Voltage (Teal)
    'text-teal-600': '#0D9488',
    'text-teal-700': '#0F766E',

    // Pharmacy (Purple)
    'text-purple-600': '#9333EA',
    'text-purple-700': '#7E22CE',

    // Welding (Red)
    'text-red-600': '#DC2626',
    'text-red-700': '#B91C1C',
};

export function getAccentHex(accentClass: string): string {
    // 1. Try exact match
    if (accentHexMap[accentClass]) {
        return accentHexMap[accentClass];
    }

    // 2. Try to handle edge cases where class might have extra spaces
    const cleanClass = accentClass.trim();
    if (accentHexMap[cleanClass]) {
        return accentHexMap[cleanClass];
    }

    // 3. Fallback to Brand Blue if color is missing
    console.warn(`Warning: No hex code found for accent class '${accentClass}'. Using fallback.`);
    return '#1A73BC';
}