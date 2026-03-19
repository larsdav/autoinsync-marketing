import type { APIRoute } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';

export const prerender = true;

export const GET: APIRoute = async () => {
    const fontPath = path.join(process.cwd(), 'public', 'fonts', 'Inter-Bold.ttf');
    const fontBuffer = fs.readFileSync(fontPath);

    const svg = await satori(
        {
            type: 'div',
            props: {
                style: {
                    display: 'flex',
                    height: '100%',
                    width: '100%',
                    backgroundColor: '#111827',
                    backgroundImage:
                        'radial-gradient(circle at 25% 25%, #1A73BC33 0%, transparent 50%)',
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
                                backgroundColor: '#1A73BC',
                            },
                        },
                    },
                    {
                        type: 'h1',
                        props: {
                            style: {
                                fontSize: '96px',
                                fontWeight: 700,
                                lineHeight: '1.1',
                                margin: '0 0 24px 0',
                                color: 'white',
                            },
                            children: 'AutoInSync',
                        },
                    },
                    {
                        type: 'p',
                        props: {
                            style: {
                                fontSize: '36px',
                                color: '#9CA3AF',
                                margin: 0,
                            },
                            children: 'Automate compliance. Protect your crew.',
                        },
                    },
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

    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });

    return new Response(resvg.render().asPng(), {
        headers: {
            'Content-Type': 'image/png',
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
};
