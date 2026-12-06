import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0F4C3A',
          borderRadius: '7px',
          border: '1.5px solid #2A6F5A',
          color: '#F8F9FA',
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          fontFamily: 'Georgia, serif',
        }}
      >
        NE
      </div>
    ),
    {
      ...size,
    }
  );
}
