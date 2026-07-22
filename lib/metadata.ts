import type { Metadata } from 'next';
import { siteConfig } from '@/data/site-config';

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /**
   * Only set this once a page has real artwork of its own. Left undefined, the
   * generated card from `app/opengraph-image.tsx` applies automatically.
   */
  image?: string;
};

/**
 * Builds per-page metadata so every page gets a distinct title and description
 * rather than the "[Page] - Ubah Crops Limited" pattern the old site used
 * (audit item 11).
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path}`;

  // Omitting the key entirely (rather than passing undefined images) is what
  // lets Next fall back to the generated opengraph-image for this route.
  const images = image
    ? { images: [{ url: image, width: 1200, height: 630, alt: title }] }
    : {};

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'en_NG',
      type: 'website',
      ...images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.name}`,
      description,
      ...images,
    },
  };
}
