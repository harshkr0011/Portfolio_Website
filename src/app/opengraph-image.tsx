import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Harsh Kumar — Full-Stack Developer & AI Application Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#08090D',
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(56, 189, 248, 0.16), transparent 45%)',
          padding: '64px 72px',
          color: '#F3F1EC',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#A78BFA',
            }}
          >
            HARSHKR0011.IN
          </div>
          <div
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              border: '1px solid rgba(167, 139, 250, 0.4)',
              backgroundColor: 'rgba(124, 58, 237, 0.14)',
              fontSize: 18,
              color: '#DDD6FE',
            }}
          >
            Selected by Accenture · LPU 2027
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            Harsh Kumar
          </div>
          <div style={{ fontSize: 30, color: '#CBD5E1', maxWidth: 920 }}>
            Full-Stack Developer · MERN, Next.js, Django & Applied AI
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 32,
            fontSize: 20,
            color: '#94A3B8',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 24,
          }}
        >
          <span>30 Public GitHub Repos</span>
          <span>·</span>
          <span>19 Verified Credly Badges</span>
          <span>·</span>
          <span>210+ LeetCode Solved</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
