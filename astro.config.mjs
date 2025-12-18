import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwind from '@astrojs/tailwind';

export default defineConfig({
    site: 'https://autoinsync.com',
    trailingSlash: 'always',
    build: {
        inlineStylesheets: 'always',
    },
    vite: {
        build: {
            assetsInlineLimit: 4096,
            cssCodeSplit: true,
            rollupOptions: {
                output: {
                    manualChunks: undefined,
                },
            },
        }
    },
    image: {
        service: {
            entrypoint: 'astro/assets/services/sharp', // Default high-performance engine
            config: {
                limitInputPixels: false,
            }
        },
        domains: [],
        format: ['webp', 'avif'],// Add remote domains here if using remote images
    },
    integrations: [
        mdx({
            smartypants: false
        }),
        sitemap(),
        react(),
        tailwind()
    ],

});