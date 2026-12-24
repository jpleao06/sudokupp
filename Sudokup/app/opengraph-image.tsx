import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'SUDOKUP — A 5ª edição vem aí | Janeiro de 2027 • Brasília/DF';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logoArrayBuffer = await fetch(
    new URL('../public/logo.png', import.meta.url)
  ).then(res => res.arrayBuffer());

  const bytes = new Uint8Array(logoArrayBuffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const logoBase64 = `data:image/png;base64,${btoa(binary)}`;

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
          backgroundColor: '#0A1833',
          color: '#F5F5F7',
          fontFamily: 'sans-serif',
          position: 'relative',
          padding: '48px 64px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            bottom: '24px',
            left: '24px',
            border: '1px solid rgba(147,197,253,0.22)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '24px',
            left: '530px',
            width: '140px',
            height: '4px',
            backgroundColor: '#FFD60A',
            display: 'flex',
          }}
        />

        <img
          src={logoBase64}
          width={180}
          height={180}
          style={{ objectFit: 'contain', marginBottom: '24px' }}
        />

        <div
          style={{
            fontSize: '72px',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            lineHeight: 1,
            display: 'flex',
            gap: '16px',
          }}
        >
          <span style={{ color: '#F5F5F7' }}>A</span>
          <span style={{ color: '#FFD60A' }}>5ª EDIÇÃO</span>
          <span style={{ color: '#F5F5F7' }}>VEM AÍ</span>
        </div>

        <div
          style={{
            marginTop: '24px',
            padding: '10px 28px',
            borderTop: '1px solid rgba(255,255,255,0.18)',
            borderBottom: '1px solid rgba(255,255,255,0.18)',
            fontSize: '22px',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#F5F5F7',
            display: 'flex',
          }}
        >
          JANEIRO DE 2027 • BRASÍLIA/DF
        </div>

        <div
          style={{
            marginTop: '22px',
            fontSize: '24px',
            color: '#D1DEF2',
            display: 'flex',
          }}
        >
          Boas festas! Nos vemos em quadra em 2027.
        </div>

        <div
          style={{
            marginTop: '10px',
            fontSize: '18px',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#93B4E8',
            display: 'flex',
          }}
        >
          Mais informações em breve
        </div>
      </div>
    ),
    { ...size }
  );
}
