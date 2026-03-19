import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginAstro from 'eslint-plugin-astro';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default tseslint.config(
    // Base JS rules
    js.configs.recommended,

    // TypeScript rules (for .ts/.tsx)
    ...tseslint.configs.recommended,

    // Astro rules (for .astro files)
    ...eslintPluginAstro.configs.recommended,

    // Accessibility rules for JSX
    {
        plugins: { 'jsx-a11y': jsxA11y },
        rules: jsxA11y.flatConfigs.recommended.rules,
    },

    // Project-wide overrides
    {
        rules: {
            // Allow 'any' in a few cases common in Astro/Preact interop
            '@typescript-eslint/no-explicit-any': 'warn',
            // Unused vars are errors except for _ prefixed ones
            '@typescript-eslint/no-unused-vars': [
                'error',
                { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
            ],
            // Prefer const
            'prefer-const': 'error',
            // No console.log in production code (warn so CI doesn't hard-fail on existing ones)
            'no-console': ['warn', { allow: ['warn', 'error'] }],
        },
    },

    // generate-jha.astro is a print-to-PDF template, not an interactive form
    {
        files: ['src/pages/downloads/generate-jha.astro'],
        rules: {
            'jsx-a11y/label-has-associated-control': 'off',
        },
    },

    // compare/[competitor].astro uses set:html for dynamic heading content
    {
        files: ['src/pages/compare/\\[competitor\\].astro'],
        rules: {
            'jsx-a11y/heading-has-content': 'off',
        },
    },

    // tailwind.config.mjs uses require() for CJS plugin interop — unavoidable
    {
        files: ['tailwind.config.mjs'],
        rules: {
            '@typescript-eslint/no-require-imports': 'off',
            'no-undef': 'off',
        },
    },

    // Ignore built output, deps, and generated files
    {
        ignores: ['dist/**', 'node_modules/**', '.astro/**', 'src/env.d.ts'],
    }
);
