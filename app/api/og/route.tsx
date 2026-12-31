import { ImageResponse } from 'next/og';
import { siteConfig } from 'app/commonMetadata';
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from 'src/i18n/metadata';

const MAX_TITLE_LENGTH = 130;
const MAX_EYEBROW_LENGTH = 72;
const MAX_SUBTITLE_LENGTH = 170;

function sanitizeText(raw: string | null, maxLength: number, fallback = ''): string {
  const cleaned = (raw ?? '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallback;
  return cleaned.length > maxLength ? `${cleaned.slice(0, maxLength - 1).trimEnd()}…` : cleaned;
}

function getTitleFontSize(title: string): number {
  if (title.length > 85) return 44;
  if (title.length > 52) return 52;
  return 62;
}

export function GET(request: Request): ImageResponse {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') === 'en' ? 'en' : 'es';
  const defaultEyebrow =
    locale === 'en'
      ? 'Workshop Notebook · Engineering & Product'
      : 'Cuaderno de taller · Ingeniería & Producto';
  const defaultSubtitle =
    locale === 'en'
      ? 'Software architecture, digital craftsmanship, and applied product AI.'
      : 'Arquitectura de software, artesanía digital e IA aplicada a producto.';

  const title = sanitizeText(searchParams.get('title'), MAX_TITLE_LENGTH, siteConfig.name);
  const eyebrow = sanitizeText(searchParams.get('eyebrow'), MAX_EYEBROW_LENGTH, defaultEyebrow);
  const subtitle = sanitizeText(searchParams.get('subtitle'), MAX_SUBTITLE_LENGTH, defaultSubtitle);
  const titleFontSize = getTitleFontSize(title);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#111317',
        backgroundImage:
          'radial-gradient(circle at 88% 14%, rgba(255, 205, 139, 0.14), transparent 46%), radial-gradient(circle at 12% 88%, rgba(190, 204, 163, 0.08), transparent 42%)',
        color: '#e2e2e8',
        padding: '56px 64px',
        fontFamily: 'Georgia, serif',
      }}
    >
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
            gap: '12px',
            padding: '8px 16px',
            borderRadius: '999px',
            border: '1px solid rgba(79, 69, 57, 0.85)',
            backgroundColor: '#1a1c20',
            color: '#ffcd8b',
            fontSize: '18px',
            fontFamily: 'monospace',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          <span>{eyebrow}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '6px 14px',
            borderRadius: '8px',
            border: '1px solid rgba(79, 69, 57, 0.7)',
            color: '#becca3',
            fontSize: '16px',
            fontFamily: 'monospace',
            letterSpacing: '0.12em',
          }}
        >
          {locale.toUpperCase()}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '22px',
          maxWidth: '1040px',
        }}
      >
        <div
          style={{
            fontSize: `${titleFontSize}px`,
            lineHeight: 1.15,
            fontWeight: 500,
            color: '#e2e2e8',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              fontSize: '24px',
              lineHeight: 1.45,
              color: '#d3c4b5',
              fontFamily: 'sans-serif',
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(79, 69, 57, 0.75)',
          paddingTop: '24px',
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
              width: '12px',
              height: '12px',
              borderRadius: '999px',
              backgroundColor: '#ffcd8b',
            }}
          />
          <span
            style={{
              fontSize: '24px',
              color: '#e2e2e8',
              fontWeight: 500,
            }}
          >
            {siteConfig.name}
          </span>
        </div>

        <span
          style={{
            fontSize: '20px',
            color: '#9c8f80',
            fontFamily: 'monospace',
            letterSpacing: '0.04em',
          }}
        >
          {siteConfig.website}
        </span>
      </div>
    </div>,
    {
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      },
    },
  );
}
