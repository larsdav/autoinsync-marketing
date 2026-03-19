import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/preact';
import '@testing-library/jest-dom';

// Automatically unmount and clean up DOM after each test
afterEach(() => {
    cleanup();
    localStorage.clear();
});
