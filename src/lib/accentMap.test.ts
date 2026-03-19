import { describe, it, expect, vi, beforeEach } from 'vitest';
import { accentHexMap, getAccentHex } from './accentMap';

describe('accentHexMap', () => {
    it('contains entries for all expected industry groups', () => {
        const expectedClasses = [
            'text-yellow-700', // Electrical
            'text-blue-600', // HVAC / IT
            'text-cyan-600', // Plumbing
            'text-stone-600', // Construction
            'text-rose-600', // Fire Safety
            'text-orange-600', // General Contracting
            'text-emerald-600', // Medical / Landscaping
            'text-amber-700', // Heavy Equipment
            'text-teal-600', // Low Voltage
            'text-purple-600', // Pharmacy
            'text-red-600', // Welding
        ];
        for (const cls of expectedClasses) {
            expect(accentHexMap[cls], `missing map entry for ${cls}`).toBeDefined();
        }
    });

    it('maps hex values in #RRGGBB format', () => {
        for (const [key, value] of Object.entries(accentHexMap)) {
            expect(value, `${key} should be a hex color`).toMatch(/^#[0-9A-Fa-f]{6}$/);
        }
    });
});

describe('getAccentHex', () => {
    beforeEach(() => {
        vi.spyOn(console, 'warn').mockImplementation(() => {});
    });

    it('returns the correct hex for a known class', () => {
        expect(getAccentHex('text-yellow-700')).toBe('#A16207');
        expect(getAccentHex('text-blue-600')).toBe('#2563EB');
        expect(getAccentHex('text-rose-600')).toBe('#E11D48');
        expect(getAccentHex('text-purple-600')).toBe('#9333EA');
    });

    it('returns the correct hex when the class has leading/trailing whitespace', () => {
        expect(getAccentHex('  text-yellow-700  ')).toBe('#A16207');
        expect(getAccentHex('\ttext-red-600\t')).toBe('#DC2626');
    });

    it('falls back to brand blue (#1A73BC) for an unknown class', () => {
        expect(getAccentHex('text-unknown-class')).toBe('#1A73BC');
    });

    it('emits a console.warn for an unknown class', () => {
        getAccentHex('text-nonexistent');
        expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('text-nonexistent'));
    });

    it('does NOT warn for a known class', () => {
        vi.mocked(console.warn).mockClear();
        getAccentHex('text-teal-600');
        expect(console.warn).not.toHaveBeenCalled();
    });

    it('returns the correct hex for every key in accentHexMap', () => {
        for (const [cls, hex] of Object.entries(accentHexMap)) {
            expect(getAccentHex(cls)).toBe(hex);
        }
    });
});
