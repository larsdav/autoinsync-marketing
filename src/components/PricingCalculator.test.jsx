import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/preact';
import PricingCalculator from './PricingCalculator';

const MONTHLY_PRO = 10;
const ANNUAL_PRO = 8;
const DEFAULT_TEAM_SIZE = 5;

describe('PricingCalculator', () => {
    describe('initial render', () => {
        it('renders all three plan names', () => {
            render(<PricingCalculator />);
            expect(screen.getByText('Solo Starter')).toBeInTheDocument();
            expect(screen.getByText('Solo Pro')).toBeInTheDocument();
            expect(screen.getByText('Organization')).toBeInTheDocument();
        });

        it('shows "Popular" badge on Solo Pro', () => {
            render(<PricingCalculator />);
            expect(screen.getByText('Popular')).toBeInTheDocument();
        });

        it('defaults to annual billing', () => {
            render(<PricingCalculator />);
            // The toggle button has aria-checked="true" when annual
            expect(
                screen.getByRole('button', { name: '' }).closest('[aria-checked]')
            ).not.toBeNull();
        });

        it('shows annual Solo Pro price ($8) by default', () => {
            render(<PricingCalculator />);
            // $8 appears as the price for Solo Pro
            const priceEls = screen.getAllByText(`$${ANNUAL_PRO}`);
            expect(priceEls.length).toBeGreaterThan(0);
        });

        it('shows correct Organization price for default team size (annual)', () => {
            render(<PricingCalculator />);
            const orgPrice = DEFAULT_TEAM_SIZE * ANNUAL_PRO;
            expect(screen.getByText(`$${orgPrice}`)).toBeInTheDocument();
        });

        it('shows "Billed annually" label for paid plans', () => {
            render(<PricingCalculator />);
            const annualLabels = screen.getAllByText('Billed annually');
            expect(annualLabels.length).toBeGreaterThan(0);
        });

        it('renders the team size slider for the Organization plan', () => {
            render(<PricingCalculator />);
            const slider = screen.getByRole('slider');
            expect(slider).toBeInTheDocument();
            expect(slider).toHaveAttribute('min', '2');
            expect(slider).toHaveAttribute('max', '50');
        });

        it('shows the default team size label', () => {
            render(<PricingCalculator />);
            expect(screen.getByText(`${DEFAULT_TEAM_SIZE} seats`)).toBeInTheDocument();
        });
    });

    describe('billing toggle', () => {
        it('switches to monthly pricing when toggled', () => {
            render(<PricingCalculator />);
            const toggle = screen.getByRole('button', { name: '' }); // the toggle button has no text
            fireEvent.click(toggle);

            const priceEls = screen.getAllByText(`$${MONTHLY_PRO}`);
            expect(priceEls.length).toBeGreaterThan(0);
        });

        it('updates the Organization price to use monthly rate after toggle', () => {
            render(<PricingCalculator />);
            const toggle = screen.getByRole('button', { name: '' });
            fireEvent.click(toggle);

            const orgMonthlyPrice = DEFAULT_TEAM_SIZE * MONTHLY_PRO;
            expect(screen.getByText(`$${orgMonthlyPrice}`)).toBeInTheDocument();
        });

        it('hides "Billed annually" labels after switching to monthly', () => {
            render(<PricingCalculator />);
            const toggle = screen.getByRole('button', { name: '' });
            fireEvent.click(toggle);

            expect(screen.queryByText('Billed annually')).toBeNull();
        });

        it('can toggle back to annual from monthly', () => {
            render(<PricingCalculator />);
            const toggle = screen.getByRole('button', { name: '' });
            fireEvent.click(toggle); // → monthly
            fireEvent.click(toggle); // → annual again

            const priceEls = screen.getAllByText(`$${ANNUAL_PRO}`);
            expect(priceEls.length).toBeGreaterThan(0);
        });
    });

    describe('team size slider', () => {
        it('updates the Organization plan price when the slider changes', () => {
            render(<PricingCalculator />);
            const slider = screen.getByRole('slider');
            fireEvent.input(slider, { target: { value: '10' } });

            const newOrgPrice = 10 * ANNUAL_PRO;
            expect(screen.getByText(`$${newOrgPrice}`)).toBeInTheDocument();
        });

        it('updates the seat count label when the slider changes', () => {
            render(<PricingCalculator />);
            const slider = screen.getByRole('slider');
            fireEvent.input(slider, { target: { value: '20' } });

            expect(screen.getByText('20 seats')).toBeInTheDocument();
        });

        it('reflects the new team size in the per-user label', () => {
            render(<PricingCalculator />);
            const slider = screen.getByRole('slider');
            fireEvent.input(slider, { target: { value: '15' } });

            // The plan.users string becomes "15 Users"
            expect(screen.getByText('15 Users')).toBeInTheDocument();
        });
    });

    describe('plan features', () => {
        it('Solo Starter shows 2-cert limit copy', () => {
            render(<PricingCalculator />);
            expect(screen.getByText('Up to 2 Certs')).toBeInTheDocument();
        });

        it('Solo Pro shows Unlimited Certs', () => {
            render(<PricingCalculator />);
            const unlimitedLabels = screen.getAllByText('Unlimited Certs');
            expect(unlimitedLabels.length).toBeGreaterThanOrEqual(1);
        });

        it('renders CTA buttons for all three plans', () => {
            render(<PricingCalculator />);
            expect(screen.getByText('Get Started Free')).toBeInTheDocument();
            expect(screen.getByText('Go Pro')).toBeInTheDocument();
            expect(screen.getByText('Scale Your Team')).toBeInTheDocument();
        });

        it('renders the enterprise contact link', () => {
            render(<PricingCalculator />);
            expect(
                screen.getByRole('link', { name: /request a custom quote/i })
            ).toBeInTheDocument();
        });
    });
});
