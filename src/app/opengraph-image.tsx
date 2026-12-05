import { ImageResponse } from 'next/og';

export const alt = 'Ta Khac Khoan — Full-Stack Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#06060A',
          backgroundImage:
            'radial-gradient(circle at 18% 18%, rgba(67, 56, 202, 0.22), transparent 52%), radial-gradient(circle at 86% 78%, rgba(245, 158, 11, 0.14), transparent 48%)',
          color: '#F4F4F5',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Row: Monogram + Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '9999px',
                backgroundColor: '#34D399',
              }}
            />
            <span
              style={{
                fontSize: '18px',
                letterSpacing: '0.18em',
                color: '#A1A1AA',
                fontWeight: 500,
              }}
            >
              PORTFOLIO · HO CHI MINH CITY
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '48px',
              height: '48px',
              borderRadius: '10px',
              backgroundColor: '#111116',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              fontSize: '18px',
              fontWeight: 600,
              color: '#F4F4F5',
            }}
          >
            TK
          </div>
        </div>

        {/* Center: Main Title & Subtitle */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              fontSize: '76px',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#FAFAFA',
            }}
          >
            Ta Khac Khoan
          </div>
          <div
            style={{
              fontSize: '34px',
              fontWeight: 500,
              color: '#A1A1AA',
            }}
          >
            Full-Stack Software Engineer
          </div>
        </div>

        {/* Bottom Row: Tech Stack + Domain Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            width: '100%',
          }}
        >
          <span
            style={{
              fontSize: '19px',
              color: '#D4D4D8',
              letterSpacing: '0.01em',
            }}
          >
            TypeScript · React · Next.js · .NET 8 · Spring Boot · Applied AI (RAG / Evals)
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              fontSize: '18px',
              color: '#E4E4E7',
            }}
          >
            takhackhoan-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
