/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                // THIS IS THE FIX: New color palette for AutoInSync
                'primary': {
                    DEFAULT: '#2196F3', // Primary Blue
                    'dark': '#1E88E5',
                },
                'charcoal': {
                    DEFAULT: '#374151', // Dark Charcoal
                    'light': '#4B5563',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'), // Add this line
    ],
}

