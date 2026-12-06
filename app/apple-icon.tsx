import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0F4C3A',
          borderRadius: '36px',
          border: '6px solid #2A6F5A',
          color: '#F8F9FA',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          NE
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 16,
            letterSpacing: '0.18em',
            color: '#C7E2D8',
            fontFamily: 'sans-serif',
          }}
        >
          NOIDA
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
