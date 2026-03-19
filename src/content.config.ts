import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
    // Load Markdown and MDX files in the `src/content/blog/` directory.
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string(),
            pubDate: z.date(),
            author: z.string().default('AutoInSync Team'),
            image: image().optional(), // Allows using local images in src/assets
            imageAlt: z.string().optional(),
            tags: z.array(z.string()).default([]),
            featured: z.boolean().default(false),
        }),
});

const solutions = defineCollection({
    // Explicitly tell Astro to look for JSON files in this folder
    loader: glob({ pattern: '**/*.json', base: './src/content/solutions' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        accent: z.string(),
        icon: z.string(),
        painPoint: z.string(),
        solution: z.string(),
        certs: z.array(z.string()),
    }),
});

// 2. Terms Collection
const terms = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/terms' }),
    schema: z.object({
        title: z.string(),
        category: z.string(),
        definition: z.string(),
        details: z.string(),
        related: z.array(z.string()),
    }),
});

// 3. Comparisons Collection
const comparisons = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/comparisons' }),
    schema: z.object({
        name: z.string(),
        accentColor: z.string(),
        theme: z.string(),
        seoTitle: z.string(),
        seoDesc: z.string(),
        heroTitle: z.string(),
        heroDesc: z.string(),
        layoutType: z.enum(['standard', 'simple', 'testimonial', 'prose']),

        statsGrid: z.boolean().optional(),
        deepDiveProse: z.boolean().optional(),

        tags: z.object({ left: z.string(), right: z.string() }).optional(),

        leftContent: z
            .object({
                title: z.string().optional(),
                desc: z.string().optional(),
                points: z.array(z.string()).optional(),
                quote: z.string().optional(),
            })
            .optional(),

        rightContent: z
            .object({
                title: z.string().optional(),
                desc: z.string().optional(),
                points: z.array(z.string()).optional(),
                quote: z.string().optional(),
                author: z.string().optional(),
                numberedPoints: z
                    .array(
                        z.object({
                            title: z.string(),
                            text: z.string(),
                        })
                    )
                    .optional(),
            })
            .optional(),
    }),
});

const states = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/states' }),
    schema: z.object({
        name: z.string(), // e.g., "Minnesota"
        abbrev: z.string(), // e.g., "MN"
        regulator: z.string(), // e.g., "MN Dept of Labor & Industry"
        regulatorUrl: z.string(), // e.g., "https://dli.mn.gov..."
        codes: z.array(z.string()).optional(), // e.g., ["2023 MN Electrical Act"]
        requirements: z.record(z.string(), z.array(z.string())).optional(),
    }),
});

const templates = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/templates' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        downloadUrl: z.string(), // Path to the file in /public
        fileType: z.enum(['PDF', 'Excel', 'Word']),
        category: z.string(), // e.g., "Safety", "HR", "Operations"
        icon: z.string().optional(), // SVG string or icon name
        stats: z
            .object({
                downloads: z.string(),
                rating: z.string(),
            })
            .optional(),
    }),
});

export const collections = { blog, solutions, terms, comparisons, states, templates };
