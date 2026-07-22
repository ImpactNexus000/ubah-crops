import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { contact, siteConfig } from '@/data/site-config';
import './globals.css';

const heading = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const body = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Nigerian Agro-Processing`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'agro-processing Nigeria',
    'garri supplier',
    'cassava starch Nigeria',
    'industrial ethanol Nigeria',
    'catfish supplier',
    'sorbitol Nigeria',
  ],
  authors: [{ name: siteConfig.name }],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#14371F',
};

/**
 * Organization schema. Buyers search for "garri supplier Nigeria" and similar —
 * this is what lets search engines tie the contact details and product areas to
 * the company rather than guessing from page copy.
 */
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  description: siteConfig.description,
  foundingDate: String(siteConfig.foundedYear),
  email: contact.email,
  telephone: [contact.phoneNG.display, contact.phoneUK.display],
  areaServed: siteConfig.states.map((state) => ({
    '@type': 'AdministrativeArea',
    name: `${state} State, Nigeria`,
  })),
  address: contact.offices.map((office) => ({
    '@type': 'PostalAddress',
    ...office.postal,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-card focus:bg-forest focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
