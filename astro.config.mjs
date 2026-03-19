import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';

import preact from '@astrojs/preact';

export default defineConfig({
    site: 'https://autoinsync.com',
    trailingSlash: 'always',
    build: {
        inlineStylesheets: 'always',
    },
    vite: {
        build: {
            assetsInlineLimit: 6000,
            cssCodeSplit: true,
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
    integrations: [mdx({
        smartypants: false
    }), sitemap(), tailwind(), preact({ compat: true })],

});