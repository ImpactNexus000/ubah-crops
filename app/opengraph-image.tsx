import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site-config';

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Generated rather than a static file: there is no real photography yet (see
 * `pendingContent` in data/site-config), and a stock-photo OG card would
 * reproduce exactly the problem the rebrand is fixing. This renders the brand
 * panel instead — same treatment as the Figure placeholder.
 *
 * Next serves this as the default og:image for every page, so `pageMetadata`
 * only overrides it when a page has real artwork of its own.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#14371F',
          color: '#FAF7F1',
          backgroundImage:
            'radial-gradient(120% 90% at 88% 8%, rgba(184,114,47,0.42) 0%, rgba(20,55,31,0) 58%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34 }}>
          <span style={{ fontWeight: 600 }}>Ubah Crops</span>
          <span style={{ color: '#B8722F', fontWeight: 600 }}>.</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#B8722F',
              fontWeight: 600,
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 62,
              lineHeight: 1.14,
              fontWeight: 600,
              maxWidth: 900,
            }}
          >
            Nigerian-owned agro-processing, built for buyers who need
            consistency.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 26,
            color: 'rgba(250,247,241,0.72)',
          }}
        >
          <div style={{ display: 'flex' }}>
            {siteConfig.states.join(' · ')}
          </div>
          <div
            style={{
              width: 6,
              height: 6,
              margin: '0 20px',
              borderRadius: 3,
              backgroundColor: '#B8722F',
            }}
          />
          <div style={{ display: 'flex' }}>ubahcrops.com</div>
        </div>
      </div>
    ),
    size
  );
}
