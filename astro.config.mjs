import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwind from '@astrojs/tailwind';

export default defineConfig({
    site: 'https://autoinsync.com',

    integrations: [
        mdx(),
        sitemap(),
        react(),
        tailwind()
    ],

});