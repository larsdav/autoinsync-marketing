import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getAccentHex } from '../../../lib/accentMap';
import fs from 'node:fs';
import path from 'node:path';

export const prerender = true;

export async function getStaticPaths() {
    const solutions = await getCollection('solutions');
    return solutions.map((entry) => ({
        params: { industry: entry.id },
        props: { entry },
    }));
}

export const GET: APIRoute = async ({ props }) => {
    try {
        const entry = props.entry as CollectionEntry<'solutions'>;
        const { title, icon, accent } = entry.data;
        const accentHex = getAccentHex(accent);

        // 1. Load Font
        const fontPath = path.join(process.cwd(), 'public', 'fonts', 'Inter-Bold.ttf');
        const fontBuffer = fs.readFileSync(fontPath);

        // 2. Prepare Icon with SAFETY VALVE
        let iconSrc: string;

        try {
            let cleanIcon = icon.trim();

            // DEBUG CHECK: If it doesn't start with <svg, throw immediately
            if (!cleanIcon.startsWith('<svg')) {
                throw new Error(`Invalid SVG format (Starts with: "${cleanIcon.substring(0, 10)}...")`);
            }

            // Inject color
            if (cleanIcon.includes('currentColor')) {
                cleanIcon = cleanIcon.replace(/currentColor/g, accentHex);
            } else {
                cleanIcon = cleanIcon.replace('<svg', `<svg fill="${accentHex}"`);
            }

            // Force XML Namespace (Crucial for Satori)
            if (!cleanIcon.includes('xmlns=')) {
                cleanIcon = cleanIcon.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
            }

            // Convert to Base64
            const iconBase64 = Buffer.from(cleanIcon).toString('base64');
            iconSrc = `data:image/svg+xml;base64,${iconBase64}`;

        } catch (iconError: any) {
            // LOG THE ERROR so you can fix the specific JSON file
            console.error(`⚠️ ICON ERROR in [${title}]: ${iconError.message}`);

            // FALLBACK ICON (A simple shield) so the build succeeds
            const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="${accentHex}" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
            const fallbackBase64 = Buffer.from(fallbackSvg).toString('base64');
            iconSrc = `data:image/svg+xml;base64,${fallbackBase64}`;
        }

        // 3. Generate Design
        const svg = await satori(
            {
                type: 'div',
                props: {
                    style: {
                        display: 'flex',
                        height: '100%',
                        width: '100%',
                        backgroundColor: '#111827',
                        backgroundImage: `radial-gradient(circle at 25% 25%, ${accentHex}33 0%, transparent 50%)`,
                        color: 'white',
                        fontFamily: 'Inter',
                        padding: '80px',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        position: 'relative',
                    },
                    children: [
                        {
                            type: 'div',
                            props: {
                                style: {
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '12px',
                                    backgroundColor: accentHex,
                                }
                            }
                        },
                        {
                            type: 'div',
                            props: {
                                style: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '120px',
                                    height: '120px',
                                    borderRadius: '30px',
                                    backgroundColor: `${accentHex}20`,
                                    marginBottom: '40px',
                                },
                                children: [
                                    {
                                        type: 'img',
                                        props: {
                                            src: iconSrc,
                                            width: 64,
                                            height: 64,
                                        }
                                    }
                                ]
                            },
                        },
                        {
                            type: 'h1',
                            props: {
                                style: {
                                    fontSize: '84px',
                                    fontWeight: 700,
                                    lineHeight: '1.1',
                                    margin: '0 0 20px 0',
                                    textTransform: 'capitalize',
                                },
                                children: `${title} Compliance`,
                            }
                        },
                        {
                            type: 'div',
                            props: {
                                style: {
                                    position: 'absolute',
                                    bottom: '60px',
                                    left: '80px',
                                    fontSize: '24px',
                                    fontWeight: 700,
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px'
                                },
                                children: [
                                    { type: 'span', props: { style: { color: '#1A73BC'}, children: 'AutoInSync'}}
                                ]
                            }
                        }
                    ],
                },
            } as any,
            {
                width: 1200,
                height: 630,
                fonts: [
                    {
                        name: 'Inter',
                        data: fontBuffer,
                        weight: 700,
                        style: 'normal',
                    },
                ],
            }
        );

        const resvg = new Resvg(svg, {
            fitTo: {
                mode: 'width',
                value: 1200,
            },
        });

        return new Response(resvg.render().asPng(), {
            headers: {
                'Content-Type': 'image/png',
                'Cache-Control': 'public, max-age=31536000, immutable',
            },
        });

    } catch (e: any) {
        console.error("🔥 FATAL OG ERROR:");
        console.error(e);
        return new Response(JSON.stringify({ error: e.message }), { status: 500 });
    }
};