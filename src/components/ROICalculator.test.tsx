import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/preact';
import ROICalculator from './ROICalculator';

// Default values from the component
const DEFAULTS = {
    techs: 25,
    hourlyRate: 72,
    adminHours: 8,
};

// Mirrors the calculation logic in ROICalculator
const CONSTANTS = {
    OSHA_SERIOUS: 16550,
    EPA_FINE: 44539,
    NFPA_FINE: 16550,
    AVG_DOWNTIME: 5000,
    SAAS_COST_PER_TECH: 10,
};

function calcDefaults() {
    const annualAdminCost = DEFAULTS.adminHours * DEFAULTS.hourlyRate * 52;
    const annualSaaS = DEFAULTS.techs * CONSTANTS.SAAS_COST_PER_TECH * 12;
    const netSavings = annualAdminCost - annualSaaS;
    return { annualAdminCost, annualSaaS, netSavings };
}

const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(n);

describe('ROICalculator', () => {
    describe('initial render', () => {
        it('renders both input and results sections', () => {
            render(<ROICalculator />);
            expect(screen.getByText('1. Your Team')).toBeInTheDocument();
            expect(screen.getByText('2. Hidden Liabilities')).toBeInTheDocument();
            expect(screen.getByText('Projected Annual Savings')).toBeInTheDocument();
        });

        it('shows the correct default net savings', () => {
            render(<ROICalculator />);
            const { netSavings } = calcDefaults();
            expect(screen.getByText(fmt(netSavings))).toBeInTheDocument();
        });

        it('shows the correct default annual admin cost', () => {
            render(<ROICalculator />);
            const { annualAdminCost } = calcDefaults();
            expect(screen.getByText(fmt(annualAdminCost))).toBeInTheDocument();
        });

        it('shows the correct default AutoInSync investment', () => {
            render(<ROICalculator />);
            const { annualSaaS } = calcDefaults();
            expect(screen.getByText(fmt(annualSaaS))).toBeInTheDocument();
        });

        it('shows OSHA liability by default (osha risk is pre-checked)', () => {
            render(<ROICalculator />);
            expect(screen.getByText(fmt(CONSTANTS.OSHA_SERIOUS))).toBeInTheDocument();
        });

        it('renders the OSHA checkbox pre-checked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            const oshaCheckbox = checkboxes[0]; // first checkbox is OSHA
            expect(oshaCheckbox).toBeChecked();
        });

        it('renders EPA, NFPA, and downtime checkboxes unchecked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            expect(checkboxes[1]).not.toBeChecked(); // EPA
            expect(checkboxes[2]).not.toBeChecked(); // NFPA
            expect(checkboxes[3]).not.toBeChecked(); // Downtime
        });
    });

    describe('liability calculations', () => {
        it('adds EPA fine when EPA checkbox is checked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            fireEvent.click(checkboxes[1]); // Toggle EPA on

            const expectedLiability = CONSTANTS.OSHA_SERIOUS + CONSTANTS.EPA_FINE;
            expect(screen.getByText(fmt(expectedLiability))).toBeInTheDocument();
        });

        it('adds NFPA fine when NFPA checkbox is checked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            fireEvent.click(checkboxes[2]); // Toggle NFPA on

            const expectedLiability = CONSTANTS.OSHA_SERIOUS + CONSTANTS.NFPA_FINE;
            expect(screen.getByText(fmt(expectedLiability))).toBeInTheDocument();
        });

        it('adds downtime cost when downtime checkbox is checked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            fireEvent.click(checkboxes[3]); // Toggle downtime on

            const expectedLiability = CONSTANTS.OSHA_SERIOUS + CONSTANTS.AVG_DOWNTIME * 8;
            expect(screen.getByText(fmt(expectedLiability))).toBeInTheDocument();
        });

        it('hides the liability row when all risk checkboxes are unchecked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            fireEvent.click(checkboxes[0]); // Uncheck OSHA (the only default-checked one)

            expect(screen.queryByText('Liability Risk Exposure')).toBeNull();
        });

        it('accumulates all four risks when all checkboxes are checked', () => {
            render(<ROICalculator />);
            const checkboxes = screen.getAllByRole('checkbox');
            // EPA, NFPA, Downtime are off by default — toggle them on
            fireEvent.click(checkboxes[1]);
            fireEvent.click(checkboxes[2]);
            fireEvent.click(checkboxes[3]);

            const totalLiability =
                CONSTANTS.OSHA_SERIOUS +
                CONSTANTS.EPA_FINE +
                CONSTANTS.NFPA_FINE +
                CONSTANTS.AVG_DOWNTIME * 8;
            expect(screen.getByText(fmt(totalLiability))).toBeInTheDocument();
        });
    });

    describe('admin cost recalculates when inputs change', () => {
        it('updates the annual admin cost when the hourly rate changes', () => {
            render(<ROICalculator />);
            const rateInput = screen.getByRole('spinbutton'); // the number input
            fireEvent.input(rateInput, { target: { value: '100' } });

            const newAdminCost = DEFAULTS.adminHours * 100 * 52;
            expect(screen.getByText(fmt(newAdminCost))).toBeInTheDocument();
        });
    });

    describe('CTA link', () => {
        it('renders a "Lock in these Savings" link pointing to /pricing/', () => {
            render(<ROICalculator />);
            const link = screen.getByRole('link', { name: /lock in these savings/i });
            expect(link).toHaveAttribute('href', '/pricing/');
        });
    });
});
