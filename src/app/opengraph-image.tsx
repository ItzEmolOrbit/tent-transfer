
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Intent - Free Subdomains';
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    fontSize: 128,
                    background: 'linear-gradient(to bottom right, #000000, #1a1a2e)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontFamily: 'sans-serif',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                        backgroundClip: 'text',
                        color: 'transparent',
                        fontWeight: 900,
                        letterSpacing: '-5px',
                    }}
                >
                    Intent
                </div>
                <div style={{ fontSize: 48, marginTop: 40, color: '#a1a1aa' }}>
                    Free Subdomains for Everyone
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
