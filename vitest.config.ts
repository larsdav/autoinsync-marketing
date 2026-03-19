import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/test/setup.ts'],
        include: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}'],
        coverage: {
            provider: 'v8',
            include: ['src/components/**/*.{ts,tsx,js,jsx}', 'src/lib/**/*.ts'],
            exclude: ['src/components/**/*.astro'],
            thresholds: {
                lines: 60,
                functions: 60,
                branches: 55,
                statements: 60,
            },
        },
    },
    esbuild: {
        jsx: 'automatic',
        jsxImportSource: 'preact',
    },
});
