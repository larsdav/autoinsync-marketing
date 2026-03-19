import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/preact';
import CookieConsent from './CookieConsent';

describe('CookieConsent', () => {
    it('renders the banner when no consent is stored', async () => {
        render(<CookieConsent />);
        await waitFor(() => {
            expect(screen.getByText('Privacy & Compliance')).toBeInTheDocument();
        });
    });

    it('does not render the banner when consent is already in localStorage', async () => {
        localStorage.setItem('autoinsync_cookie_consent', 'true');
        render(<CookieConsent />);
        // Wait a tick for the effect to run
        await waitFor(() => {
            expect(screen.queryByText('Privacy & Compliance')).toBeNull();
        });
    });

    it('hides the banner and saves to localStorage when "Accept All" is clicked', async () => {
        render(<CookieConsent />);
        await waitFor(() => screen.getByText('Accept All'));

        fireEvent.click(screen.getByText('Accept All'));

        expect(screen.queryByText('Privacy & Compliance')).toBeNull();
        expect(localStorage.getItem('autoinsync_cookie_consent')).toBe('true');
    });

    it('hides the banner without saving when "Settings" is clicked', async () => {
        render(<CookieConsent />);
        await waitFor(() => screen.getByText('Settings'));

        fireEvent.click(screen.getByText('Settings'));

        expect(screen.queryByText('Privacy & Compliance')).toBeNull();
        expect(localStorage.getItem('autoinsync_cookie_consent')).toBeNull();
    });

    it('renders a link to the Privacy Policy', async () => {
        render(<CookieConsent />);
        await waitFor(() => screen.getByRole('link', { name: 'Privacy Policy' }));
        expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
            'href',
            '/privacy/'
        );
    });
});
